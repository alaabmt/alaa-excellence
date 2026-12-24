# run inside epN/anim: bash enc.sh NAME  (fr/*.jpg + a.m4a -> NAME.mp4)
N=$(ls fr | wc -l); Q=$(( (N+3)/4 )); mkdir -p q
for k in 0 1 2 3; do ffmpeg -v error -y -framerate 30 -start_number $((k*Q)) -i fr/%05d.jpg -frames:v $Q -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 17 -preset medium -threads 1 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv q/$k.mp4 & done; wait
for k in 0 1 2 3; do echo "file '$k.mp4'"; done > q/l.txt; ffmpeg -v error -y -f concat -safe 0 -i q/l.txt -c copy q/v.mp4
ffmpeg -v error -y -i q/v.mp4 -i a.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart $1.mp4; ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of csv=p=0 $1.mp4; echo ENCODED
