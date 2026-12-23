"""The host API: an embedding app's agent drives Calliope without Calliope's LLM."""

from __future__ import annotations

import pytest

from calliope.events.bus import event_bus


def _call(client, tool, arguments=None, **scope):
    return client.post("/api/host/call", json={"tool": tool, "arguments": arguments or {}, **scope})


@pytest.fixture
def project(client):
    res = _call(client, "create_project", {"title": "Lighthouse", "idea": "A keeper finds a map"})
    assert res.json()["ok"], res.text
    return res.json()["project_id"]


def _events_during(action):
    before = list(event_bus.recent)  # capped, so its length says nothing in a long run
    action()
    return [e["type"] for e in event_bus.recent if not any(e is old for old in before)]


def test_lists_tools_once_without_llm_shell_or_file_tools(client):
    body = client.get("/api/host/tools").json()
    names = [t["name"] for t in body["tools"]]
    assert body["protocol"] == 1
    assert len(names) == len(set(names))
    assert {"add_beat", "add_scene", "update_clip", "create_canvas_node", "add_actor"} <= set(names)
    assert not {"run_command", "write_file", "generate_story", "ask_user"} & set(names)


@pytest.mark.parametrize("tool", ["run_command", "read_file", "generate_script", "nope"])
def test_refuses_tools_it_does_not_offer(client, tool):
    assert _call(client, tool).status_code == 404


def test_writes_reach_the_project_and_refresh_open_pages(client, project):
    types = _events_during(
        lambda: _call(
            client, "add_beat", {"title": "Storm", "description": "It hits"}, project_id=project
        )
    )
    assert types == ["story.ready"]
    beats = _call(client, "list_beats", project_id=project).json()
    assert "Storm" in str(beats)


def test_reads_do_not_refresh(client, project):
    assert _events_during(lambda: _call(client, "list_beats", project_id=project)) == []


def test_canvas_tools_need_a_canvas_to_act_on(client, project):
    assert _call(client, "summarize_canvas").status_code == 422
    args = {"type": "text", "title": "Note", "x": 0, "y": 0}
    types = _events_during(lambda: _call(client, "create_canvas_node", args, project_id=project))
    assert "canvas.updated" in types


def test_stage_tools_act_only_on_an_open_scene(client):
    assert _call(client, "get_stage").status_code == 422
    session = client.post("/api/agent/sessions", json={"origin": "scene"}).json()["id"]
    assert _call(client, "get_stage", session_id=session).status_code == 422
    assert client.get(f"/api/shots/by-session/{session}").status_code == 200
    types = _events_during(
        lambda: _call(client, "add_actor", {"label": "Mara"}, session_id=session)
    )
    assert types == ["shot.updated"]


def test_unknown_project_is_reported(client):
    assert _call(client, "list_beats", project_id=999).status_code == 404


def test_a_render_waits_for_the_users_confirmation(client, project):
    _call(
        client,
        "add_character",
        {"name": "Mara", "consistency_prompt": "red coat"},
        project_id=project,
    )
    result = _call(client, "enqueue_asset_jobs", {"all_missing": True}, project_id=project).json()
    assert result["awaiting_review"] is True
    assert _call(client, "list_jobs", project_id=project).json().get("jobs") == []
    item = result["review"]["items"][0]
    res = client.post(
        "/api/host/review",
        json={
            "project_id": project,
            "kind": "image",
            "items": [{"id": item["id"], "entity": item["entity"], "prompt": "blue coat"}],
        },
    )
    # With no image workflow imported nothing can queue, but the approved prompt is kept.
    assert res.status_code in (200, 400, 422), res.text
    assert "blue coat" in str(_call(client, "list_characters", project_id=project).json())


def test_page_actions_are_offered_without_renders_secrets_or_the_llm(client):
    tools = {t["name"]: t for t in client.get("/api/host/tools").json()["tools"]}
    assert {
        "create_workflow", "delete_workflow", "delete_project", "pause_queue", "cancel_job",
        "export_film", "put_timeline", "create_canvas", "delete_canvas", "delete_library_media",
        "update_settings",
    } <= set(tools)  # fmt: skip
    assert not {
        "create_job", "retry_job", "regenerate_node", "run_workflow_node", "generate",
        "generate_videos", "generate_assets", "upscale_video", "generate_story", "llm_test",
        "post_message", "confirm", "get_asset_file",
    } & set(tools)  # fmt: skip
    settings = tools["update_settings"]["parameters"]["properties"]
    assert "queue_concurrency" in settings
    assert not [k for k in settings if "key" in k or "shell" in k or k.endswith("_dir")]
    assert "$ref" not in str(list(tools.values()))
    assert _call(client, "update_settings", {"agent_shell_enabled": True}).status_code == 422


def test_page_actions_reach_the_same_routes_as_the_pages(client):
    made = _call(client, "create_project", {"title": "Film", "idea": "A lamp"}).json()
    project = made.get("project_id") or made["result"]["id"]
    canvas = _call(client, "create_canvas", {"title": "Board"}, project_id=project)
    canvas = canvas.json()["result"]["canvas"]["id"]
    assert client.get(f"/api/canvas/{canvas}").status_code == 200
    # The open project is used when none is named.
    assert _call(client, "get_timeline", project_id=project).json()["ok"]
    assert _call(client, "get_timeline").status_code == 422
    assert _call(client, "delete_project", project_id=project).json()["ok"]
    assert _call(client, "get_project", {"project_id": project}).status_code == 404


def test_a_shipped_workflow_can_be_imported_and_changed(client):
    examples = _call(client, "list_example_workflows").json()["result"]
    example = next(e for e in examples if e["file"].startswith("Krea2"))
    model = example["models"][0]
    workflow = _call(
        client,
        "import_example_workflow",
        {"file": example["file"], "kind": "image", "changes": [{**model, "value": "mine.gguf"}]},
    ).json()["result"]["id"]

    def stored():
        return str(client.get(f"/api/workflows/{workflow}").json()["workflow_json"])

    assert "mine.gguf" in stored()
    change = {"workflow_id": workflow, "changes": [{**model, "value": "other.gguf"}]}
    assert _call(client, "change_workflow_inputs", change).json()["ok"]
    assert "other.gguf" in stored()
    change["changes"][0]["input"] = "nope"
    assert _call(client, "change_workflow_inputs", change).status_code == 422
