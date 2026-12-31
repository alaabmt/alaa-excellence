#!/usr/bin/env bash
# PHOTO=me.jpg series3/build.sh <1|2|3> <voice.mp3> <out.mp4>
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
n="$1"; voice="$(realpath "$2")"; out="$(realpath -m "$3")"
work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
(cd "$work" && python3 "$here/audio.py" "$n")
node "$here/render.js" "$n" video "$work/silent.mp4"
dur="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$work/silent.mp4")"
# narration clean-up: cut the low rumble and the very high bursts, then reduce steady hiss
clean="highpass=f=85,highpass=f=85,afftdn=nr=14:nf=-42:tn=1,lowpass=f=12000,deesser=i=0.3"
ffmpeg -v error -y -i "$work/silent.mp4" -i "$voice" -i "$work/fx.wav" -i "$here/../assets/tamayuz-mark.png" \
  -filter_complex "[1:a]aresample=48000,$clean,aresample=44100,apad=whole_dur=$dur[v];[2:a]volume=0.2[s];[v][s]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5,aresample=44100[a];[0:v][3:v]overlay=W-w-36:30:format=auto,format=yuv420p[p]" \
  -map '[p]' -map '[a]' -c:v libx264 -preset medium -crf 22 -c:a aac -b:a 192k -t "$dur" -movflags +faststart "$out"
