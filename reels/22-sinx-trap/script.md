# Reel 22: 6 من 10 طاحو فهاذ النهاية (about 33 s)

**The message the student sends:** «حلّها إذا تقدر، بلا غش 👀»

**Status:** script ready, **waiting for the owner's voice recording**. The times below are estimates (about 2 words per second); they will be replaced by the real ones from `tools/align.py`.

**Series:** shareable reels (`docs/shareable-reels.md`), idea `sinx-trap`. Keep it to one thing: the trap. No squeeze theorem, no proof, no second limit in the video.

**The one request: the send.** No app keyword in the voice, the pill or the caption. «رابط» is in the pinned comment only.

## Idea brief

- **Topic:** lim₍ₓ→₀₎ sin x / x.
- **Hook (0–4.5 s), a new one:** «طاحو» taken literally. Ten little students stand on a stage of ten trapdoors, under a hanging sign «باك علوم · النهايات» and a big screen that already shows the limit. Frame 0 is mid-action: the first trapdoor is already open and a student is in mid-air. Five more fall, one by one, and a counter climbs to **6/10**. Four are left standing.
  - Not used before: `mt_seq_l1` has a mousetrap and reel 16 has dominoes. No mousetrap here, and the voice never says «فخ».
- **The trap (by 8 s):** the limit is on screen from frame 0 and its four answers by 6 s. The tempting one is 0.
- **The ask (starts at about 8 s):** «ابعثها لصاحبك اللي يقول راني فاهم».
- **Payoff:** sin 0 = 0, but the denominator goes to 0 too. 0/0 is not 0. Near 0, sin x ≈ x, so the quotient goes to **1**.
- **One world:** the stage. The big screen above it shows the limit, then the replay, then the zoom on the two curves.

## The claim, and what it covers

Counted again on 29 Dec 2026 in Supabase (`question_attempts`, first attempt of each student, since 21 Dec), question `q_es_func_l2_4` «قيمة النهاية الشهيرة lim₍ₓ→₀₎ sin x / x هي»:

| Answer | Students | Out of 10 |
|---|---|---|
| 1 (correct) | 32 | 3.8 → **4** |
| 0 | 30 | 3.6 → **4** |
| +∞ | 11 | 1.3 → **1** |
| غير موجودة | 11 | 1.3 → **1** |
| **Wrong in total** | **52 of 84 (62%)** | **6** |

- **It is about علوم only,** so the voice says «تاع باك علوم». All 84 are registered in علوم تجريبية.
- **The شعبة رياضيات copy (`q_mt_func_l2_1`) isn't counted.** It took typed answers until 24 Dec (someone typed «ع», another «.»). Its multiple-choice answers since 21 Dec: 13 wrong of 36 (36%). Never say «6 من 10» about all students.
- **«أغلب اللي طاحو قالو صفر»:** 30 of the 52 wrong answers (58%) ✔.
- **Never say it comes in the BAC.** No limit with sin appears in any of the 37 papers in the app (17 in علوم). «باك علوم» in the voice means the students, not the exam.
- **On screen, small, under the counter:** «تطبيق دالة · 84 تلميذ علوم · أول محاولة».
- **Four options, not three** (the playbook had three): the students had four, so the reel asks the same question, and the ten students on stage split like the real ones.

## Timed plan (estimated)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 4.5 | Frame 0: a trapdoor is open and a student is in mid-air, under the sign «باك علوم · النهايات» and the big screen with **lim₍ₓ→₀₎ sin x / x**. Six fall in a row (thuds), the counter goes 1/10 → **6/10** in red, with the small source line. The four left look down | ستة من عشرة تاع باك علوم طاحو فهاذ النهاية! |
| 4.5 – 8.0 | The big screen grows: **lim₍ₓ→₀₎ sin x / x = ؟** Four answer cards pop: أ) 0 · ب) 1 · ج) +∞ · د) غير موجودة | sin x على x، عند الصفر. شحال؟ |
| 8.0 – 13.0 | **Pill «📤 ابعثها لصاحبك اللي يقول راني فاهم 😎».** The friend walks in: an 11th student with sunglasses and a bubble «راني فاهم 😎» | ابعثها لصاحبك اللي يقول «راني فاهم»، قبل ما تشوف الجواب! |
| 13.0 – 14.0 | A countdown ring 3 · 2 · 1 (ticks), the question stays | *(silence)* |
| 14.0 – 19.0 | Replay: the ten are back, each on the card they chose. Card 0 holds four, +∞ one, غير موجودة one; the last four have a «؟» over their card. The numerator turns yellow: **sin 0 = 0** | أغلب اللي طاحو قالو: صفر. خاطر sin صفر يساوي صفر. |
| 19.0 – 23.5 | The denominator turns red: **x → 0**. The two zeros slam into **0/0**, stamped **≠ 0**. The trapdoors under the wrong answers open again, one thud | بصح المقام تاني راح للصفر. صفر على صفر، ماشي صفر! |
| 23.5 – 27.5 | The big screen zooms into the origin: y = sin x (cyan) and y = x (yellow) merge. A counter reads the quotient: x = 1 → 0,84 · x = 0,1 → 0,998 · x = 0,01 → 0,99998 | وقريب من الصفر، sin x تقريباً كيما x. |
| 27.5 – 29.5 | Card ب flips to green: **lim = 1 ✓**. The four who stayed jump | إذن النهاية تساوي واحد. |
| 29.5 – 32.0 | The friend 😎 steps onto a trapdoor. It creaks; his glasses slip | وصاحبك؟ يبقى واقف، ولا يطيح؟ |
| 32.0 – 33.5 | *(end of voice)* The app footer (`templates/quiz-footer.html`) for 1.5 s while the ten take their places again. The last frame opens the first trapdoor: frame 0, so it loops | |

Colour code: cyan = sin x, yellow = x, red = a wrong answer, green = 1. Captions word by word: `[k]` on «ستة من عشرة» and «واحد», `[c]` on «ماشي صفر».

## Voiceover to record

63 words, about 32 s. Leave one second of silence where it is marked.

ستة من عشرة تاع باك علوم طاحو فهاذ النهاية!
sin x على x، عند الصفر. شحال؟
ابعثها لصاحبك اللي يقول «راني فاهم»، قبل ما تشوف الجواب!

*(ثانية سكات)*

أغلب اللي طاحو قالو: صفر. خاطر sin صفر يساوي صفر.
بصح المقام تاني راح للصفر. صفر على صفر، ماشي صفر!
وقريب من الصفر، sin x تقريباً كيما x.
إذن النهاية تساوي واحد.
وصاحبك؟ يبقى واقف، ولا يطيح؟

## Post package

### When to post
**Saturday 2 January 2027, 18:30 Algeria time,** the evening before school reopens. At least 6 h from any other post.

### Caption
6 من 10 تلاميذ علوم غلطو فهاذ النهاية 😬 نهاية sin x على x عند الصفر… شحال؟ ابعثها لصاحبك اللي يقول «راني فاهم»، قبل ما يشوف الجواب 👀

#النهايات #الدوال_العددية #الباك #bac2027 #دالة

### Cover
`cover.png`: the stage at the moment the 6th student falls, with the title «6 من 10 طاحو هنا / sin x على x».

### Pinned comment
اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲 وجرّب هاذي: نهاية sin 4x على x عند الصفر؟ أ) 1 · ب) 4 · ج) 0 🔥

### Reply templates (reply to everything in the first 1–2 hours)
- **«رابط», if the DM didn't go out:** «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲».
- **Someone answers 0:** «راك مع الأغلبية 😅 كمّل الفيديو وشوف وين راح المقام 👀».
- **Someone answers 1:** «بقيت واقف 👏 ابعثها لصاحبك وشوف واش يقول».
- **«بقاعدة لوبيتال»:** «النتيجة صحيحة ✅ بصح فالباك استعمل النهاية الشهيرة ولا العدد المشتق».
- **«منين جبت 6 من 10؟»:** «من تطبيق دالة: 84 تلميذ علوم، أول محاولة، 52 غلطو».
- **An answer to the pinned question, before the reveal:** «👀 الجواب نحطوه غدوة 🔥».
- **Confusion:** «قولي وين حبست: 0/0 ولا sin x تقريباً x؟ 👇».

### The answer to the pinned question (after 24 h, pinned next to the CTA)
الجواب الصحيح ب) 4 ✅ sin 4x على x = 4 × (sin 4x على 4x)، واللي بين القوسين يروح لـ 1. ⚠️ اللي قال 1 نسى باللي لازم نفس الحاجة لفوق ولتحت 😉

### Story (within 30 minutes)
Share the reel with a **quiz sticker** «sin x على x عند الصفر؟» (0 / 1 / +∞ / غير موجودة) and the line «ابعثها لصاحبك اللي يقول راني فاهم». A Google Play link sticker goes on a second story, not on this one.

## 48-hour scorecard

Write «check the last reel» about 48 h after posting. Judge it once it has reached 1,500 people.

| Metric | Reel 05 | Reel 10 | Reel 16 | Target |
|---|---|---|---|---|
| Shares / reach | 5.87% | 4.72% | 4.28% | **≥ 4%** a hit · 2.5–4% remake the first 3 s · under 2.5% drop |
| Shares against saves | more shares | more shares | more shares | more shares than saves |

**What it tests:** does asking for the send before the answer raise sends?

**If it hits:** the sequel is x² − 4 (the playbook has 106 of 169 wrong; count again first).

## Math check

- **The limit:** lim₍ₓ→₀₎ sin x / x = 1 (x in radians); it is the derivative of sin at 0, cos 0 = 1 ✔.
- **The form:** sin 0 = 0 and the denominator goes to 0, so it is 0/0, an indeterminate form. «ماشي صفر» means "0/0 doesn't mean 0", not that such a limit can never be 0 (x²/x → 0) ✔. The caption on screen adds «0/0 = حالة عدم تعيين».
- **sin x ≈ x near 0:** the intuition for the result, not a proof. The voice says «تقريباً» ✔.
- **The counter (radians):** sin 1 / 1 = 0.8415 → 0,84 · sin 0,1 / 0,1 = 0.99833 → 0,998 · sin 0,01 / 0,01 = 0.999983 → 0,99998 ✔.
- **The pinned question:** sin 4x / x = 4 · sin 4x / (4x) → 4 × 1 = 4 → **ب** ✔.
- **The ten students:** 32, 30, 11 and 11 of 84 are 3.81, 3.57, 1.31 and 1.31 out of 10 → 4, 4, 1, 1, which adds up to 10, with 6 wrong ✔.

## Checks before showing the script (done)

- 63 spoken words (the limit is 75). At 2 words per second the ask starts at about 8 s, after 16 words.
- No «رابط» in the voice, the pill or the caption. One request.
- The hook isn't in any earlier `script.md`. No exam sheet, no 😰, no red stamp on a sheet.
- To do before rendering: the two greps from `CLAUDE.md` (old footer, header strip).
