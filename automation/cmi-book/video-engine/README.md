# Video engine (Days 19-30, English)

Voice: ElevenLabs eleven_v4, voice "Alaa English" (vvLrNzoqxDsAWiX2Niw8), stability 0.55, similarity 0.9,
pause tags only (no emotion tags: the owner found them "not real"). Speed: whole audio x1.15 with ffmpeg atempo.
Closing line (cta.mp3): "For more information, read my book. Mastering Case Mix Index."

Steps for a new day: write the script (owner approves it) -> generate the narration -> transcribe for word
timings (eleven_scribe_v1, drop the [tag] tokens) -> adapt the scene list in engine20.py -> mix narration + cta.mp3,
atempo 1.15 -> `python3 -I engine20.py audio.mp3 DayNN_EN.mp4`, then `NODE_PATH=$(npm root -g) node engine20_render.js`
-> thumbnail with thumb2.py. Put DayNN_EN.mp4 and DayNN_thumb_9x16.png in ../videos/. Add the day to
../videos/approved.json ONLY after the owner approves the video. Publishing: ../post_video.py.
