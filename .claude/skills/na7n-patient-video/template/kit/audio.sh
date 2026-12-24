# run inside epN/anim: effects + music + narration -> a.m4a (-14 LUFS)
PY=${PY:-python3}; $PY sfx.py > sfx.log 2>&1 || { tail -5 sfx.log; exit 1; }
M=$(ffmpeg -hide_banner -i mix_raw.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p'); eval $(echo "$M" | python3 -c "import json,sys;d=json.load(sys.stdin);print(' '.join(f'{k}={d[k]}' for k in('input_i','input_tp','input_lra','input_thresh','target_offset')))")
ffmpeg -v error -y -i mix_raw.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$input_i:measured_TP=$input_tp:measured_LRA=$input_lra:measured_thresh=$input_thresh:offset=$target_offset:linear=true" -ar 48000 -c:a aac -b:a 256k a.m4a
head -1 sfx.log; tail -2 sfx.log
