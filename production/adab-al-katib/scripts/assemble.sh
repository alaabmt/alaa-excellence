#!/usr/bin/env bash
# الاستخدام: assemble.sh framesDir out.mp4 [audio.wav]
set -euo pipefail
F=$1;O=$2;A=${3:-}
if [ -n "$A" ]; then
 ffmpeg -y -loglevel error -framerate 30 -i "$F/f%06d.png" -i "$A" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$O"
else
 ffmpeg -y -loglevel error -framerate 30 -i "$F/f%06d.png" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart "$O"
fi
