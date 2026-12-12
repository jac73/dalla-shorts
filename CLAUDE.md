# dalla-shorts: rules for every new reel

Read `docs/session-notes.md` (brand, look, story beats) and `README.md` (how a scene works) before making a reel.

## Footer (last frame / quiz or CTA card): ALWAYS the app footer
- Use `templates/quiz-footer.html`: the logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك» («دالة» in cyan), and the «GET IT ON Google Play» badge (`assets/google-play-icon.svg`).
- **Never** write the old line «تابع دالة باش تفهم الباك», nor «تابع دالة باش تطلع الرياضيات فالباك». Only the reels made before this rule keep the old footer: 01 (`reels/01-exp`), 11 (`reels/11-ln`) and 12 (`reels/12-arith`).
- Before rendering, run `grep -rnE "تابع|id=\"hdr\"" reels/<new-reel>/`. It must find nothing.

## Numbering
- Every reel lives in `main` as `reels/NN-x` with its video in `renders/NN-x_<len>s.mp4`. A new reel takes the next free number (the next one is 13). Merge it into `main` when it's done, so reels don't stay scattered on session branches.

## Look
- **No header strip** (no top banner with logo, دالة, dalla.rf.gd, topic or BAC 3AS). Keep only the thin progress bar at the very top, and start the captions near the top of the frame. Reels 01, 02, 03, 11 and 12 were made before this rule: leave them as they are. 11 and 12 were first numbered 02 (`02-ln`, `02-arith`) on their own branches and were renumbered when all the reels were brought into `main`.
  - Before rendering, also check that the new reel has no `id="hdr"`.
- 1080×1920, 30 fps. Navy `#0b1626`, with cyan `#38d6ff` and yellow `#ffd23f` accents. Cairo 700/900 for text, KaTeX for math.
- Template A, "one world that grows". Darija captions word by word, keywords `[k]` yellow / `[c]` cyan.
- Check every number and every mathematical claim. Ship `script.md` (timed voiceover, pinned comment, caption + hashtags).

## Voiceover
- Hugging Face doesn't work for this project: don't use it.
- Use `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx, model from the GitHub releases) to get the speech segments, then fill the scene's `V` list. See `reels/02-suites`.

## Render
`CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/NN-x/index.html renders/NN-x_<len>s.mp4 30` (use `--preview t1,t2,…` first).
