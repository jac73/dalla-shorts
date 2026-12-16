# Instagram insights: what worked, what didn't (Dec 7–15, 2026)

Source: @dalla.rf.gd, pulled through the Windsor.ai connector on Dec 15, 2026.
- The account is connected with Instagram Login, so likes and comment counts aren't available. Saves, shares, reach, watch time and skip rate are.
- The Windsor trial reads only the last 30 days.

**Caveat:** this is 14 reels over one week, with two outliers. Treat every rule below as a strong hypothesis to keep testing, not as proof.

## The account

- **1,463 followers**, about 1,000 of them gained in one week. Daily views went from about 3,000 (Dec 7) to 47,000 (Dec 13).
- **98% of views come from non-followers.** Distribution depends on how strangers react: saves, shares and watch time.
- **Audience:**
  - Countries: 96% Algeria, then Morocco and Syria.
  - Ages (followers who report one): 44% are 18–24, 25% are 13–17, about 19% are 25–34 and about 12% are 35+ (probably parents or teachers).
  - Women are slightly more numerous than men.

## Per reel

| Reel | Length | Posted (Algeria time) | Views | Reach | Saves / reach | Shares / reach | Avg watch | Skipped in 0–3 s |
|---|---|---|---|---|---|---|---|---|
| **10 تمرين الدوال** | 79 s | Sat 12, 16:41 | **98,618** | 79,899 | **4.5%** | **3.9%** | 11.0 s | 64% |
| **05 نقطة الدوران** | 96 s | Wed 9, 19:38 | **36,053** | 30,547 | **3.9%** | **5.3%** | 15.1 s | 51% |
| 13 sin/cos | 71 s | Sat 12, 23:39 | 4,055 | 3,247 | 2.1% | 3.1% | **22.9 s** | 64% |
| 06 \|f(x)\| | 82 s | Thu 10, 09:44 | 3,265 | 2,276 | 2.2% | 1.2% | 15.1 s | 58% |
| 14 الاشتقاق والتكامل | 93 s | Mon 14, 12:44 | 2,867 | 2,279 | 3.1% | 1.7% | 11.9 s | 55% |
| 09 المعادلات التفاضلية | 104 s | Sat 12, 09:00 | 2,265 | 1,857 | 1.1% | 0.7% | 11.8 s | 59% |
| 04 f(−x) | 69 s | Wed 9, 10:19 | 1,823 | 1,446 | 1.5% | 2.0% | 14.0 s | 51% |
| 07 Telegram | 39 s | Thu 10, 12:09 | 1,793 | 1,333 | 1.3% | 0.6% | 9.5 s | 54% |
| 12 المتتالية الحسابية | 94 s | Mon 7, 19:02 | 1,762 | 1,408 | 1.4% | 1.7% | 15.4 s | 56% |
| 01 الدالة الأسية | 30 s | Mon 7, 13:04 | 1,752 | 1,381 | 0.4% | 0.2% | 12.7 s | **47%** |
| 08 app promo | 40 s | Fri 11, 20:30 | 548 | 298 | 3.0% | 3.7% | 13.2 s | 55% |
| 11 الدالة اللوغاريتمية | 75 s | Tue 8, 14:36 | 342 | 258 | 1.6% | 2.7% | 11.2 s | 63% |
| 02 المتتاليات (3 أسئلة) | 104 s | Tue 8, 19:46 | 282 | 175 | **3.4%** | **3.4%** | 13.5 s | 60% |
| 03 المتتالية الهندسية | 98 s | Tue 8, 11:15 | 157 | 102 | 1.0% | 0% | 8.6 s | 63% |
| 15 المناقشة البيانية | 117 s | Tue 15, 10:29 | (too new) | | | | | |

How each post was matched to its reel:
- Most posts were matched by caption.
- 07 was confirmed by the Telegram link in its comments.
- 03 was matched by elimination (posted Dec 8, caption «#رياضيات #باك»).
- 15 is on branch `claude/elegant-knuth-33wrv6`.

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
| 16 (remake of 02) | Same content as 02, with the exam-scenario hook, one connected sequence and the pinned «دالة» keyword CTA. Expected: reach well above 02's 175, saves and shares ≥ 3.5% | *pending* |
