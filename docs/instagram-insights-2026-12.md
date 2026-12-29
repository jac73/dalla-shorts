# Instagram insights: what worked, what didn't (Dec 7–28, 2026)

> The newest numbers are in "Update, Dec 29". The tables above it are the Dec 15–17 readings, kept for comparison.

Source: @dalla.rf.gd, pulled through the Windsor.ai connector on Dec 15, 2026, and again on the morning of Dec 17 (the per-reel table has the Dec 17 totals).
- The account is connected with Instagram Login, so likes and comment counts aren't available. Saves, shares, reach, watch time and skip rate are.
- The Windsor trial reads only the last 30 days.

**Caveat:** this is 14 reels over one week, with two outliers. Treat every rule below as a strong hypothesis to keep testing, not as proof.

## The account

- **1,463 followers** on Dec 15, **2,008** on Dec 17. Daily views went from about 3,000 (Dec 7) to a peak of 47,000 (Dec 13), then eased to 25,500 on Dec 16 as reel 10 slowed down.
- **98% of views come from non-followers.** Distribution depends on how strangers react: saves, shares and watch time.
- **Audience:**
  - Countries: 96% Algeria, then Morocco and Syria.
  - Ages (followers who report one): 44% are 18–24, 25% are 13–17, about 19% are 25–34 and about 12% are 35+ (probably parents or teachers).
  - Women are slightly more numerous than men.

## Per reel

Totals on the morning of Dec 17. Reel 16 was about 14 h old.

| Reel | Length | Posted (Algeria time) | Views | Reach | Saves / reach | Shares / reach | Avg watch | Skipped in 0–3 s |
|---|---|---|---|---|---|---|---|---|
| **10 تمرين الدوال** | 79 s | Sat 12, 16:41 | **108,014** | 88,111 | **4.5%** | **4.1%** | 11.2 s | 64% |
| **05 نقطة الدوران** | 96 s | Wed 9, 19:38 | **46,655** | 39,496 | **4.1%** | **5.2%** | 15.4 s | 51% |
| **15 المناقشة البيانية** | 117 s | Tue 15, 10:29 | **21,474** | 17,670 | **4.6%** | 2.0% | 12.3 s | 59% |
| **16 تمرين المتتاليات** (remake of 02) | 95.5 s | Wed 16, 18:57 | **13,416** | 11,249 | **4.2%** | **3.6%** | 9.1 s | 68% |
| 13 sin/cos | 71 s | Sat 12, 23:39 | 4,483 | 3,602 | 2.1% | 2.9% | **21.9 s** | 64% |
| 06 \|f(x)\| | 82 s | Thu 10, 09:44 | 3,384 | 2,379 | 2.1% | 1.2% | 15.1 s | 59% |
| 14 الاشتقاق والتكامل | 93 s | Mon 14, 12:44 | 3,190 | 2,535 | 3.2% | 1.7% | 12.0 s | 56% |
| 09 المعادلات التفاضلية | 104 s | Sat 12, 09:00 | 2,352 | 1,912 | 1.2% | 0.7% | 11.7 s | 60% |
| 04 f(−x) | 69 s | Wed 9, 10:19 | 1,951 | 1,539 | 1.5% | 1.9% | 13.9 s | 52% |
| 07 Telegram | 39 s | Thu 10, 12:09 | 1,847 | 1,366 | 1.2% | 0.6% | 9.3 s | 54% |
| 12 المتتالية الحسابية | 94 s | Mon 7, 19:02 | 1,838 | 1,452 | 1.4% | 1.7% | 15.5 s | 56% |
| 01 الدالة الأسية | 30 s | Mon 7, 13:04 | 1,832 | 1,436 | 0.3% | 0.2% | 12.6 s | **48%** |
| 17 إشارة 1 − ln x | 62 s | Wed 16, 12:43 | 1,683 | 1,307 | 2.8% | 1.9% | 7.6 s | 72% |
| Untitled post, hashtags only (not in this repo) | ? | Wed 16, 22:06 | 1,504 | 1,324 | 2.0% | 1.0% | 9.5 s | 74% |
| 08 app promo | 40 s | Fri 11, 20:30 | 856 | 493 | 4.7% | 2.6% | 11.0 s | 58% |
| 02 المتتاليات (3 أسئلة) | 104 s | Tue 8, 19:46 | 420 | 258 | 3.5% | 3.1% | 13.9 s | 61% |
| 11 الدالة اللوغاريتمية | 75 s | Tue 8, 14:36 | 406 | 302 | 1.3% | 2.3% | 10.4 s | 64% |
| 03 المتتالية الهندسية | 98 s | Tue 8, 11:15 | 200 | 134 | 0.7% | 0% | 8.1 s | 67% |

How each post was matched to its reel:
- Most posts were matched by caption.
- 07 was confirmed by the Telegram link in its comments.
- 03 was matched by elimination (posted Dec 8, caption «#رياضيات #باك»).
- 15 and 16 were matched by caption («رسم المنحنيات والمناقشة البيانية…», «المتتاليات…»).
- «اشارة دالة لوغارتمية…» (Dec 16, 12:43) is reel 17 (`reels/17-ln-sign`). The hashtags-only post (Dec 16, 22:06) isn't a reel from this repo.

## Findings

1. **Exam payoff beats concept explainer.**
   - Both winners promise something for the BAC itself:
     - Reel 10: «تمرين الدوال = نفس الأسئلة كل عام».
     - Reel 05: «تلقى نقطة الدوران فثواني، بلا ما ترسم».
   - Concept reels (exp, ln, arithmetic, geometric, differential equations) all stopped at about 2,000 views or less.
   - The winners were saved and shared 2 to 10 times more often than the concept reels.
   - Reel 02 had the same exam angle and winner-level rates, but was barely distributed (Dec 8, third post that day, new account). It's being remade as reel 16.
2. **The first 3 seconds decide.**
   - 47–64% of viewers skip within 3 s.
   - The winners show the BAC and the promise at frame 0:
     - Reel 10: the exam sheet «07 نقاط» with 😰.
     - Reel 05: the pivot point locks in by 3.6 s.
   - The «تخيّل معايا…» openers (03 bacteria/money, 07 classroom, 09) and «شوف هذي…» delay the BAC relevance.
   - Reel 01's curiosity hook (folding paper to the Moon) had the lowest skip rate but almost no saves: curiosity stops the scroll, and exam value earns the save.
3. **Average watch time is 11–15 s, whatever the length (30 s → 12.7 s, 104 s → 11.8 s).**
   - The core idea has to land by about 12 s.
   - End cards (the quiz, the footer, a spoken CTA) are seen by only a small share of viewers.
   - Length didn't decide reach: both winners are 79–96 s long.
   - The exception: sin/cos (a ladder story) held 22.9 s. A real-life story keeps people watching when it is clear from the start what it is for.
4. **The CTA works in the pinned comment, not at the end of the video.**
   - On reel 10, the pinned comment «اكتب "رابط" … يوصلك التطبيق دالة مجانا» got 44 link requests out of 47 top-level comments.
   - On reel 14, «كومنتي دالة» was spoken at 85 s and got zero.
   - The generic «واش مراكش فاهم فالرياضيات فالباك 🤔» got almost no replies.
5. **Captions and hashtags made no visible difference to reach.**
   - Winners and flops used the same 2–3 hashtags.
   - Typos in posted captions («الدوارن», «المتالية», «لوغارتمية») can hurt Instagram search.
6. **Posting time: the data can't say yet.**
   - Winners went out at 16:41 and 19:38, but evening flops exist too (02 at 19:46, 08 at 20:30).
   - Clear lessons:
     - Three posts on one day (Dec 8) all got under 350 views.
     - Winners kept growing for 3–5 days, so judge at 48 h, not after 2 h.
7. **What the comments say:**
   - 05: «خلطتني m تقوليها a… لازم ترسم», «لماذا؟؟». Overclaiming hooks («بلا ما ترسم») and loose notation confuse viewers.
   - 12: «مافهمتش سوؤالك». The quiz wording was unclear.
   - 13: a request for «المناقشة البيانية ورسم منحنى», which reel 15 answers.
   - About 90 link replies were typed by hand. Automate this with comment → DM.

## Update, Dec 17 (two days and four posts later)

1. **Exam payoff is now 4 for 4.** Reels 10, 05, 15 and 16 are the top four by reach (11k–88k), and the only ones with saves ≥ 4.1% at real reach. Every concept reel is still under 4,500 views.
2. **The remake test (02 → 16) passes on its first day.**
   - Reach went from 258 to 11,249 in about 14 h, with saves at 4.2% and shares at 3.6%: both above the 3.5% target.
   - It isn't a clean A/B test: the account had about 2,000 followers and momentum on Dec 16, against almost none on Dec 8. The 48 h read is on Dec 18 around 19:00.
3. **Morning works too.** Reel 15 went out at 10:29 and reached 17,670. The time slot still doesn't decide much; the angle does.
4. **Three posts on Dec 16.** Reel 16 did well. The two others (reel 17, the sign of 1 − ln x, and the hashtags-only post) reached about 1,300 each, with the highest skip rates the account has had (72% and 74%) and the lowest average watch (7.6 s and 9.5 s). Keep the limit at 2 posts a day, at least 6 h apart.
5. **The exam-sheet hook trades skips for saves.** Reels 10 (64%), 15 (59%) and 16 (68%) lose many scrollers in the first 3 s, but the viewers who stay save at 4.2–4.6%. Reel 16's first frame is the same design as reel 10's. Its higher skip rate is shared by both other Dec 16 posts, so it looks like a day-level effect, not the hook.
6. **The comment keyword, so far:**
   - Reel 10 («رابط» in the pinned comment): 53 link requests on 88k reach, about 6 per 10k reach. They're still coming in: 10 since Dec 15. Five people wrote «دالة» unprompted.
   - Reel 15 (pinned «كومنتي "دالة"…»): 6 requests on 17.7k reach, about 3.4 per 10k.
   - Reel 16 (pinned «اكتب دالة…»): none in its first 14 h on 11.2k reach.
   - The captions posted for 15 and 16 were hashtags only, without the prepared caption and its CTA.
   - Too early to blame the keyword. If reel 16 is still under 2 requests per 10k reach at 48 h, go back to «رابط».
7. **Comments:**
   - Reel 16: two «مافهمت والو / مفهمت حتا حاجة». The pace is fast for some viewers. One correct answer to the quiz («اساسها هو 3»).
   - Reel 15: two correct answers («لاتوجد حلول»), and a 1AS student asking for 1AS content and a YouTube channel.
   - Reel 10: a viewer in Algiers couldn't download the app on a home router but could on mobile data, even after the app was opened to all countries. Worth checking, since every failed download is a lost install.
   - Some DMs can't be delivered («لم نستطع ارساله فالخاص»), so keep the link in the bio and the story highlight.

## Update, Dec 29 (31 reels, 7–28 Dec): what gets sent to a classmate

Goal of the next reels: **things a student sends to classmates**. So shares / reach is the number to beat, ahead of saves.

- Report with charts (private to the account owner): https://claude.ai/artifact/8bktsZuRtYPRVNq3gfr1gN
- Raw data: `docs/data/instagram-reels-2026-12-29.csv` (one row per reel), `instagram-daily-2026-12-29.csv`, `tiktok-retention-2026-12-29.csv`. The Windsor trial reads only the last 30 days, so posts from Dec 7 drop out from about Jan 6: use these files for them.
- Totals: 407,635 views, 12,052 shares, 3,491 followers. The reel types and hook labels in the CSV were given by hand.

### Findings

1. **Two reels made 64% of all shares:** 05 (pivot point, 5.87 per 100 people reached) and 10 (functions exercise, 4.72). Only 16 (sequences exercise, 4.28) also passes 4. Everything else is under 3.
2. **By type (pooled shares / reach):** exam method 4.6%, lesson videos 2.1%, concept reels 1.6%. Medians: 3.0 / 1.9 / 1.6. Students send a trick or news about the exam. They save lessons.
3. **Shares and saves go with reach; watch time and skips barely do.** Rank correlation with reach (26 reels at 1,000+): share rate 0.74, save rate 0.79, watch time 0.20, skip rate 0.16. It is a link, not proof of cause: a reel that spreads also reaches colder viewers.
4. **Views fell from 47,321 (Dec 13) to 5–8k a day after Dec 24.** Two things changed at once, so the data can't separate them: the winter holiday (from the evening of Dec 17) and the switch to lesson videos (from Dec 18). The content matters at least in part: since Dec 17, reels 05 and 10 added about 2,030 shares on 23,339 new reach (an estimate, from the rounded Dec 17 rates), and all 11 lesson videos together got 2,003 shares on 95,225 reach.
5. **On Instagram, the first lesson of a chapter spreads and the next parts don't:** `mt_func_l1` 29,105 and `mt_seq_l1` 22,874, against a median of about 3,300 for the later ones.
6. **Picture hooks beat the exam sheet for skips:** 55% against 64%. The mousetrap (`mt_seq_l1`) has the lowest skip rate of all, 46.8%.
7. **The same package wears out.** Reel 20 repeated the sheet, the 😰 and the «same questions» promise after 10 and 16, with six questions at once: 73% skipped, 464 people reached.
8. **The ask comes too late, or never.** On TikTok (the only per-second data), the middle video keeps 39% of viewers at 3 s, 19% at 12 s and 4% at 60 s. Only reel 13 ever asked viewers to send it, at 64 s. It has the best share rate of the concept reels.
9. **The keyword test is settled: «رابط».** 9.4 requests per 10,000 people reached, against 3.7 for «دالة». Reel 18, which says «رابط» in the voice, got about 22; reel 10, with only the pinned comment, about 7.
10. **Five big reels have no comment from us about the app** (05, `mt_func_l1`, `mt_func_l3`, `mt_func_l5`, `mt_seq_l1`): 124,252 people reached.

### Rules for a reel made to be sent

1. Write the message first: what does the student type when sending it? («شوف هاذي», «قلتلك!», «حلّها إذا تقدر»). If there is no such message, it's a lesson: keep it for the app and YouTube.
2. One thing in 20–40 s: one trick, one number or one trap.
3. Deliver by second 8, ask by second 10. The pill says «ابعثها لصاحبك اللي…» and names the person.
4. One request per reel. In these reels it's the send, and «رابط» stays in the pinned comment. Exam-method reels keep the spoken «رابط».
5. End on the first frame so it loops, with the app footer held for a moment.
6. On Instagram, post only the first lesson of each chapter, plus any lesson hook that works alone as a 25 s trap.

### Plan: eight reels, 18:30 Algeria time, one every two days

School reopens on Sunday 3 January (dates from search results; the calendar pages could not be opened). Reels 1–4 copy something the data already rewards. Reels 5–8 are experiments.

| Date | Reel | What it tests | Shares / reach at 48 h |
|---|---|---|---|
| Sat 2 Jan | 4. «6 out of 10 got this wrong»: lim sin x / x at 0 (61% of 83 first tries wrong in the app since Dec 21) | Asking before the answer | |
| Mon 4 Jan | 1. Every curve (Cₘ) through one point: x² + m(x − 1), point (1 ; 1). Sequel to 05 | Does the 05 trick repeat? | |
| Wed 6 Jan | 2. The BAC league table: 17 science papers, chapters as clubs | News, without the exam sheet | |
| Fri 8 Jan | 5. Two people in a class of 40 share a birthday: 89.1% | Class groups against one friend | |
| Sun 10 Jan | 3. The calculator exposes the limit: √(x² + x) − x → ½ (0.4999 at x = 1000) | «In seconds», with a tool they own | |
| Tue 12 Jan | 6. 0.999… = 1 | An argument to settle | |
| Thu 14 Jan | 7. A safe that needs two people: code 87 | Can't be finished alone | |
| Sat 16 Jan | 8. The class group chat the night before the test: sign of 1 − ln x | Pure humour | |

**Before rendering reel 2:** the counts come from the app's skill tags (functions 17, sequences 17, probability 15, induction 13, integral 13, tangent 11, complex numbers 10). Check the 17 papers by hand. The second 2018 paper isn't in the app.

**Scorecard at 48 h, once a reel has reached 1,500 people:**
- 4 or more shares per 100: make a second one the next week.
- 2.5 to 4: keep the idea, change the first 3 s.
- Under 2.5: drop it. That's lesson level.

## Rules for the next reels

1. **Angle:** exam payoff first. Two series:
   - **«تمرين … مفكوك»** (one exercise type, one example, the questions as a checklist): sequences (reel 16), complex numbers, probability, the exp/ln exercise, space geometry.
   - **«… فثواني»** (one shortcut): center of symmetry, the tangent equation, the sign of a quadratic, the inflection point.
2. **Hook:** the BAC and the topic on screen and in the voice by 3 s. Frame 0 is mid-action. No «تخيّل معايا…» or «اليوم نشوفو…» before the BAC is visible.
3. **The 12-second rule:** the promise or the core trick is delivered by about 12 s. Everything after that is for the people who stay, and those are the ones who save.
4. **CTA:**
   - The pinned comment and the caption say «اكتب «رابط» ونبعثلك التطبيق مجاناً». Reel 16 tests «دالة» as the keyword: keep one keyword per reel, the same in the voice, the pill and the end card.
   - A small on-screen pill shows at about 12–16 s, and the voice says it once at the end.
   - Set up comment → DM automation.
5. **Quiz:** options use letters (أ / ب / ج), never numbers that can be confused with values. Reveal the answer after 24 h in a pinned comment.
6. **Caption:** a hook sentence with correctly spelled search words, the keyword CTA, and 3–5 hashtags.
7. **Posting:**
   - 1–2 reels a day, at least 6 h apart.
   - Keep one slot between 17:00 and 20:00 Algeria time as a test.
   - Reply to every comment in the first 1–2 hours.
   - Share to your story with a link sticker.
8. **Score at 48 h:** saves / reach and shares / reach. The winners were both above about 3.5%. The non-viral median reach is about 1,400.

## Tests in progress

| Reel | Hypothesis | Result at 48 h |
|---|---|---|
| 16 (remake of 02) | Same content as 02, with the exam-scenario hook, one connected sequence and the pinned «دالة» keyword CTA. Expected: reach well above 02's 175, saves and shares ≥ 3.5% | **First read at about 14 h:** reach 11,249 (02: 258), saves 4.2%, shares 3.6% ✔. Avg watch 9.1 s and skip 68% miss their targets (≥ 14 s, ≤ 55%). «دالة» requests: 0 ✘. Final read at 48 h (Dec 18). |
| 16, read on Dec 29 | Same | Reach 21,511, shares 4.28% ✔, saves 4.21% ✔, avg watch 9.3 s ✘, skip 67% ✘. The hook and the angle rescued the content of 02 (468 reached). «دالة» lost to «رابط». |
