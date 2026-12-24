# run inside epN/anim: bash ../../kit/build.sh NAME  -> frames (4 processes), audio, video
rm -rf fr q; mkdir -p fr q; (for k in 0 1 2 3; do node shoot.js full 30 $k 4 0-9999 & done; wait) > render.log 2>&1; echo RENDERED $(ls fr | wc -l)
bash ../../kit/enc.sh $1
