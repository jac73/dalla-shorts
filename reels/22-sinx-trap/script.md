# Reel 22: 6 من 10 غلطو فهاذ النهاية (27 s)

**The message the student sends:** «واش، تجيبها صحيحة ولا لا؟ 👀»

**Status:** rendered. Video: `renders/22-sinx-trap_27s.mp4`. Cover: `cover.png`. Voice: `voice.flac` (25.6 s), the owner's recording played **1.2 times faster** at their request, same pitch (`ffmpeg -af atempo=1.2`). The untouched recording is `voice-raw.flac` (30.8 s). The times below are times in `voice.flac`: silencedetect (−32 dB / 0.1 s) for the edges, Whisper small for every phrase and medium for the lines the owner changed.

**Series:** shareable reels (`docs/shareable-reels.md`), idea `sinx-trap`. One thing: the trap. No squeeze theorem, no proof.

**The one request: the send.** No app keyword in the voice, the pill or the caption. «رابط» is in the pinned comment only.

## Idea brief

- **Topic:** lim₍ₓ→₀₎ sin x / x.
- **Hook (0–2.8 s), a new one:** a game-show stage with ten trapdoors and ten students in school coats. Whoever gets it wrong falls. Frame 0 is mid-action: the first trapdoor is open and a student is in mid-air. Five more fall and the counter climbs to **6 من 10 غلطو**. Not used before (`mt_seq_l1` has a mousetrap, reel 16 has dominoes).
- **The trap (by 5.6 s):** the limit is on screen from frame 0, its four answers by 5.1 s.
- **The ask (7.4 s):** «ابعثها لصاحبك اللي يقول راني فاهم», in the voice and on the pill, before the answer.
- **Payoff:** sin 0 = 0, but the denominator goes to 0 too: 0/0 doesn't mean 0. Near 0, sin x is almost x, so the quotient goes to **1**.
- **One world:** the stage and its big screen. The ten come back with the answer each one gave, and the wrong ones fall again.

## The claim, and what it covers

Counted on 29 Dec 2026 in Supabase (`question_attempts`, first attempt of each student, since 21 Dec), question `q_es_func_l2_4` «قيمة النهاية الشهيرة lim₍ₓ→₀₎ sin x / x هي»:

| Answer | Students | Out of 10 |
|---|---|---|
| 1 (correct) | 32 | 3.8 → **4** |
| 0 | 30 | 3.6 → **4** |
| +∞ | 11 | 1.3 → **1** |
| غير موجودة | 11 | 1.3 → **1** |
| **Wrong in total** | **52 of 84 (62%)** | **6** |

- **The voice says more than the data:** «لي فوتو باك شعبة علوم ديما يغلطو» (the owner's line). The data is 62%, not «ديما», and it is students preparing the BAC in the app, not people who sat it. So the screen carries the exact claim during that line: «6 من 10 غلطو», with «تطبيق دالة · 84 تلميذ علوم · أول محاولة» under it. The caption uses the number too.
- **It is about علوم only.** All 84 are registered in علوم تجريبية. The شعبة رياضيات copy (`q_mt_func_l2_1`) isn't counted: it took typed answers until 24 Dec; its multiple-choice answers since 21 Dec are 13 wrong of 36 (36%).
- **«أغلبهم قالو صفر»:** 30 of the 52 who were wrong (58%) ✔.
- **Never write that it came in the BAC.** No limit with sin appears in any of the 37 papers in the app (17 in علوم).
- **Four options, not three** (the playbook had three): the app's question has four, and the ten students on stage split like the real ones.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.00 – 2.78 | Frame 0: a trapdoor is open and a student is in mid-air, under the sign «باك علوم · النهايات» and the big screen with **lim₍ₓ→₀₎ sin x / x = ?**. Six fall (thuds), the counter goes 1 → **6 من 10 غلطو**, with its source line. The four left look at who falls | لي فوتو باك شعبة علوم ديما يغلطو في هاذ النهاية. |
| 3.60 – 6.36 | The limit grows; the four answers pop (4.45–5.05): أ) 0 · ب) 1 · ج) +∞ · د) غير موجودة. The limit pulses on «شحال؟» | sin x على x، عند الصفر. شحال؟ |
| 7.37 – 10.29 | The stage dims. The friend walks in with sunglasses and a bubble «راني فاهم 😎» (8.35). **Pill «📤 ابعثها لصاحبك اللي يقول «راني فاهم»»** (7.4–10.6). 🤫 on «قبل ما تشوف الجواب» | ابعثها لصاحبك اللي يقول «راني فاهم»، قبل ما تشوف الجواب! |
| 10.94 – 11.88 | The six are back. The panel under each student shows their answer: 0, 0, 0, 0, +∞, غير موجودة; the four others show «؟». The zeros and card أ glow yellow on «صفر» | أغلبهم قالو صفر. |
| 12.30 – 13.96 | sin x turns cyan (12.58), tag **sin 0 = 0** (13.39) | خاطر sin صفر، يساوي صفر. |
| 14.35 – 15.93 | The denominator turns red (14.62), tag **x → 0** (15.27); the six look worried | بصح المقام تاني راح للصفر. |
| 16.31 – 17.82 | **0/0 = 0** slams in; «= 0» is struck out on «ماشي» (17.34), tag «حالة عدم تعيين»; the wrong answers turn red and the six fall together (17.62) | صفر على صفر، ماشي صفر! |
| 18.45 – 21.19 | The screen zooms on the origin: y = x (yellow) and y = sin x (cyan) become one line. sin x / x: x = 1 → 0,84 · x = 0,1 → 0,998 · x = 0,01 → 0,99998 | وقريب من الصفر، sin x تقريباً كيما x. |
| 21.88 – 23.39 | **lim = 1**, card ب green, the four jump, confetti (23.08) | إذن النهاية تساوي واحد. |
| 24.14 – 25.64 | The friend is back, on his own trapdoor. It creaks (24.6), his glasses slip on «صحيحة» (25.14) | واش؟ صاحبك يجيبها صحيحة ولا لا؟ |
| 25.6 – 27.4 | *(end of voice)* The end card: the ask again and the app footer. Behind it the stage resets; the first trapdoor opens and the last frame runs into frame 0 | |

Colour code: cyan = sin x, yellow = x and the wrong answer 0, red = wrong, green = 1.

## Voiceover (as recorded)

The owner recorded the first draft with their own changes. The second draft (29 Dec, «بزاف قالو صفر…») wasn't used.

لي فوتو باك شعبة علوم ديما يغلطو في هاذ النهاية.
sin x على x، عند الصفر. شحال؟
ابعثها لصاحبك اللي يقول «راني فاهم»، قبل ما تشوف الجواب!
أغلبهم قالو صفر. خاطر sin صفر، يساوي صفر.
بصح المقام تاني راح للصفر. صفر على صفر، ماشي صفر!
وقريب من الصفر، sin x تقريباً كيما x.
إذن النهاية تساوي واحد.
واش؟ صاحبك يجيبها صحيحة ولا لا؟

## Post package

### When to post
**Saturday 2 January 2027, 18:30 Algeria time,** the evening before school reopens. At least 6 h from any other post.

### Caption
6 من 10 تلاميذ علوم غلطو فهاذ النهاية 😬 نهاية sin x على x عند الصفر… شحال؟ ابعثها لصاحبك اللي يقول «راني فاهم»، قبل ما تشوف الجواب 👀

#النهايات #الدوال_العددية #الباك #bac2027 #دالة

### Cover
`cover.png`: the hook at 2.4 s (a student falling, «6 من 10 غلطو» on the screen), with the title «شحال تساوي؟ / sin x على x عند الصفر». The number already is in the picture, so the title asks the question:
`node tools/cover.js reels/22-sinx-trap/index.html 2.4 reels/22-sinx-trap/cover.png "شحال تساوي؟" "sin x على x عند الصفر" --top 1330`

### Pinned comment
اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲 ولي جابها صحيحة يجرّب هاذي: نهاية sin 4x على x عند الصفر، شحال؟ أ) 1 · ب) 4 · ج) 0 🔥

### Reply templates (reply to everything in the first 1–2 hours)
- **«رابط», if the DM didn't go out:** «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲».
- **Someone answers 0:** «راك كيما أغلبهم 😅 كمّل الفيديو تعرف علاه».
- **Someone answers 1:** «صحيحة 👏 ابعثها لصاحبك ونشوفو يجيبها ولا لا».
- **«بلوبيتال»:** «الجواب صحيح ✅ بصح فالباك اخدم بالنهاية الشهيرة ولا بالعدد المشتق».
- **«ماشي ديما» or «منين جبتو 6 من 10؟»:** «6 من 10 بالضبط 😄 من تطبيق دالة: 84 تلميذ علوم جاوبو عليها أول مرة، و52 غلطو».
- **«فأي باك جات؟»:** «ما لقيناهاش فمواضيع الباك لي عندنا فالتطبيق، بصح هي من درس النهايات».
- **An answer to the pinned question, before the reveal:** «الجواب غدوة 👀🔥».
- **Confusion:** «قولي وين حبست بالضبط: صفر على صفر، ولا علاه sin x تقريباً كيما x؟ 👇».

### The answer to the pinned question (after 24 h, pinned next to the CTA)
الجواب ب) 4 ✅ نضربو ونقسمو على 4: sin 4x على x هي 4 × (sin 4x على 4x)، ولي بين القوسين يروح لـ 1. ⚠️ لي قال 1 نسا بلي لازم لي داخل sin يكون هو هو لي لتحت 😉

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
- **The form:** sin 0 = 0 and the denominator goes to 0, so it is 0/0, an indeterminate form. «ماشي صفر» means that 0/0 doesn't give 0, not that such a limit can never be 0 (x²/x → 0) ✔. The tag on screen says «حالة عدم تعيين».
- **«sin x تقريباً كيما x»:** sin x ≈ x near 0, the intuition for the result, not a proof. The voice says «تقريباً» ✔. The plot has the same scale on both axes, and the lines are drawn from the real functions ✔.
- **The counter (radians):** sin 1 / 1 = 0.8415 → 0,84 · sin 0,1 / 0,1 = 0.99833 → 0,998 · sin 0,01 / 0,01 = 0.999983 → 0,99998 ✔.
- **The pinned question:** sin 4x / x = 4 · sin 4x / (4x) → 4 × 1 = 4 → **ب** ✔.
- **The ten students:** 32, 30, 11 and 11 of 84 are 3.81, 3.57, 1.31 and 1.31 out of 10 → 4, 4, 1, 1, which adds up to 10, with 6 wrong ✔.

## Checks before posting (done)

- `grep` from `CLAUDE.md` for the old footer and the header strip on `reels/22-sinx-trap/` finds nothing. The end card uses `templates/quiz-footer.html`.
- No «رابط» in the voice, the pill or the caption. One request, asked at 7.4 s.
- The 1.2× voice: the median pitch is 160 Hz against 157 Hz in the original, and Whisper hears the same phrases.
- The video: 1080×1920, 30 fps, 27.4 s, −14.4 LUFS, peak −1.8 dBFS. The voice is 10–14 dB above the effects and within 5 ms of its place in the plan. Frames from every part were looked at, and the last frame runs into frame 0.
