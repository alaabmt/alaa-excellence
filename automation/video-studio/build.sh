#!/usr/bin/env bash
# ./build.sh <crow|rabbit|warning> <voice.mp3> [out.mp4]   — picture, music, effects, mix and logo
set -euo pipefail
story=${1:?story: crow, rabbit or warning}
voice=$(realpath "${2:?narration file}")
out=$(realpath -m "${3:-$story-final.mp4}")
here=$(cd "$(dirname "$0")" && pwd)
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
case $story in
  crow)   dur=97;    py=(music.py sfx.py); music=music.wav;  sfx=sfx_full.wav; mv=0.24; sv=0.42 ;;
  rabbit) dur=57.45; py=(audio.py);        music=rmusic.wav; sfx=rsfx.wav;     mv=0.20; sv=0.40 ;;
  warning) dur=102.6; py=(audio.py);      music=wmusic.wav; sfx=wsfx.wav;     mv=0.07; sv=0.22 ;;
  *) echo "unknown story: $story" >&2; exit 1 ;;
esac
for f in "${py[@]}"; do (cd "$work" && python3 "$here/$story/$f"); done
node "$here/render.js" "$story" video "$work/silent.mp4"
ffmpeg -v error -y -i "$work/silent.mp4" -i "$voice" -i "$work/$music" -i "$work/$sfx" -i "$here/assets/tamayuz-mark.png" \
  -filter_complex "[1:a]aresample=44100,apad[v];[2:a]volume=$mv[m];[3:a]volume=$sv[s];[v][m][s]amix=inputs=3:duration=shortest:normalize=0,loudnorm=I=-15:TP=-1.5,aresample=44100[a];[0:v][4:v]overlay=W-w-36:30:format=auto,format=yuv420p[p]" \
  -map "[p]" -map "[a]" -c:v libx264 -preset slow -crf 23 -maxrate 4M -bufsize 8M -c:a aac -b:a 160k -ac 2 -t "$dur" -movflags +faststart "$out"
echo "done: $out"
