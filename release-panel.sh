#!/bin/sh
# Builds what the ComfyUI Agent Panel installs: the server, the built web app and the
# example workflows, with every package version fixed. It becomes one commit on the
# panel-dist branch, so installing needs neither Node nor git.
#   ./release-panel.sh          commit it
#   git push origin panel-dist  then put the commit's id in comfyui-mcp (src/services/calliope.ts)
set -e
cd "$(dirname "$0")"
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first." >&2; exit 1; }
(cd calliope-web && npm ci --silent && npm run build >/dev/null)
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT
git archive HEAD LICENSE THIRD_PARTY_NOTICES.md README.md example_ComfyUI_workflows calliope-backend/src | tar -x -C "$out"
cp -R calliope-web/build "$out/calliope-backend/src/calliope/static"
echo comfy-api-proxy | uv pip compile --quiet --universal --python-version 3.12 --no-header --no-annotate \
	calliope-backend/pyproject.toml - -o "$out/requirements.txt"
export GIT_INDEX_FILE="$out/.index"
git --work-tree="$out" add --all --force -- . ':!.index' ':!.index.lock'
tree=$(git write-tree)
parent=$(git rev-parse --verify --quiet refs/heads/panel-dist || git rev-parse --verify --quiet refs/remotes/origin/panel-dist || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Panel build of $(git rev-parse --short HEAD)")
git update-ref refs/heads/panel-dist "$commit"
echo "$commit"
