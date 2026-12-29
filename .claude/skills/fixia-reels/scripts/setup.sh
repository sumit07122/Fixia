#!/bin/bash
# usage: setup.sh <project-dir>   Creates a reel project. Needs node, playwright, ffmpeg, python3.
set -e; H="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$1/assets" "$1/vo"; cd "$1"
cp "$H"/{engine.js,index.html,render.js,voice.py,timeline.py} .
[ -f package.json ] || npm init -y >/dev/null; npm i three@0.188 @fontsource/poppins >/dev/null
[ -f beats.json ] || cp "$H/../examples/rahul/beats.json" .; [ -f scene.js ] || cp "$H/../examples/rahul/scene.js" .
echo "ready: edit beats.json and scene.js"
