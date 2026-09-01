"""PATCH /scenes/{id} must be able to clear a nullable field.

Regression: update_scene dropped every explicit null before building its UPDATE, so
``{"beat_id": null}`` returned 200 with the row unchanged — a write that looked like
it landed and did not. A client cannot tell that apart from success without re-reading
the row, which is exactly what the Director's write-back had to start doing.
"""

from __future__ import annotations


def _project(client) -> int:
    r = client.post("/api/projects", json={"title": "Null test"})
    assert r.status_code == 200, r.text
    return r.json()["id"]


def test_patch_null_clears_beat_and_location(client):
    pid = _project(client)
    beat = client.post(f"/api/projects/{pid}/beats", json={"title": "Beat 1"}).json()
    loc = client.post(f"/api/projects/{pid}/locations", json={"name": "Rooftop"}).json()
    scene = client.post(
        f"/api/projects/{pid}/scenes",
        json={"heading": "SC-01", "beat_id": beat["id"], "location_id": loc["id"]},
    ).json()
    assert scene["beat_id"] == beat["id"]
    assert scene["location_id"] == loc["id"]

    r = client.patch(f"/api/projects/{pid}/scenes/{scene['id']}", json={"beat_id": None})
    assert r.status_code == 200, r.text
    assert r.json()["beat_id"] is None

    r = client.patch(f"/api/projects/{pid}/scenes/{scene['id']}", json={"location_id": None})
    assert r.json()["location_id"] is None


def test_patch_omitting_a_field_leaves_it_alone(client):
    pid = _project(client)
    beat = client.post(f"/api/projects/{pid}/beats", json={"title": "Beat 1"}).json()
    scene = client.post(f"/api/projects/{pid}/scenes", json={"heading": "SC-01", "beat_id": beat["id"]}).json()

    r = client.patch(f"/api/projects/{pid}/scenes/{scene['id']}", json={"heading": "SC-01 · Out"})
    assert r.json()["heading"] == "SC-01 · Out"
    assert r.json()["beat_id"] == beat["id"], "an unset field is not a null"


def test_patch_null_on_a_required_field_is_still_ignored(client):
    pid = _project(client)
    scene = client.post(f"/api/projects/{pid}/scenes", json={"heading": "SC-01"}).json()
    r = client.patch(f"/api/projects/{pid}/scenes/{scene['id']}", json={"order_index": None})
    assert r.status_code == 200
    assert r.json()["order_index"] == scene["order_index"]
