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
    before = len(event_bus.recent)
    action()
    return [e["type"] for e in event_bus.recent[before:]]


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
