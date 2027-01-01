#!/usr/bin/env bash
# PHOTO=me.jpg tools/make.sh <film> <voice.mp3> <outdir>   film of STORY=mind -> fin1.mp4 (1080), sm1.mp4 (720, about 6 MB), cover.jpg, q1/q2.jpg, loudness
# ASIS=1 GAIN=-1.2dB when the recording already holds its music and effects.
set -euo pipefail
here="$(cd "$(dirname "$0")/.." && pwd)"; export STORY=mind FILM="$1"; voice="$(realpath "$2")"; mkdir -p "$3"; out="$(realpath "$3")"
bash "$here/style2/build.sh" 3 "$voice" "$out/fin1.mp4"; node "$here/style2/render.js" 3 cover "$out/cover.jpg"; cd "$out"
bash "$here/tools/small.sh" 1 & ffmpeg -v error -i fin1.mp4 -f null - && echo "full ok" & ffmpeg -v error -y -i fin1.mp4 -vf "fps=2,scale=190:-1,tile=14x4" q%d.jpg & wait
ffmpeg -v error -i sm1.mp4 -f null - && echo "small ok"; ffprobe -v error -show_entries stream=nb_frames:format=duration,size -of csv=p=0 fin1.mp4
ffmpeg -i fin1.mp4 -af ebur128=peak=true -vn -f null - 2>&1 | tail -12 | grep -E "I:|Peak:"
