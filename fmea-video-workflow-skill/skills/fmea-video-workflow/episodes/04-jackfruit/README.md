# Episode 4: jackfruit cannery
- Narration supplied by the owner on 31 Dec 2026 (recorded outside ElevenLabs because credit had run out). Text: `jackfruit_script_ar_v4_clean.txt`.
- Word times come from `transcribe_local.py` (faster-whisper, runs here, no credits). Convert first: `ffmpeg -i voice.mp3 -ar 16000 -ac 1 -f f32le v16.raw`.
- The owner asked for special effects: rewind between the two verdicts, stamps, dive from the map into the blanching tank, 448 falling cubes (8 x 8 x 7), 100 flipping tiles (74 -> 90), searchlight, confetti. Every effect shows a fact from the script.
- Same build as episode 3: `world.js`, `film.js`, `sfx.py`, `rend.cjs`, then ffmpeg mux.
- Hook, viewer benefit, mindset and "try it with your team" were added at the owner's request; keep this structure for later scripts. Use common words («موظف», not «فاحص»).
