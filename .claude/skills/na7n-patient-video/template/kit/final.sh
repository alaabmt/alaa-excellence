# all checks of one finished video, side by side: bash kit/final.sh EP  (run from the scratch root)
cd ep$1/anim; V=na7n-$1.mp4; PY=../../film/be/bin/python
($PY ../../kit/chk.py $V > c1.txt 2>&1 & $PY ../../kit/sync.py $V > c2.txt 2>&1 & ffmpeg -hide_banner -nostats -i $V -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" > c3.txt & wait); echo "== $1"; cat c1.txt c2.txt c3.txt
