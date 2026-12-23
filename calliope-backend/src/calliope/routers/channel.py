"""The creator's YouTube uploads, newest first.

The full list ships with Calliope (see update-videos.sh). YouTube's feed holds only
the last 15 uploads, so newer ones are remembered in the data folder as they appear.
"""

from __future__ import annotations

import json
import logging
import time
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

import httpx
from fastapi import APIRouter

from calliope.config import settings

log = logging.getLogger(__name__)
router = APIRouter()

FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=UCybCsobEq5NzKKIRkpVZjYQ"
SHIPPED = Path(__file__).resolve().parent.parent / "channel_videos.json"
_CHECK_EVERY_SEC = 3600
_NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
_checked_at: float | None = None


def _read(path: Path) -> list[dict[str, Any]]:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return []


def parse_feed(xml: str) -> list[dict[str, Any]]:
    rows = []
    for entry in ET.fromstring(xml).findall("a:entry", _NS):
        link = entry.find("a:link", _NS)
        rows.append(
            {
                "id": entry.findtext("yt:videoId", "", _NS),
                "title": entry.findtext("a:title", "", _NS),
                "short": link is not None and "/shorts/" in link.get("href", ""),
                "published": entry.findtext("a:published", "", _NS),
            }
        )
    return [row for row in rows if row["id"]]


async def _fetch_feed() -> str:
    async with httpx.AsyncClient(timeout=6, follow_redirects=True) as client:
        res = await client.get(FEED)
        res.raise_for_status()
        return res.text


@router.get("/videos")
async def list_videos() -> list[dict[str, Any]]:
    global _checked_at
    shipped = _read(SHIPPED)
    known = {row["id"] for row in shipped}
    path = settings.data_dir / "channel_videos_playground.json"
    newer = {row["id"]: row for row in _read(path)}
    if _checked_at is None or time.monotonic() - _checked_at > _CHECK_EVERY_SEC:
        try:
            newer |= {row["id"]: row for row in parse_feed(await _fetch_feed())}
            _checked_at = time.monotonic()
            path.parent.mkdir(parents=True, exist_ok=True)
            fresh = [row for row in newer.values() if row["id"] not in known]
            path.write_text(json.dumps(fresh, ensure_ascii=False), encoding="utf-8")
        except (httpx.HTTPError, ET.ParseError, OSError) as exc:
            log.info("YouTube feed not read, showing the known videos: %s", exc)
    # Anything the shipped list lacks was uploaded after it was made.
    fresh = [row for row in newer.values() if row["id"] not in known]
    fresh.sort(key=lambda row: row["published"], reverse=True)
    return [{k: row[k] for k in ("id", "title", "short")} for row in fresh] + shipped
