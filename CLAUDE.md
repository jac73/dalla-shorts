# dalla-shorts: rules for every new reel

Read `docs/session-notes.md` (brand, look, story beats) and `README.md` (how a scene works) before making a reel.

## Shareable reels: the current goal (owner, 29 Dec 2026)
- The next reels are **things a student sends to classmates**, judged on shares / reach. The playbook, the queue of ideas and the scorecard are in `docs/shareable-reels.md`.
- **«make the next shareable reel»** (any spelling), or "make the next reel" with no topic: use the skill `next-shareable-reel`. It takes the next idea from the queue and writes the script without asking for a topic. The only stop is the owner's voice recording.
- For these reels the playbook's recipe replaces the general rules on length (20–40 s), the CTA (the send, asked by 10 s; «رابط» only in the pinned comment), the pill and the caption.

## Reels ordered from Telegram: the reel studio (31 Dec 2026)
- The owner's Dalla bot runs the daily reel: it asks Claude for the script, makes the voice, asks Claude for the video, posts it on Instagram and TikTok and answers the comments. The whole path is in `jac73/dalla`, `docs/reel_studio.md`.
- Claude's part is one step per session, started by the message «job=… token=…»: skill `reel-studio`, hand-in with `tools/studio.mjs`. Nobody reads those sessions, so they never ask a question.
- Each of those reels has its branch, `claude/studio-<code>`. When it is out, the next studio reel brings it into `main` (`studio.mjs start`). A lesson goes into `main` only when the owner taps «ضعه في التطبيق», because that publishes it in the app.
- Before giving a new reel its number, look at the other branches too: `node tools/studio.mjs start` prints the next free one in a studio run; otherwise `git ls-remote --heads origin` and look.
- Tests of the tools: `node --test tools/*.test.mjs`.

## Footer (last frame / quiz or CTA card): ALWAYS the app footer
- Use `templates/quiz-footer.html`: the logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك» («دالة» in cyan), and the «GET IT ON Google Play» badge (`assets/google-play-icon.svg`).
- **Never** write the old line «تابع دالة باش تفهم الباك», nor «تابع دالة باش تطلع الرياضيات فالباك». Only the reels made before this rule keep the old footer: 01 (`reels/01-exp`), 11 (`reels/11-ln`) and 12 (`reels/12-arith`).
- Before rendering, run `grep -rnE "تابع|id=\"hdr\"" reels/<new-reel>/`. It must find nothing.

## Numbering
- Every reel lives in `main` as `reels/NN-x` with its video in `renders/NN-x_<len>s.mp4`. A new reel takes the next free number (the next one is 25). Merge it into `main` when it's done, so reels don't stay scattered on session branches.
  - Reel 19 (`reels/19-promo-wide`) is the 16:9 app promo (1920×1080, sound effects only, the app's colours instead of the reels' navy); merge it into `main` with this session's branch.
  - Reel 21 (`reels/21-promo-wide`) is reel 19 re-cut for app 1.7.0 and replaces it: real 1.7.0 screens in an Android phone, the new exam tab, no daily challenge. Use its `shots/` for app screens, not `reels/08-promo/shots/` (screens from before the redesign). The matching Google Play screenshots are in `store/google-play-1.7.0/`.
  - Reels 01–18 are all in `main` (17 and 18 were merged on Dec 20, with the lesson videos `mt_func_l1` and `mt_func_l2`). Reel 16 (`reels/16-suites-scenario`, a remake of 02) is rendered with its `cover.png` and ready to post.

## Lesson videos (a second series, for the app and YouTube)
- One 9:16 video per app lesson, 1–3 min (aim for about 2), made **in the app's lesson order**, starting with شعبة رياضيات (`math_tech`, the stream with every unit): `mt_func_l1`, `mt_func_l2`, … Read the lesson's live order and content (hook text, worked example, questions) from Supabase, not from the seed migrations.
- The skill `next-lesson-video` has the steps, for the script and for the film.
- They live in `lessons/<lesson_id>/` (`script.md`, then `index.html`), video in `renders/lessons/<lesson_id>_<len>s.mp4`. They don't use the reel numbers.
- Same look and voice as the reels. Differences: no comment-keyword CTA, no pill and **no closing question**: end on the summary (the takeaway), because the lesson's own questions follow the video in the app. Use new examples, never the lesson's own questions or worked example. The app footer is only on a 4 s end card after the voice, and the app's copy stops before it (`APP_END`). See `lessons/mt_func_l1`.
  - **Outro with the app (the owner's request, `mt_seq_l2`):** when the recorded voice ends with a CTA, show the app like reel 10: the phone with the real screens, one per promise, then «رابط» typed as a comment and the app footer. This part is for YouTube only: put `APP_END` right after the summary. Reuse the screens in `reels/08-promo/shots/` and `assets/app-screens/`; don't ask the owner for new screenshots.
  - **The app tour shows the latest app version** (the owner's request, `mt_seq_l5`): `assets/app-screens/v1.7.0/` (chapters, lesson with its video, question, exam tab with the expected mark, leaderboard), not the older `reels/08-promo/shots/`. When a newer version changes these screens, or for the next lesson's chapters and lesson screens, draw them again with `tools/app-shots` (see its README).
  - In the outro's app tour, the lesson screen is the new one **with the video** (`assets/app-screens/lesson-video-poster.png` and `-playing.png`, the owner's request, `mt_seq_l3`), never `reels/08-promo/shots/lesson.jpg`, which shows the old text lesson. Since `mt_seq_l4`, draw it with each lesson's own title and hook text: `node tools/lesson-screen.js lessons/<lesson_id> "<title>" "<hook text>" <m:ss>` (it prints where the video goes).
- Published as a public YouTube Short, and in the app: once the lesson is in `main`, the workflow `app-lesson-videos.yml` (`tools/publish_app.mjs`) cuts it at `APP_END`, uploads a 720p copy and the cover to the app's storage and registers it. Nothing to do by hand. Each lesson therefore needs `APP_END` in its `index.html`, a `cover.png`, and exactly one render in `renders/lessons/`. Check locally with `node tools/publish_app.mjs --out /tmp/app <lesson_id>`; test: `node --test tools/publish_app.test.mjs`.

## Hook: a new idea every time (the owner's rule, 23 Dec 2026)
- **Never open with the BAC sheet sliding up** (nor with the 😰, the red stamp or the red «؟» landing on it): almost every reel and lesson video up to `mt_func_l5` did. Don't reuse any earlier hook either; before writing one, read the hooks already used: `grep -rn -i "hook" reels/*/script.md lessons/*/script.md`.
- Find the picture inside the voice line and take it literally. Example: `mt_seq_l1`, where «كاين فخ» became a real mousetrap with the wrong answer written on the cheese. In `mt_seq_l2`, «طالعة!… غالط!» became a roller coaster whose rail drops as the fog clears. In `mt_seq_l3`, «نسيت القانون» became a brick wall holding the formula that falls apart. In `mt_seq_l4`, «وحدة تطير، ولخرى تهبط» became two hot-air balloons tied together until the rope snaps. In `mt_seq_l5`, «عمرك ما تكمل» became a train with no last wagon, stamped ✓ one by one. In `mt_seq_l6`, «كانت مخبية» became a glass tank whose water hides the 2 of each column. In `mt_seq_l7`, «عدد محاصر» became a number trapped between two hydraulic walls. Don't reuse the mousetrap, the roller coaster, the brick wall, the balloons, the train, the tank or the closing walls as the hook of another video.
- What stays: frame 0 is mid-action, and the BAC and the topic are on screen and in the voice by 3 s (a sign, a label, an object; not an exam sheet).

## Look
- **No header strip** (no top banner with logo, دالة, dalla.rf.gd, topic or BAC 3AS). Keep only the thin progress bar at the very top, and start the captions near the top of the frame. Reels 01, 02, 03, 11 and 12 were made before this rule: leave them as they are. 11 and 12 were first numbered 02 (`02-ln`, `02-arith`) on their own branches and were renumbered when all the reels were brought into `main`.
  - Before rendering, also check that the new reel has no `id="hdr"`.
- **People are young adults, 17 or older, never kids** (the owner's rule, 31 Dec 2026): the audience is mostly over 17. About 6.5 heads tall, wide shoulders, a small head with a jaw, brows, and stubble or a beard. No big round heads, no toddler proportions, no baby details (snot bubble, bib). This goes for students, friends, players and crowds. Start from `head()` and `player()` in `reels/24-bac-league/index.html`; don't reuse `student()` from reel 22 or the characters of older reels.
- 1080×1920, 30 fps. Navy `#0b1626`, with cyan `#38d6ff` and yellow `#ffd23f` accents. Cairo 700/900 for text, KaTeX for math.
- Template A, "one world that grows". Darija captions word by word, keywords `[k]` yellow / `[c]` cyan.
- Check every number and every mathematical claim. Ship `script.md` (timed voiceover, pinned comment, caption + hashtags) with the full **post package**: when to post, caption, hashtags, cover (`tools/cover.js`), pinned keyword comment, reply templates, the 24 h answer reveal, the story, and the 48 h scorecard. See `reels/16-suites-scenario/script.md`.

## What the Instagram data says (see `docs/instagram-insights-2026-12.md`)
Write scripts with the skill in `.claude/skills/bac-math-reels-script/SKILL.md`. These rules come from it:
- **Exam payoff over concept explainer.** The winners (10: 98.6k views, 05: 36k) promise something for the BAC: «تمرين … = نفس الأسئلة», «… فثواني». Concept-only reels stop at about 2k.
- **By 3 s:** the BAC and the topic are on screen and in the voice, and frame 0 is mid-action. No «تخيّل معايا…» before the BAC is visible.
- **By about 12 s:** the promise or the core trick is delivered. Average watch time is 11–15 s on every reel, whatever its length.
- **CTA:** the pinned comment and the caption ask for one comment keyword: **«رابط»**. The test is settled: 9.4 requests per 10,000 people reached, against 3.7 for «دالة». (Shareable reels: pinned comment only.) Use the same keyword in the voice, the pill and the end card. Add a small on-screen pill around 12–20 s, and say it once at the end. A CTA only spoken at the end gets no replies.
- **Quiz options use letters (أ / ب / ج),** never numbers that can be read as values. Reveal the answer in a pinned comment after 24 h.
- **Caption:** a hook sentence with correctly spelled search words, plus 3–5 hashtags. **Posting:** at least 6 h between reels, never three on one day. Test the 17:00–20:00 Algeria-time slot.
- **Judge a reel at 48 h** on saves / reach and shares / reach; the target is ≥ 3.5% each. Log the result in the insights doc.

## Voiceover
- **Shareable reels: the livelier voice is the default** (the owner asked for it on 22, 23 and 24): `node tools/tighten.mjs voice-raw.flac voice.flac` shortens the pauses over 0.30 s and plays it 1.18× at the same pitch. Keep the untouched recording as `voice-raw.flac`. Lesson videos keep the voice as it is.
- A script made for the machine voice is written the way it is said, maths included (`أُو آن زائد واحد`, `سبعطاش`); captions and cards keep the written maths (uₙ₊₁, 17).
- Hugging Face doesn't work for this project: don't use it.
- Use `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx, model from the GitHub releases) to get the speech segments, then fill the scene's `V` list. See `reels/02-suites`.

## Render
`CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/NN-x/index.html renders/NN-x_<len>s.mp4 30` (use `--preview t1,t2,…` first).
