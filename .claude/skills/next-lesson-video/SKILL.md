---
name: next-lesson-video
description: Make the video of a lesson of the Dalla app (9:16, 1 to 3 minutes, played inside the lesson and posted as a Short) - its script, then its film. Use it when the owner asks for the next lesson video or names a lesson (mt_func_l6…), sends the voice recording for one, or when the reel studio orders one.
---

# Next lesson video

A video explains one lesson of the app, in the app's order, and plays before the lesson's own questions. `CLAUDE.md`, "Lesson videos", has the rules; the model to copy is the newest lesson in `lessons/`, today `lessons/mt_seq_l7`.

## Which lesson
The one named, or the first without a video in the app's order: شعبة رياضيات (`math_tech`) first, then the other streams. Read it **live from Supabase** (project `mxipaxeckzmlhwmmldvt`; tables `units`, `lessons`, `questions`, `lesson_formula_cards`, `lesson_videos`, `lesson_video_shares`), never from the seed migrations. In a studio run it is `lesson` in the brief: title, unit, `hook_text`, `worked_example`, `questions` with their solutions, `formula_cards`.

## The script
1. **Read** `CLAUDE.md`, the last two `lessons/*/script.md`, and the script skill (`bac-math-reels-script`) for the Darija and the way maths is read out.
2. **List what the lesson's questions ask for.** After the video the student must be able to answer them. Teach the methods, on **new examples**: never the worked example, never a question of the lesson, never an example of an earlier video (`grep -rn "<the numbers>" lessons/*/script.md`).
3. **One world that grows:** one picture carries the whole lesson, and its hook takes a phrase of the voice literally. Check it is new: `grep -rn -i "hook" reels/*/script.md lessons/*/script.md`. Never an exam sheet.
4. **The shape** (about 2 minutes, 170 to 260 words):
   - 0–8 s: the hook; the BAC and the topic by 3 s;
   - the idea on the picture, before its name and its formula;
   - one example done the way the BAC wants it, step by step;
   - the trap most students fall into;
   - the summary, three to five lines. **The app's copy stops here** (`APP_END`): no closing question, the lesson's own questions come next;
   - then the outro, for YouTube and the social posts only: «وهاذ الدرس، وجميع دروس الرياضيات، تلقاهم منظمين فتطبيق دالة…», and «اكتب رابط فالتعليقات، ونبعثهولك». Leave a full stop and an empty line before it, so that the voice pauses there.
5. **Say how often it comes in the BAC only if you counted** (`dalla/docs/official_program_2026_27.md` lists what is rare).
6. `lessons/<lesson_id>/script.md`, with the same parts as the model: what the lesson covers, the idea, the voiceover, the timed plan, the post package, **the maths check** (every number computed, not read again), and which other streams could share it.

## The film
1. Align the voice (`tools/align.py --model turbo`), then build `index.html` from the newest lesson's scene. Set `APP_END` just after the summary.
2. **The outro** shows the app's newest version: `assets/app-screens/v1.7.0/`. This lesson's own screens:
   - `node tools/lesson-screen.js lessons/<lesson_id> "<title>" "<hook text>" <m:ss>` draws the lesson screen and prints where the video goes;
   - the chapters screen comes from `tools/app-shots` (it needs a `dalla` checkout and Flutter, `README.md` there). If Flutter can't be installed, use the previous lesson's chapters screen, without the ring around a wrong lesson, and say so.
3. Preview a frame every few seconds and **look at them**: nothing cut, nothing on top of something else, formulas right, captions in step with the voice.
4. Render to `renders/lessons/<lesson_id>_<len>s.mp4` (**one file per lesson**: delete an older one), then `cover.png`. If the sound touches 0 dB, pass the render's audio through a limiter, as in `lessons/mt_seq_l7/script.md`.
5. `node tools/publish_app.mjs --out /tmp/app <lesson_id>` must work, and the copy must end on the summary.
6. The table in `README.md`, the scripts in `package.json`, and the hook in the list of `CLAUDE.md` ("Hook"), so that nobody uses it again. Commit.

Merging into `main` publishes the video in the app. In a studio run only the `release` step does it; in a session with the owner, ask first.
