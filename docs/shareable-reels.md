# Shareable reels: the playbook and the queue

**The goal (owner, Dec 29, 2026):** make things a student sends to classmates. The number to beat is **shares / reach**, ahead of saves and views.

**How to use it:** the owner sends «make the next shareable reel». The skill `.claude/skills/next-shareable-reel` takes the first `todo` row of the queue below and follows the recipe. Keep this file up to date: it is the only place where the queue lives.

Evidence: `docs/instagram-insights-2026-12.md` ("Update, Dec 29") and the raw data in `docs/data/`.

## Why these rules (31 reels, 7–28 Dec)

- **Students send a trick or news about the exam. They save lessons.** Shares per 100 people reached: exam method 4.6, lesson videos 2.1, concept reels 1.6.
- **Three reels passed 4:** 05 «find the point in seconds» (5.87), 10 «same questions every year» (4.72), 16 (4.28). Each promise fits in one sentence.
- **The ask has to come early.** On TikTok 39% of viewers are left at 3 s, 19% at 12 s, 4% at 60 s. Only reel 13 ever asked viewers to send it, at 64 s.
- **Picture hooks lose fewer viewers** in the first 3 s (55% skip) than the exam sheet (64%).
- **Packaging wears out.** Reel 20 reused the sheet, the 😰 and the promise of 10 and 16: 73% skipped, 464 people reached.

## The recipe

These rules win over the general ones in `CLAUDE.md` and in the script skill when they differ. Everything else there still applies (look, footer, `f فتحة`, a new hook every time, math check).

1. **Write the message first.** What does the student type when sending it? «شوف هاذي», «قلتلك!», «حلّها إذا تقدر». Put it at the top of `script.md`. No message means it's a lesson: don't make it as a shareable reel.
2. **One thing in 20–40 s:** one trick, one number or one trap. That is 35–75 spoken words, math read out in words.
3. **By 3 s:** the BAC (or the class) and the topic are on screen and in the voice. Frame 0 is mid-action, a picture and not an exam sheet.
4. **By 8 s:** the trick, the number or the trap is delivered.
5. **By 10 s: the ask,** in the voice and as the on-screen pill: «ابعثها لصاحبك اللي…». Name the person («اللي يقول راني فاهم», «اللي ديما ينسى الناقص») or the place («كروب القسم»). Never just "share".
6. **One request per reel: the send.** No app keyword in the voice, the pill or the caption. «رابط» goes in the pinned comment only. The app footer still closes the reel, held for about 1–1.5 s.
7. **End on the first frame,** so the reel loops.
8. **Never claim more than the data says.** «6 من 10» needs the count behind it, and "it comes every year" needs a count of papers. (Reel 18 says the tangent is in nearly every functions exercise; it is asked in 29 papers out of 37. The app's skill tags say 20: they miss questions, so count in the text of the questions, not with the tags.)
9. **People on screen are 17 or older,** never kids (the owner's rule, `CLAUDE.md`, "Look"). Start from `head()` and `player()` in reel 24.

### The timing to write to

| Time | What happens |
|---|---|
| 0–3 s | Picture hook, mid-action, with the BAC or the class and the topic |
| 3–8 s | The trick, the number or the trap |
| 8–10 s | «ابعثها لـ…», voice and pill |
| 10–30 s | The proof on one example, or the answer and why the trap works |
| last 2–3 s | The app footer, then back to frame 0 |

### The post, for a shareable reel

- **Caption, short:** one sentence with correctly spelled search words, the ask («ابعثها لـ…») if it fits, then 3–5 hashtags. The owner posts one line and three hashtags (reels 23 and 24): never a paragraph.
- **Pinned comment:** «اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲», plus one line about the reel's question if it has one. Every reel gets this comment.
- **Slot:** 18:30 Algeria time, one shareable reel every two days, at least 6 h from any other post. The hour is fixed so that it doesn't blur the test.
- **Lesson videos:** on Instagram post only the first lesson of a chapter, or a lesson hook cut to a 25 s trap. The others stay in the app and on YouTube.

## The queue

Take the first `todo` row. **Status:** `todo` → `waiting for voice` → `rendered` → `posted` → `scored` (or `dropped`). The reel number NN is given when the reel starts: the next free one in `reels/`.

| Order | Idea | Reel | Not before | Status | Reach at 48 h | Shares / reach | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | `sinx-trap`: 6 out of 10 got this wrong | 22 | Sat 2 Jan | posted Tue 29 Dec, 22:40 | | | |
| 2 | `curve-nail`: every curve through one nail | 23 | Mon 4 Jan | posted Wed 30 Dec, 17:32 | | | |
| 3 | `bac-league`: the BAC league table | 24 | Sat 2 Jan | posted Thu 31 Dec, 14:35 | | | |
| 4 | `birthday`: two people in your class share a birthday | | Fri 8 Jan | todo | | | |
| 5 | `calc-limit`: the calculator exposes the limit | | Sun 10 Jan | todo | | | |
| 6 | `point-999`: 0,999… = 1 | | Tue 12 Jan | todo | | | |
| 7 | `two-safe`: a safe that needs two people | | Thu 14 Jan | todo | | | |
| 8 | `class-chat`: the class group the night before the test | | Sat 16 Jan | todo | | | |

School reopens on Sunday 3 January (from search results: the calendar pages could not be opened). `sinx-trap`, `curve-nail`, `bac-league` and `calc-limit` copy something the data already rewards. `birthday`, `point-999`, `two-safe` and `class-chat` are experiments with no data behind them yet.

### Scorecard: 48 h after posting, once the reel has reached 1,500 people

- **4 or more shares per 100 reached:** a hit. Add a sequel to the queue, with one different reel between them.
- **2.5 to 4:** keep the idea, remake the first 3 s once.
- **Under 2.5:** drop it, and move ideas of the same kind down the queue. That is the lesson level.
- **Under 1,500 reached:** the rate is noise. Read it again at 4–5 days, and don't judge the idea on it.
- **Shares above saves** means it is really being sent. At 1,000+ reach only 05, 10, 16 and three small concept reels (04, 12, 13) have done that.

## The ideas

### `sinx-trap`: 6 out of 10 got this wrong
- **The student writes:** "Solve it, no cheating."
- **Line:** «ابعثها لصاحبك اللي يقول راني فاهم… قبل ما تشوف الجواب»
- **Hook:** ten little students, six fall through trapdoors.
- **Payoff:** lim sin x / x when x → 0. Options أ) 0, ب) 1, ج) +∞, د) غير موجودة, the same four as in the app. The answer is **1**.
- **The trap:** sin 0 = 0, so people answer 0. But the denominator goes to 0 too: it is 0/0, and near 0, sin x ≈ x.
- **Data (counted again Dec 29):** in the app, on the first try since Dec 21, **52 of 84 students of علوم** were wrong (62%): 30 chose 0, 11 +∞, 11 "doesn't exist". Say «علوم»: in شعبة رياضيات it is 13 of 36 (36%, multiple-choice answers only, because that copy took typed answers until Dec 24). Don't say it comes in the BAC: no limit with sin is in any of the app's 37 papers.
- **Tests:** does asking before the answer raise sends?
- **If it hits, a series:** x² − 4 is even worse (106 of 169 wrong, 63%; 45 chose (x − 4)(x + 4)).

### `curve-nail`: every curve through one nail (sequel to 05)
- **The student writes:** "The pivot point trick works on curves too."
- **Line:** «قاع المنحنيات (Cₘ) يفوتو من نقطة وحدة. تلقاها فسطر!»
- **Hook:** the curves are roads of a city at night, and cars rush through one crossroads. (The first cut had wires around a nail; the owner asked for another hook.)
- **Payoff:** fₘ(x) = x² + mx − m = x² + m(x − 1). Put x = 1 and m disappears: the point is **(1 ; 1)**. It is the only one, since m(x − 1) stays the same for every m only at x = 1.
- **Don't say it comes in the BAC (checked Dec 30):** none of the app's 37 papers asks for the fixed point of a family (Cₘ). The nearest is the line y = mx − 1 in رياضيات 2022. It is a practice-exercise question.
- **Comments on 05 to avoid:** «خلطتني m تقوليها a». The letter on screen must be the one the voice says: the recording of reel 23 says «a», so the parameter is a on screen and in the post. Don't promise «بلا ما ترسم».
- **Tests:** does the 05 trick repeat?

### `bac-league`: the BAC league table
- **The student writes:** "Start with these two."
- **Line:** «حسبنا 17 موضوع رياضيات تاع باك علوم. شكون الأول فالترتيب؟»
- **Hook:** a football pitch at night with 17 stripes, one per paper. Five players with «؟» on their shirts run up it, one stripe for each paper that has their chapter.
- **Payoff:** the table, held long enough to screenshot, then the points: the functions exercise (always 7) and the sequences exercise (4 or 5) are **at least 11 out of 20 in every paper**.
- **Data (read question by question, Dec 31), 17 علوم papers, 2018–2026:** functions 17, sequences 17, probability 15 (none in 2022), integral 13 (none in 2020 and 2021), complex numbers 10 (none from 2020 to 2022). Question types, not in the video: tangent 13 (the tags say 11), induction 13. The second 2018 paper isn't in the app, so the voice says «17 موضوع», not «كل المواضيع». No prediction for 2027.
- **Space geometry is in none of the 17.** Kept out of the video: it is still in the programme. The reply is in the script.
- **Tests:** is it the news that worked in 10, or the exam sheet?
- **If it hits:** the same table for رياضيات. Its 7 papers in the app all have functions and arithmetic; count the rest by hand.

### `birthday`: two people in your class share a birthday
- **The student writes:** nothing, they send it to the class group to check.
- **Line:** «قسم فيه 40 تلميذ: 89% كاين زوج زادو فنفس النهار. ابعثها لكروب القسم وشوفو!»
- **Hook:** a classroom seen from above, two desks light up with 🎂.
- **Payoff:** the BAC reflex for «على الأقل»: compute the opposite. 1 − (365 × 364 × … × 326)/365⁴⁰ ≈ **0.891**.
- **Say it right:** it is a probability (birthdays spread evenly, no 29 February), not a promise that every class has a pair.
- **Tests:** do class groups send more than friends?

### `calc-limit`: the calculator exposes the limit
- **The student writes:** "Do this before you hand in the paper."
- **Line:** «النهاية اللي حسبتها صحيحة ولا غالطة؟ الكالكولاتريس تفضحها ف5 ثواني»
- **Hook:** a calculator as a lie detector, the needle jumps to red on «0».
- **Payoff:** √(x² + x) − x when x → +∞. Many say 0. Type x = 1000 and you get 0.4999, so it goes to **½**. The proof is the conjugate: 1/(√(1 + 1/x) + 1) → ½.
- **Say it right:** the calculator checks the answer, it doesn't prove it. Use 1000 and not a huge number: from about 10¹² a calculator can round and show 0.
- **Tests:** «فثواني» again, with a tool they already own.

### `point-999`: 0,999… = 1, settle the argument
- **The student writes:** "I told you so."
- **Line:** «0,999… تساوي 1؟ تعاركو عليها فالقسم»
- **Hook:** a tug of war between 0,999… and 1.
- **Payoff:** 0,9 + 0,09 + 0,009 + … is a geometric sum with q = 1/10, so Sₙ = 1 − (1/10)ⁿ with n terms, which goes to **1**. It is the sequences sum question.
- **Tests:** do arguments get sent?

### `two-safe`: a safe that needs two people
- **The student writes:** "I have my half, do yours."
- **Line:** «أنت تحل أ، صاحبك يحل ب، والكود يفتح الخزنة»
- **Hook:** a safe with two dials, one already turning.
- **Payoff:** أ) f(x) = x³ − 4x, f′(2) = **8**. ب) arithmetic, u₀ = 1, r = 3, u₂ = **7**. The code is **87**, answered in the comments, and the safe opens only in the 24 h answer.
- **Tests:** something you can't finish alone. No viewer has tagged a friend in our comments so far.

### `class-chat`: the class group the night before the test
- **The student writes:** "This is you."
- **Line:** «كروب القسم ليلة الفرض: شكون فيهم أنت؟»
- **Hook:** a chat filling up: "what's in the test?", "I studied nothing", 40 voice notes.
- **Payoff:** one message solves it: 1 − ln x is positive on ]0 ; e[ and negative after e.
- **Tests:** pure humour, about 20 s, cheap to make.

## When the queue is empty

Add at least three new ideas, each with the same fields as above, then make the first one. Where to look, best first:
1. A sequel to anything that scored 4 or more.
2. The questions most students get wrong in the app (Supabase, first attempts, from Dec 21, at least 30 answers).
3. Another shortcut «فثواني» on a chapter already studied by that date. Check the app's calendar: the owner turned down a complex numbers reel in December because it came too early.
4. Comments and DM questions that come back.

Drop any idea whose message you can't write in one line, and any that repeats an earlier hook.
