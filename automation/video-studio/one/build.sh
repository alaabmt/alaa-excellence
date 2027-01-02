#!/usr/bin/env bash
# one/build.sh <trip|agreed> <voice1> <voice2> <voice3> <outdir> -> full.mp4 (1080), small.mp4 (720), cover.jpg
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; s=$1; a=$(realpath "$2"); b=$(realpath "$3"); c=$(realpath "$4"); mkdir -p "$5"; cd "$5"; MB=${MB:-6}
/usr/bin/python3 "$here/audio.py" "$s" "$a" "$b" "$c"
node "$here/render.js" "$s" video p1.mp4 0 75 & p=$!; node "$here/render.js" "$s" video p2.mp4 75 999; wait $p
node "$here/render.js" "$s" cover cover0.jpg
printf "file p1.mp4\nfile p2.mp4\n" > l.txt; logo="$here/../assets/tamayuz-mark.png"
ffmpeg -v error -y -f concat -i l.txt -i mix.wav -i "$logo" -filter_complex "[0:v][2:v]overlay=W-w-36:30:format=auto,format=yuv420p[p]" -map '[p]' -map 1:a -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -ac 2 -movflags +faststart full.mp4
ffmpeg -v error -y -i cover0.jpg -q:v 3 cover.jpg
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 full.mp4); br=$(python3 -c "print(int($MB*8000/$d)-100)")
V="-vf scale=720:1280 -c:v libx264 -preset slow -b:v ${br}k -passlogfile pl"
ffmpeg -v error -y -i full.mp4 $V -pass 1 -an -f null /dev/null; ffmpeg -v error -y -i full.mp4 $V -pass 2 -c:a aac -b:a 96k -movflags +faststart small.mp4; rm -f pl*
for f in full small; do ffmpeg -v error -i $f.mp4 -f null - && echo "$s $f decodes $(stat -c %s $f.mp4) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f.mp4)"; done
ffmpeg -hide_banner -i small.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
