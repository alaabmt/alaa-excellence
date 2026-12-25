# re-render some seconds of one finished episode, then rebuild it: bash kit/patch.sh EP "77-84.3,94.6-103.2" "2 3"   (seconds of the file, quarters to encode again)
cd ep$1/anim; until grep -q ENCODED build.log 2>/dev/null; do sleep 1; done
(node shoot.js full 30 0 2 $2 & node shoot.js full 30 1 2 $2 & wait) > re.log 2>&1
N=$(ls fr | wc -l); Q=$(( (N+3)/4 )); for k in $3; do ffmpeg -v error -y -framerate 30 -start_number $((k*Q)) -i fr/%05d.jpg -frames:v $Q -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 17 -preset medium -threads 1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv q/$k.mp4 & done; wait
ffmpeg -v error -y -f concat -safe 0 -i q/l.txt -c copy q/v.mp4 && ffmpeg -v error -y -i q/v.mp4 -i a.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart na7n-$1.mp4 && ffprobe -v error -show_entries format=duration,size:stream=codec_name,nb_frames -of csv=p=0 na7n-$1.mp4 && echo PATCHED
