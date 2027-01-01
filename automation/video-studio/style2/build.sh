#!/usr/bin/env bash
# PHOTO=me.jpg style2/build.sh <1|2|3> <voice.mp3> <out.mp4>   (renders in 4 parallel workers; STORY=salem picks a story folder)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
n="$1"; voice="$(realpath "$2")"; out="$(realpath -m "$3")"
work="$(mktemp -d)"; trap 'rm -rf "$work"' EXIT
[ -n "${ASIS:-}" ] || (cd "$work" && python3 "$here/audio.py" "$n")
N="$(node "$here/render.js" "$n" frames x)"
for ((f=0,i=100;f<N;f+=120,i++)); do echo "file p$i.mp4" >> "$work/list"; echo "$i $f"; done | xargs -P4 -L1 bash -c 'node "$0/render.js" "$1" video "$2/p$3.mp4" "$4" $(($4+120))' "$here" "$n" "$work"
ffmpeg -v error -y -f concat -i "$work/list" -c copy "$work/silent.mp4"
dur="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$work/silent.mp4")"
# ASIS=1: the recording already holds its music and effects; only the overall level moves (GAIN), nothing is added
# BAR="<episode title>" adds the owner's bottom bar (title, channel, website); required for every episode
if [ -n "${ASIS:-}" ]; then
  : "${BAR:?set BAR to the episode title: the bottom bar is part of every episode}"
  node "$here/bar.js" "$BAR" "$work/bar.png"
  ffmpeg -v error -y -i "$work/silent.mp4" -i "$voice" -i "$here/../assets/tamayuz-mark.png" -i "$work/bar.png" -filter_complex "[1:a]volume=${GAIN:-0dB},apad=whole_dur=$dur[a];[0:v][2:v]overlay=W-w-36:30:format=auto[m];[m][3:v]overlay=format=auto,format=yuv420p[p]" \
    -map '[p]' -map '[a]' -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -ar 44100 -t "$dur" -movflags +faststart "$out"; exit
fi
clean="highpass=f=80,afftdn=nr=8:nf=-45:tn=1,lowpass=f=13000,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=140:makeup=2"
ffmpeg -v error -y -i "$work/silent.mp4" -i "$voice" -i "$work/fx.wav" -i "$here/../assets/tamayuz-mark.png" \
  -filter_complex "[1:a]aresample=48000,$clean,aresample=44100,apad=whole_dur=$dur[v];[2:a]volume=0.32[s];[v][s]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5,volume=2dB,alimiter=limit=0.85:level=false,aresample=44100[a];[0:v][3:v]overlay=W-w-36:30:format=auto,format=yuv420p[p]" \
  -map '[p]' -map '[a]' -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -t "$dur" -movflags +faststart "$out"
