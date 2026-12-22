"""Offers a host app's agent what the user can do on Calliope's pages.

The studio tools cover story, script, canvas and stage. Everything else a page can
do (workflows, queue, timeline, export, library, settings, deleting) is read from
the app's own routes, so a new page action is offered without being listed here.
Left out: what starts a render or Calliope's own LLM, and the pages' plumbing.
"""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any
from urllib.parse import quote

import httpx
from fastapi import FastAPI, HTTPException

GROUP = "pages"
_LEFT_OUT = re.compile(
    r"/api/(host|events|health|file|channel|agent/(memories|skills|projects)|settings/llm)\b"
    r"|/messages$|/reviews/|/sessions/\{session_id\}/cancel$"
    r"|/generate(-|$)|/expand-clips$|/preview-prompt$|/batch-prompt$"
    # Renders: only the user starts one.
    r"|/regenerate$|/run$|/upscale$|/retry$"
    # A page the user has open answers for these.
    r"|/projects/\{project_id\}/(beats|characters|locations|items)\b"  # studio tools do these
    r"|/playground/project$|/by-(session|canvas)/|/gates$|/story$"
)
_CREATE_JOB = ("post", "/api/jobs")
# Secrets, and settings that would widen what Calliope may do on this computer.
_SETTINGS_KEPT = re.compile(r"api_key|llm|agent|_dir$")
_EXAMPLES = Path(__file__).resolve().parents[4] / "example_ComfyUI_workflows"
_EXAMPLE_TOOLS = [
    {
        "name": "list_example_workflows",
        "description": "ComfyUI workflows that ship with Calliope and are ready to import, "
        "with the model files each one needs.",
        "parameters": {"type": "object", "properties": {}},
    },
    {
        "name": "import_example_workflow",
        "description": "Add a shipped workflow to Calliope. Use changes to swap model files for "
        "ones the user has.",
        "parameters": {
            "type": "object",
            "properties": {
                "file": {"type": "string"},
                "name": {"type": "string"},
                "kind": {"type": "string", "enum": ["image", "video"]},
                "changes": {"$ref": "#/$defs/changes"},
            },
            "required": ["file", "kind"],
        },
    },
    {
        "name": "change_workflow_inputs",
        "description": "Set inputs of nodes inside an imported workflow, such as a model file, "
        "without sending the whole workflow.",
        "parameters": {
            "type": "object",
            "properties": {
                "workflow_id": {"type": "integer"},
                "changes": {"$ref": "#/$defs/changes"},
            },
            "required": ["workflow_id", "changes"],
        },
    },
]
_CHANGES = {
    "type": "array",
    "items": {
        "type": "object",
        "properties": {"node": {"type": "string"}, "input": {"type": "string"}, "value": {}},
        "required": ["node", "input", "value"],
    },
}
_MODEL_FILE = re.compile(r"\.(safetensors|gguf|ckpt|pth?|sft)$", re.I)


def _inline(schema: Any, defs: dict[str, Any]) -> Any:
    """The schema without $ref, titles and nulls, which only cost the agent context."""
    if isinstance(schema, list):
        return [_inline(s, defs) for s in schema]
    if not isinstance(schema, dict):
        return schema
    if "$ref" in schema:
        return _inline(defs[schema["$ref"].rsplit("/", 1)[1]], defs)
    options = [s for s in schema.get("anyOf", []) if s != {"type": "null"}]
    if len(options) == 1:
        rest = {k: v for k, v in schema.items() if k != "anyOf"}
        return _inline({**options[0], **rest}, defs)
    out = {}
    for key, value in schema.items():
        if key == "properties":
            out[key] = {name: _inline(s, defs) for name, s in value.items()}
        elif not (key == "title" and isinstance(value, str)) and not (
            key == "default" and value is None
        ):
            out[key] = _inline(value, defs)
    return out


def page_tools(app: FastAPI, taken: set[str]) -> dict[str, dict[str, Any]]:
    """Each page action as a tool. ``taken`` names keep their studio version."""
    cached = getattr(app.state, "host_page_tools", None)
    if cached is not None:
        return cached
    spec = app.openapi()
    defs = {**spec.get("components", {}).get("schemas", {}), "changes": _CHANGES}
    tools: dict[str, dict[str, Any]] = {}
    for path, methods in spec["paths"].items():
        for method, op in methods.items():
            if _LEFT_OUT.search(path) or (method, path) == _CREATE_JOB:
                continue
            content = op.get("requestBody", {}).get("content", {})
            if content and "application/json" not in content:
                continue
            name = op["operationId"].split("_api_")[0]
            if name in taken:
                name = f"page_{name}"
            params = op.get("parameters", [])
            properties = {p["name"]: _inline(p["schema"], defs) for p in params}
            required = [p["name"] for p in params if p.get("required")]
            if content:
                body = _inline(content["application/json"]["schema"], defs)
                if path == "/api/settings":
                    body["properties"] = {
                        k: v for k, v in body["properties"].items() if not _SETTINGS_KEPT.search(k)
                    }
                properties = {**body.get("properties", {}), **properties}
                required += body.get("required", [])
            about = (op.get("description") or op.get("summary") or name).strip()
            if method == "delete":
                about = f"{about.rstrip('.')}. Can't be undone, so ask the user first."
            tools[name] = {
                "name": name,
                "groups": [GROUP],
                "description": f"{about} [{method.upper()} {path.removeprefix('/api')}]",
                "parameters": {"type": "object", "properties": properties, "required": required},
                "_route": (method, path, {p["name"]: p["in"] for p in params}),
            }
    for tool in _EXAMPLE_TOOLS:
        tools[tool["name"]] = {
            **tool,
            "groups": [GROUP],
            "parameters": _inline(tool["parameters"], defs),
        }
    app.state.host_page_tools = tools
    return tools


async def _request(app: FastAPI, method: str, path: str, query: dict, body: Any) -> Any:
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://calliope") as client:
        res = await client.request(method, path, params=query, json=body)
    data = res.json() if res.content else None
    if res.status_code >= 400:
        raise HTTPException(res.status_code, (data or {}).get("detail", "Calliope refused this"))
    return data


def _examples() -> dict[str, dict[str, Any]]:
    files = sorted(_EXAMPLES.glob("*.json")) if _EXAMPLES.is_dir() else []
    return {f.name: json.loads(f.read_text(encoding="utf-8")) for f in files}


def _apply(workflow: dict[str, Any], changes: list[dict[str, Any]]) -> dict[str, Any]:
    for change in changes:
        inputs = workflow.get(str(change.get("node")), {}).get("inputs", {})
        if change.get("input") not in inputs:
            node, name = change.get("node"), change.get("input")
            raise HTTPException(422, f"Node {node} has no input {name}")
        inputs[change["input"]] = change.get("value")
    return workflow


async def _example_call(app: FastAPI, tool: str, args: dict[str, Any]) -> Any:
    if tool == "change_workflow_inputs":
        path = f"/api/workflows/{int(args['workflow_id'])}"
        stored = (await _request(app, "get", path, {}, None))["workflow_json"]
        workflow = json.loads(stored) if isinstance(stored, str) else stored
        body = {"workflow_json": _apply(workflow, args["changes"])}
        saved = await _request(app, "patch", path, {}, body)
        return {"id": saved["id"], "name": saved["name"]}
    examples = _examples()
    if tool == "list_example_workflows":
        return [
            {
                "file": name,
                "models": [
                    {"node": node, "input": key, "value": value}
                    for node, spec in workflow.items()
                    for key, value in spec.get("inputs", {}).items()
                    if isinstance(value, str) and _MODEL_FILE.search(value)
                ],
            }
            for name, workflow in examples.items()
        ]
    file = args.get("file")
    if file not in examples:
        raise HTTPException(404, f"No example called {file}; see list_example_workflows")
    body = {
        "name": args.get("name") or Path(file).stem,
        "kind": args["kind"],
        "workflow_json": _apply(examples[file], args.get("changes") or []),
    }
    saved = await _request(app, "post", "/api/workflows", {}, body)
    return {"id": saved["id"], "name": saved["name"]}


async def call_page_tool(
    app: FastAPI, tool: dict[str, Any], args: dict[str, Any], project_id: int | None
) -> dict[str, Any]:
    known = tool["parameters"]["properties"]
    if "project_id" in known and project_id is not None:
        args = {"project_id": project_id, **args}
    if unknown := sorted(set(args) - set(known)):
        raise HTTPException(422, f"{tool['name']} doesn't take {', '.join(unknown)}")
    if missing := [n for n in tool["parameters"].get("required", []) if n not in args]:
        raise HTTPException(422, f"{tool['name']} needs {', '.join(missing)}")
    if "_route" not in tool:
        result = await _example_call(app, tool["name"], args)
        return {"ok": True, "result": result, "changed": not tool["name"].startswith("list_")}
    method, path, places = tool["_route"]
    for name, place in places.items():
        if place == "path":
            path = path.replace(f"{{{name}}}", quote(str(args[name]), safe=""))
    query = {n: args[n] for n, place in places.items() if place == "query" and n in args}
    body = {n: v for n, v in args.items() if n not in places}
    has_body = method in ("post", "put", "patch") and set(known) - set(places)
    result = await _request(app, method, path, query, body if has_body else None)
    return {"ok": True, "result": result, "changed": method != "get"}
