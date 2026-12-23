"""The creator's video list: shipped uploads, plus newer ones from the feed."""

from __future__ import annotations

import httpx
import pytest

from calliope.routers import channel


def _feed(*rows):
    entries = "".join(
        f"<entry><yt:videoId>{vid}</yt:videoId><title>{title}</title>"
        f'<link rel="alternate" href="https://www.youtube.com/{kind}"/>'
        f"<published>{date}</published></entry>"
        for vid, title, kind, date in rows
    )
    return (
        '<feed xmlns="http://www.w3.org/2005/Atom" '
        f'xmlns:yt="http://www.youtube.com/xml/schemas/2015">{entries}</feed>'
    )


@pytest.fixture
def feed(monkeypatch, tmp_path):
    answer = {"xml": _feed()}

    async def fetch():
        channel._checked_at = None
        if answer["xml"] is None:
            raise httpx.ConnectError("offline")
        return answer["xml"]

    monkeypatch.setattr(channel, "_fetch_feed", fetch)
    monkeypatch.setattr(channel, "_CHECK_EVERY_SEC", -1)
    monkeypatch.setattr(channel.settings, "data_dir", tmp_path)
    return answer


def test_new_uploads_come_first_and_are_remembered(client, feed):
    shipped = client.get("/api/channel/videos").json()
    assert shipped and shipped == channel._read(channel.SHIPPED)
    feed["xml"] = _feed(
        (shipped[0]["id"], "Already known", "watch", "2026-12-20T00:00:00+00:00"),
        ("older", "Older &amp; new", "shorts/older", "2027-01-01T00:00:00+00:00"),
        ("newest", "Newest", "watch?v=newest", "2027-01-02T00:00:00+00:00"),
    )
    videos = client.get("/api/channel/videos").json()
    assert videos[:2] == [
        {"id": "newest", "title": "Newest", "short": False},
        {"id": "older", "title": "Older & new", "short": True},
    ]
    assert videos[2:] == shipped
    feed["xml"] = None
    assert client.get("/api/channel/videos").json() == videos


@pytest.mark.parametrize("xml", [None, "<html>not a feed"])
def test_a_failed_feed_still_lists_the_shipped_videos(client, feed, xml):
    feed["xml"] = xml
    shipped = channel._read(channel.SHIPPED)
    assert shipped and client.get("/api/channel/videos").json() == shipped
