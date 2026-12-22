"""Lets an app that embeds Calliope drive it with its own agent.

The host lists the studio tools and calls them one at a time, so no LLM needs to
be configured here. What the pages can do is offered too (see host_pages). Tools that
would start Calliope's own LLM, wait, ask in its chat, or touch files and the shell are
not offered. Renders come back as a review
that the user confirms in Calliope's page, never as queued jobs.
"""

from __future__ import annotations

from typing import Any

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field

from calliope.agent.capabilities import catalog
from calliope.agent.capabilities.canvas_ops import canvas_for
from calliope.agent.capabilities.review import commit_review
from calliope.agent.capabilities.sql import connect
from calliope.events.bus import event_bus
from calliope.routers.agent import ReviewConfirm
from calliope.routers.host_pages import call_page_tool, page_tools

router = APIRouter()

PROTOCOL = 1
_EXCLUDED = frozenset(
    {
        "generate_story", "generate_script", "break_into_shots", "preview_clip_prompt",
        "ask_user", "wait_for_jobs", "link_project",
        "run_command", "list_files", "read_file", "write_file", "delete_file",
        "save_memory", "list_memories", "forget_memory",
    }
)  # fmt: skip
_REVIEWS = frozenset({"enqueue_asset_jobs", "enqueue_video_jobs", "run_canvas_node"})
GUIDE = """\
You are Calliope's agent: it has none of its own here, so write the story, script and shots \
yourself and store them with these tools. The user sees every change on the page.
- Groups: story, script, assets, render, canvas, shot (the 3D scene mock-up at /build-scene), \
pages (everything else: workflows, queue, timeline, export, library, settings, deleting).
- Paths: /projects, /project/<id>?stage=story|assets|script|video, /project/<id>/editor, \
/canvas, /build-scene, /playground, /library, /settings, /videos, /about.
- A new film: create_project, open /project/<id>, then beats, characters and locations, then \
scenes, then clips.
- Rendering needs an imported workflow (list_workflows). If there is none, offer one from \
list_example_workflows, checking that ComfyUI has the models it names.
- enqueue_asset_jobs, enqueue_video_jobs and run_canvas_node only show the user the prompts; \
the user presses Generate there. Never say a render has started until list_jobs shows it, and \
look at the result before you call it good.
- Ask before deleting anything or changing settings, unless the user just asked for it."""
_READS = ("list_", "get_", "read_", "summarize_")


def _tools() -> dict[str, dict[str, Any]]:
    """Every offered tool once, with each group that grants it."""
    found: dict[str, dict[str, Any]] = {}
    for group in catalog.GRANTS:
        for schema in catalog.tools_for(group):
            fn = schema.get("function", schema)
            name = fn["name"]
            if name in _EXCLUDED:
                continue
            tool = found.setdefault(
                name,
                {
                    "name": name,
                    "groups": [],
                    "description": fn.get("description", ""),
                    "parameters": fn.get("parameters", {}),
                },
            )
            tool["groups"].append(group)
    return found


class HostCall(BaseModel):
    tool: str
    arguments: dict[str, Any] = Field(default_factory=dict)
    project_id: int | None = None
    session_id: int | None = None


class HostReview(ReviewConfirm):
    project_id: int | None = None
    session_id: int | None = None


def _check_exists(project_id: int | None, session_id: int | None) -> None:
    conn = connect()
    try:
        for table, row_id, label in (
            ("projects", project_id, "Project"),
            ("agent_sessions", session_id, "Session"),
        ):
            if row_id is None:
                continue
            if conn.execute(f"SELECT 1 FROM {table} WHERE id = ?", (row_id,)).fetchone() is None:
                raise HTTPException(status_code=404, detail=f"{label} {row_id} not found")
    finally:
        conn.close()


def _stage_id(session_id: int | None) -> int | None:
    conn = connect()
    try:
        row = conn.execute(
            "SELECT id FROM shot_composition WHERE agent_session_id = ?", (session_id,)
        ).fetchone()
    finally:
        conn.close()
    return None if row is None else int(row["id"])


async def _refresh(groups: list[str], project_id: int | None, session_id: int | None) -> None:
    """Tell open pages what changed, with the events they already listen for."""
    if "shot" in groups:
        shot_id = _stage_id(session_id)
        await event_bus.publish("shot.updated", {"shot_id": shot_id, "reason": "tool"})
    elif "canvas" in groups:
        canvas = canvas_for(project_id, session_id)
        await event_bus.publish("canvas.updated", {"canvas_id": canvas["id"], "reason": "host"})
    elif project_id is not None:
        await event_bus.publish("story.ready", {"project_id": project_id, "source": "host"})


@router.get("/tools")
async def list_tools(request: Request) -> dict[str, Any]:
    studio = _tools()
    pages = page_tools(request.app, set(studio))
    offered = [*studio.values(), *pages.values()]
    return {
        "protocol": PROTOCOL,
        "guide": GUIDE,
        "tools": [{k: v for k, v in tool.items() if k != "_route"} for tool in offered],
    }


@router.post("/call")
async def call_tool(payload: HostCall, request: Request) -> dict[str, Any]:
    studio = _tools()
    tool = studio.get(payload.tool)
    if tool is None:
        page = page_tools(request.app, set(studio)).get(payload.tool)
        if page is not None:
            return await call_page_tool(
                request.app, page, payload.arguments, payload.project_id
            )
        raise HTTPException(status_code=404, detail=f"{payload.tool} is not offered to a host app")
    _check_exists(payload.project_id, payload.session_id)
    if tool["groups"] == ["canvas"] and payload.project_id is None and payload.session_id is None:
        raise HTTPException(status_code=422, detail="Pass a project_id, or open a canvas first")
    # Without this, a stage tool would quietly start a second, unseen stage.
    if tool["groups"] == ["shot"] and _stage_id(payload.session_id) is None:
        raise HTTPException(status_code=422, detail="Open a scene in Build Scene first")
    result = await catalog.execute(
        payload.tool, payload.arguments, payload.project_id, payload.session_id
    )
    is_read = payload.tool.startswith(_READS)
    if result.get("ok") and not is_read and payload.tool not in _REVIEWS:
        project_id = payload.project_id or result.get("project_id")
        await _refresh(tool["groups"], project_id, payload.session_id)
    return result


@router.post("/review")
async def confirm(payload: HostReview) -> dict[str, Any]:
    """Queue what the user approved. Only Calliope's own page calls this."""
    _check_exists(payload.project_id, payload.session_id)
    if payload.project_id is None and payload.kind != "canvas":
        raise HTTPException(status_code=422, detail="project_id is required")
    result = await commit_review(
        payload.project_id,
        payload.session_id,
        payload.kind,
        [item.model_dump() for item in payload.items],
    )
    if not result.get("ok"):
        raise HTTPException(status_code=422, detail=result.get("error") or "Nothing to generate")
    return result
