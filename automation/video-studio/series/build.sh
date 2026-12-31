#!/usr/bin/env bash
# PHOTO=me.jpg series/build.sh <1|2|3> <voice.mp3> <out.mp4>
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; root="$here/.."
n="$1"; voice="$(realpath "$2")"; out="$(realpath -m "$3")"
work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
(cd "$work" && python3 "$here/audio.py" "$n")
node "$here/render.js" "$n" video "$work/silent.mp4"
# the cover is the first half second, so players and platforms can pick it
node "$here/thumbs.js" "$work"
ffmpeg -v error -y -i "$work/thumb-$n.jpg" -i "$root/assets/tamayuz-mark.png" -filter_complex "overlay=W-w-60:56" -q:v 2 "$work/cover.jpg"
cp "$work/cover.jpg" "$(dirname "$out")/cover-$n.jpg"
# bounded length: an endless apad can fill the disk
dur="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$work/silent.mp4")"
ffmpeg -v error -y -i "$work/silent.mp4" -i "$voice" -i "$work/fx.wav" -i "$root/assets/tamayuz-mark.png" -i "$work/cover.jpg" \
  -filter_complex "[1:a]aresample=44100,apad=whole_dur=$dur[v];[2:a]volume=0.22[s];[v][s]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-15:TP=-1.5,aresample=44100[a];[0:v][3:v]overlay=W-w-36:30:format=auto[l];[l][4:v]overlay=0:0:enable='lt(t,0.5)',format=yuv420p[p]" \
  -map '[p]' -map '[a]' -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -t "$dur" -movflags +faststart "$out"
