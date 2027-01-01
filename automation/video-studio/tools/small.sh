i=$1; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 fin$i.mp4); b=$(python3 -c "print(int(6.0e6*8/$d-135000))")
ffmpeg -v error -y -i fin$i.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -preset medium -b:v $b -pass 1 -passlogfile p$i -an -f null - 
ffmpeg -v error -y -i fin$i.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -preset medium -b:v $b -pass 2 -passlogfile p$i -c:a aac -b:a 128k -movflags +faststart sm$i.mp4
sha256sum sm$i.mp4; ls -l sm$i.mp4
