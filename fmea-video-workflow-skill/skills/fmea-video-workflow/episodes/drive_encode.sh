#!/bin/bash
# bash drive_encode.sh IN.mp4 OUT.mp4 : full-size picture, just under 7 MB (Drive connector limit)
set -e
in=$1; out=$2; log=$(mktemp -u)
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
br=$(python3 -c "print(int(6.75*8e6/$d-86000))")
C="-c:v libx264 -preset slow -tune animation -b:v $br -maxrate 2500k -bufsize 5000k -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -passlogfile $log"
ffmpeg -v error -y -i "$in" $C -pass 1 -an -f null -
ffmpeg -v error -y -i "$in" $C -pass 2 -c:a aac -b:a 80k -movflags +faststart "$out"
rm -f "$log"*; stat -c '%s bytes' "$out"
