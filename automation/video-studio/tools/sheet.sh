#!/usr/bin/env bash
# PHOTO=me.jpg tools/sheet.sh <film> <step> <from> <to> <out.jpg>   contact sheet before building
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"; export STORY=mind FILM="$1"; d="$(mktemp -d)"; trap 'rm -rf "$d"' EXIT
node "$here/style2/render.js" 3 stills "$d" $(python3 -c "import sys;s,a,b=map(float,sys.argv[1:]);print(*[round(a+i*s,2) for i in range(int((b-a)/s)+1)])" "$2" "$3" "$4")
ffmpeg -v error -y -i "$d/%02d.jpg" -vf "scale=230:-1,tile=11x4" -frames:v 1 "$5"
