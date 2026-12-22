#!/bin/sh
# Runs Calliope for the ComfyUI Agent Panel on macOS or Linux: one server, one address.
# Installs and builds what is missing. Extra arguments go to the server, for example
#   ./start-panel.sh --host 0.0.0.0   to reach it from another computer on your network
set -e
cd "$(dirname "$0")"
backend=calliope-backend
static=$backend/src/calliope/static

if [ ! -x $backend/.venv/bin/python ]; then
	python3 -m venv $backend/.venv
	$backend/.venv/bin/pip install -e $backend comfy-api-proxy
fi
if [ ! -d $static ] || [ -n "$(find calliope-web/src -newer $static/index.html -print -quit)" ]; then
	(cd calliope-web && { [ -d node_modules ] || npm ci; } && npm run build)
	rm -rf $static
	cp -R calliope-web/build $static
	touch $static/index.html
fi
cd $backend
exec .venv/bin/python -m calliope.main "$@"
