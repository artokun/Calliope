#!/usr/bin/env bash
# Rewrites the list of the creator's uploads that ships with Calliope, newest first.
# Calliope adds later uploads from YouTube's feed, which only holds the last 15.
# Needs yt-dlp.
set -euo pipefail
cd "$(dirname "$0")"
channel=ybCsobEq5NzKKIRkpVZjYQ
list() { yt-dlp --flat-playlist -J "$1"; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
list "https://www.youtube.com/playlist?list=UU$channel" >"$tmp/all"
# A channel without Shorts has no such page. Any other failure stops here.
if ! list "https://www.youtube.com/channel/UC$channel/shorts" >"$tmp/shorts" 2>"$tmp/err"; then
	grep -q "does not have a shorts tab" "$tmp/err" || { cat "$tmp/err" >&2; exit 1; }
	echo '{"entries": []}' >"$tmp/shorts"
fi
python3 -I - "$tmp" calliope-backend/src/calliope/channel_videos.json <<'PY'
import json, sys
tmp, out = sys.argv[1:]
read = lambda name: json.load(open(f"{tmp}/{name}"))["entries"]
shorts = {e["id"] for e in read("shorts")}
rows = [
    {"id": e["id"], "title": e["title"], "short": e["id"] in shorts}
    for e in read("all")
    if e["title"] not in ("[Private video]", "[Deleted video]")
]
if not rows:
    sys.exit("YouTube returned no videos; the list was left alone.")
with open(out, "w") as f:
    f.write("[\n" + ",\n".join(json.dumps(r, ensure_ascii=False) for r in rows) + "\n]\n")
print(len(rows), "videos,", sum(r["short"] for r in rows), "of them Shorts")
PY
