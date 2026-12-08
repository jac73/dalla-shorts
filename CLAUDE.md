# dalla-shorts: rules for new reels

- Read `docs/session-notes.md` (brand, look, story beats) and `README.md` (how a scene works) before making a reel.
- **Quiz / last-frame footer:** every new reel (03 and later) uses `templates/quiz-footer.html`: the logo, «هبط تطبيق دالة باش تتهنى من الرياضيات فالباك», and the Google Play badge. Do not change the footer of reels 01 and 02.
- **With a voiceover, do this directly. It is the path that works, so don't experiment:**
  1. `cp <upload> reels/NN-x/voice.wav`
  2. `python3 tools/transcribe.py reels/NN-x/voice.wav`: faster-whisper medium/int8, about 2.5 minutes for 95 seconds of audio. The model is cached in `~/.cache/huggingface`, so if it's missing it downloads with `HF_HUB_DISABLE_XET=1` (the script sets this).
  3. Copy `reels/03-geo/index.html` as the starting point: header, word-timed `CAPS`, the number track, pop cards, the rule card and the quiz with the new footer. Fill in the times from `voice.words.json`.
  4. Preview about 18 times in one contact sheet: `CHROMIUM_PATH=/opt/pw-browsers/chromium FRAMES_TMP=<scratchpad> node render.js <scene> <prefix> --preview t1,t2,…`
  5. Render once in the background (about 10 minutes): `node render.js <scene> renders/NN-x_<len>s.mp4 30`, with the same environment variables.
