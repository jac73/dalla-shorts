---
name: next-shareable-reel
description: Make the next reel of the shareable series (reels students send to classmates) for @dalla.rf.gd, from the queue in docs/shareable-reels.md. Use it when the owner writes «make the next shareable reel», "next sharable reel", "next reel to send", "make the next reel" with no topic, or names an idea from the queue (sinx-trap, bac-league…); also when they send the voice recording for a shareable reel, say one is posted, or ask to check how one did.
---

# Next shareable reel

The owner only sends a short message such as «make the next shareable reel». Everything needed is in the repo, so don't ask for a topic or for approval of the idea. There is **one stop**: the voice, which the owner records.

A reel ordered from the Telegram bot (a message with «job=… token=…») follows `.claude/skills/reel-studio/SKILL.md`, which uses the steps below and hands the work back to the bot. There the voice is made by the bot, and so are the posting, the first comment and the replies.

## 1. Read first
1. `docs/shareable-reels.md`: the recipe, the queue and the idea's details. **Its recipe wins** over `CLAUDE.md` and over the script skill where they differ (length, the ask, the pill, the caption).
2. `CLAUDE.md` (look, footer, hook rule, render) and `.claude/skills/bac-math-reels-script/SKILL.md` (Darija, how to read the math out, math check, post package).
3. The latest state of the queue. Other sessions work on other branches:
   ```bash
   git fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
   git diff HEAD origin/main -- docs/shareable-reels.md
   git log --remotes --oneline -8 -- docs/shareable-reels.md
   ```
   If `origin/main` is ahead, merge it first. If another branch has already started an idea, don't start it again.

## 2. Score what is already out
For each `posted` row that is at least 48 h old and has no verdict, read Instagram through Windsor (`instagram`; fields `timestamp, media_caption, media_views, media_reach, media_saved, media_shares, media_reel_avg_watch_time, media_reel_skip_rate`; read only). If a `rendered` row shows up there, it has been posted: update its status.
- Fill reach, shares / reach and the verdict from the scorecard, log a line in `docs/instagram-insights-2026-12.md`, and change the queue as the scorecard says (sequel, new first 3 s, or drop).
- If Windsor isn't connected in the session, say so in one line and go on. Never invent a number.

## 3. Pick
- The first `todo` row, or the idea the owner names. A `waiting for voice` row isn't picked again: remind the owner of it in one line.
- "Not before" is a posting date, not a reason to wait: make the reel now.
- Queue empty: follow "When the queue is empty" in the playbook, add the ideas, and make the first one.

## 4. Write the script, then stop for the voice
1. NN is the next free number in `reels/` (check the other branches too). Create `reels/NN-<idea>/script.md`, on the model of `reels/18-tangent/script.md`, with **the message the student sends** as its first line. Include the timed plan, the voiceover, the post package in its shareable version, the scorecard and the math check.
2. Do the idea's "before writing" checks: count the app's numbers again, open the papers. If a count changed, change the script.
3. Check before showing it:
   - 35–75 spoken words;
   - the trick by 8 s and «ابعثها لـ…» by 10 s;
   - one request, and no «رابط» in the voice, the pill or the caption;
   - a hook no earlier reel or lesson has used: `grep -rn -i "hook" reels/*/script.md lessons/*/script.md`;
   - no exam sheet, and no claim without its count.
4. Set the row to `waiting for voice` with its reel number, commit and push.
5. Reply briefly with the hook in one line, the voiceover to record (ready to copy, math in words), and a request to send the recording back. Nothing else is needed from the owner.

## 5. When the recording arrives
1. Keep it as `voice-raw.flac`, make it livelier with `node tools/tighten.mjs voice-raw.flac voice.flac` (the owner asked for it on reels 22, 23 and 24: pauses shortened, 1.18×), run `tools/align.py --model turbo` on `voice.flac`, then fill `V`. If the owner changed words, follow the recording, and check the math again. Check the letters too: if the voice says «a» for m (reels 05 and 23), the screen says a. Never caption a word you aren't sure of.
2. Build `index.html`, from the last frame back to the first so it loops, with the app footer from `templates/quiz-footer.html` held 1–1.5 s. The send pill is on screen with the spoken ask.
3. Preview the frames, look at them, fix, then render (`CLAUDE.md`, "Render") and make `cover.png`. Run the two greps from `CLAUDE.md` (old footer, header strip).
4. Add the reel to the table in `README.md` and to the scripts in `package.json`, and update the next free number in `CLAUDE.md`. Set the row to `rendered`. Commit, push, and bring it into `main` as `CLAUDE.md` says ("Numbering").
5. Send the video and the cover, then the post package ready to paste: day and hour, caption, pinned comment, replies, the 24 h answer, the story.

## 6. After posting
«posted» sets the row to `posted` with the date. «check the last reel» runs step 2 for it.
