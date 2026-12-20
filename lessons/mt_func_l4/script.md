# Lesson video mt_func_l4: الاشتقاقية، إشارة المشتقة، والقيم الحدّية (106 s)

**Status:** rendered. Video: `renders/lessons/mt_func_l4_106s.mp4`. Voice: `voice.flac` (100.1 s, the owner's recording, WAV → FLAC). The times below come from the recording: `tools/align.py` (57 segments, Whisper small, the unclear ones checked with medium) plus silencedetect at −30 dB / 0.06 s for the word pins.

**Where it plays:**
- **In the app:** the fourth lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 4 `mt_func_l4`), as the «شوف الشرح» video before the worked example. The embed stops at **102.0 s** (`end=102`), 2.1 s after the voice, while the summary is still on screen, so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) from 102 to 106 s.

**What it covers (from the lesson in Supabase, read Dec 20):**
- **Hook text:** the derivative measures the instantaneous rate of change. The sign of f′ gives the variation table and the local extrema.
- **Formula card:** `fc_mt_func_var` «إشارة المشتقة واتجاه التغير»: f′ > 0 ⇒ f ↗, f′ < 0 ⇒ f ↘.
- **Worked example:** f(x) = ⅓x³ − 2x² + 3x + 1, f′ = x² − 4x + 3 = (x − 1)(x − 3), max f(1) = 7/3, min f(3) = 1.
- **The 5 questions:**
  1. MCQ: the definition f′(x₀) = lim₍ₕ→₀₎ (f(x₀ + h) − f(x₀))/h;
  2. fill: the derivative of x³ − 4x² + 3x (3x² − 8x + 3);
  3. true or false: f′(x₀) = 0 ⇒ f has an extremum at x₀ (false: the sign must change);
  4. MCQ: the maximum of the worked example's function (x = 1);
  5. MCQ: f″(x₀) = 0 with a sign change of f″ ⇒ an inflection point.

**Examples are new on purpose:** the video uses f(x) = x³ − 3x² + 2 (f′ = 3x(x − 2), max f(0) = 2, min f(2) = −2), not the lesson's ⅓x³ − 2x² + 3x + 1 (roots 1 and 3), not question 2's x³ − 4x² + 3x, and not l3's x³ − 3x − 1. The trap (f′ = 0 with no sign change) is a drawn curve with no formula. The video says nothing about f″ or inflection points, so question 5 stays real practice; questions 1, 3 and 4 test what the video shows (the definition, the sign-change rule, reading a maximum), as in l1 to l3.

## Idea brief

- **Topic:** the derivative as the slope of the tangent, and the method every functions exercise asks for: compute f′, study its sign, turn the signs into arrows, read off the extrema.
- **Angle:** the BAC question «ادرس اتجاه تغيّر الدالة f وشكّل جدول تغيّراتها» is in every functions exercise, and the whole table comes from one thing: the sign of f′.
- **One world that grows:** one plane with the curve of f, and the **empty variation table** of the hook docked under it. Every step fills one row of that table:
  - a secant at x = 1 closes into the tangent: what f′ is;
  - the tangent rides the whole curve, its slope sign tells up / down / flat;
  - f′ = 3x(x − 2), its two zeros drop onto the table as 0 and 2;
  - the f′ row fills: + 0 − 0 +;
  - the arrows draw themselves ↗ ↘ ↗, then the values 2 and −2;
  - the top and the bottom of the curve light up as the maximum and the minimum;
  - the trap: the curve morphs into one that flattens and keeps rising (f′ = 0, no extremum), then back.
- **Hook (0–4 s):** frame 0 is mid-action: the BAC card is already sliding up with «ادرس اتجاه تغيّر الدالة f حيث f(x) = x³ − 3x² + 2، ثم شكّل جدول تغيّراتها». Under it, an empty variation table shakes, every cell a red «؟», with a thud. At «إشارة المشتقة» the f′ row glows yellow.
- **Discovery:** before any rule, the tangent slides along the curve and the viewer sees it: tilted up where the curve rises, tilted down where it falls, flat at the top and at the bottom. The rule f′ > 0 ⇒ ↗ is named after that.
- **Core takeaway:** four steps: f′, its sign, the arrows, and an extremum wherever the sign **changes**.
- **Callbacks:**
  - The red «؟» cells of the hook are filled one by one, and the last one fills on the summary.
  - The tangent of the definition is the tangent that rides the curve, and it is flat at the two extrema.
  - The same four words (f′ · الإشارة · الأسهم · القيم الحدّية) are the chips, the steps and the summary.
- **Ending:** the summary, written as the four lines of the BAC answer, then stop. Lesson videos end on the takeaway, not on a question: the lesson's own questions come right after the video in the app.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s («فالباك ديما يقولك: ادرس اتجاه تغيّر الدالة…»).
  - The promise by about 12 s («والحل كامل فحاجة وحدة: إشارة المشتقة. أربع خطوات…»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 9.5 | The BAC card «الباك · الدوال / **ادرس اتجاه تغيّر** الدالة f حيث **f(x) = x³ − 3x² + 2**، ثم **شكّل جدول تغيّراتها**» slides up (already moving at frame 0); «ادرس اتجاه تغيّر» is highlighted (2.2). The empty variation table (x · f′(x) · f(x)) pops under it (4.26), every cell a red **«؟»**, and shakes with a thud (4.85). At «إشارة المشتقة» (8.37) the f′(x) label glows yellow | فالباك ديما يقولك: ادرس اتجاه تغيّر الدالة f وشكّل جدول تغيّراتها. والحل كامل فحاجة وحدة: إشارة المشتقة. |
| 9.6 – 17.1 | The card flies off, the table docks at the bottom (9.7–10.5). The four chips pop, one per step: **① نحسبو f′** (11.77) · **② إشارة f′** (13.15) · **③ الأسهم ↗↘** (14.62) · **④ القيم الحدّية** (15.75). The plane's axes draw (16.4) | أربع خطوات: نحسبو f′، ندرسو إشارتها، نعمّرو الجدول، ونلقاو القيم الحدّية. |
| 18.1 – 30.3 | Chip ① lights. A pen draws **y = x³ − 3x² + 2** (18.1–19.9). Point **A(1 ; 0)** (20.06). A dashed cyan secant AB, card «ميل الوتر بين A و B» with live values: **h = 1,00 → الميل = −2,00**, h = 0,50 → **−2,75** (22.83), h = 0,10 → **−2,99** (23.29), then h → 0; at «لناقص ثلاثة» (25.25) it locks into the tangent «المماس» with a flash. Card **f′(x₀) = lim₍ₕ→₀₎ (f(x₀ + h) − f(x₀)) / h** (26.72), **f′(1) = −3** (27.6), «= ميل المماس ✓» (28.62) | بصح f′ واش هي؟ عند x يساوي واحد، نرسمو وتر ونقرّبو h للصفر: الميل يقرّب لناقص ثلاثة. هذا هو العدد المشتق: ميل المماس. |
| 30.5 – 44.4 | The tangent rides the curve from x = −1, a tag in the corner: green **f′ > 0 ↗** on the rising part, yellow **f′ = 0** as it passes the top, red **f′ < 0 ↘** on the falling part. Card: **f′ > 0 ⇐ تطلع ↗** (33.57), **f′ < 0 ⇐ تهبط ↘** (37.47). A flat yellow tangent at the top (0 ; 2) (39.79), the riding tangent stops flat at the bottom (2 ; −2) (40.54), both tagged **f′ = 0**; card **f′ = 0 ⇐ المماس أفقي —** (41.23) | ودوّر المماس على المنحنى: كي يميل لفوق، f′ موجبة والدالة تطلع. كي يميل لتحت، f′ سالبة وتهبط. وفالقمة والقاع، المماس أفقي: f′ تساوي صفر. |
| 45.4 – 55.4 | Card **f′(x) =** (45.49) **3x²** (47.39) **− 6x** (48.70) **= 3x(x − 2)** (50.33), then **f′(x) = 0 ⇔ x = 0 أو x = 2** (53.56). Yellow dots on the x-axis at 0 (53.95) and 2 (54.58), with dashed lines to the flat tangents; at the same moments 0 and 2 fill the table's x row and two **0** fill the f′ row. Chip ①✓ | نحسبو: f′(x) يساوي ثلاثة x مربع ناقص ستة x، يعني ثلاثة x ضرب x ناقص اثنين. تنعدم فالصفر وفالاثنين. |
| 55.5 – 62.2 | Chip ② lights. Card «ثلاثي حدود: a = 3 > 0», «برّا الجذور: نفس إشارة a ← +» (56.69), «بين الجذور: العكس ← −» (58.70). The f′ row fills **+** (60.24) · **−** (60.85) · **+** (61.08), and the x-axis lights green / red / green with the same signs | ثلاثي حدود: نفس إشارة a برّا الجذور، وعكسها بيناتهم: زائد، ناقص، زائد. |
| 62.4 – 72.6 | Chip ②✓, ③ lights. Pill «الإشارة ← أسهم ↗↘↗». The arrows draw themselves in the f row: **↗** (64.08), **↘** (64.80), **↗** (65.43), and the curve's three parts turn green / red / green with them. Card **f(0) = 2** (67.92), **f(2) = 8 − 12 + 2 = −2** (69.81); the values fill the table (2 at 69.03, −2 at 70.40) and the points (0 ; 2), (2 ; −2) light on the curve. Silent: −∞ and +∞ at the ends of the f row in grey (71.0). Chip ③✓ | والإشارة تولي أسهم: تطلع، تهبط، تطلع. ونكمّلو بالصور: f تاع صفر يساوي اثنين، و f تاع اثنين يساوي ناقص اثنين. |
| 72.8 – 83.2 | Chip ④ lights. «+ 0 −» glows yellow in the table (73.9), a crown 👑 lands on (0 ; 2) with «عظمى» (75.59); card «+ → − ⇐ 👑 قيمة حدّية **عظمى** f(0) = 2» (76.31). «− 0 +» glows cyan (78.59), a ring on (2 ; −2) with «دنيا» (80.16); card line «− → + ⇐ قيمة حدّية **دنيا** f(2) = −2» (80.93) | وين الإشارة تتبدّل من زائد لناقص، عندك قمة: قيمة حدّية عظمى، اثنين. ومن ناقص لزائد، قاع: قيمة حدّية دنيا، ناقص اثنين. |
| 83.4 – 92.3 | Pill «⚠️ ردبالك: f′ = 0 وحدها؟». The curve morphs into one that flattens at x = 1 and keeps rising (84.27–85.2), a flat tangent **f′ = 0** (84.49). Card «f′ = 0 برك ← **ما تكفيش ✗**» (85.29), «إشارة f′ + 0 + ← ما تتبدّلش» with a + on each side of the curve (86.38). A green arrow rides it up through the flat point (88.81–90.9). «✗ ماكانش قمة» on the plane and «ماكانش قيمة حدّية · لازم تتبدّل ✓» on the card (91.15). Chip ④✓ (92.3) | ردبالك: f′ تنعدم برك ما تكفيش. لو تنعدم وما تتبدّلش إشارتها، المنحنى يرتاح شوية ويكمّل يطلع: ماكانش قمة. |
| 92.2 – 102.0 | The plane fades; the summary «الخلاصة · هكذا تكتبها فالورقة» takes its place above the full table, one line per phrase: **① f′(x) = 3x² − 6x = 3x(x − 2)** (93.71) · **② إشارة f′: + 0 − 0 +** (94.94) · **③ متزايدة تماما على ]−∞ ; 0] و [2 ; +∞[ / متناقصة تماما على [0 ; 2]** (96.38) · **④ عظمى f(0) = 2** (98.05) **· دنيا f(2) = −2** (99.08). Held 2.1 s after the voice | الخلاصة: احسب f′، ادرس إشارتها، الإشارة تعطيك الأسهم، ووين تتبدّل عندك قيمة حدّية. |
| 102.0 – 106.0 | *(YouTube only: the app embed ends at 102.0 s)* End card «📚 الاشتقاقية وجدول التغيّرات / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (جدول تغيّراتها, إشارة المشتقة, أربع خطوات, العدد المشتق, ميل المماس, تطلع, تهبط, أفقي, زائد، ناقص، زائد, قمة, عظمى, قاع, دنيا, ما تكفيش, تتبدّل), `[c]` cyan for the expressions.

Colour code:
- yellow = the curve of f and what is highlighted;
- cyan = the tangent and the secant;
- green = f′ > 0, rising parts, what is proved;
- red = f′ < 0, falling parts, the «؟» cells and the trap.

## Voiceover (as recorded)

فالباك ديما يقولك: ادرس اتجاه تغيّر الدالة f وشكّل جدول تغيّراتها. والحل كامل فحاجة وحدة: إشارة المشتقة.
أربع خطوات: نحسبو f′، ندرسو إشارتها، نعمّرو الجدول، ونلقاو القيم الحدّية.
بصح f′ واش هي؟ عند x يساوي واحد، نرسمو وتر ونقرّبو h للصفر: الميل يقرّب لناقص ثلاثة. هذا هو العدد المشتق: ميل المماس.
ودوّر المماس على المنحنى: كي يميل لفوق، f′ موجبة والدالة تطلع. كي يميل لتحت، f′ سالبة وتهبط. وفالقمة والقاع، المماس أفقي: f′ تساوي صفر.
نحسبو: f′(x) يساوي ثلاثة x مربع ناقص ستة x، يعني ثلاثة x ضرب x ناقص اثنين. تنعدم فالصفر وفالاثنين.
ثلاثي حدود: نفس إشارة a برّا الجذور، وعكسها بيناتهم: زائد، ناقص، زائد.
والإشارة تولي أسهم: تطلع، تهبط، تطلع. ونكمّلو بالصور: f تاع صفر يساوي اثنين، و f تاع اثنين يساوي ناقص اثنين.
وين الإشارة تتبدّل من زائد لناقص، عندك قمة: قيمة حدّية عظمى، اثنين. ومن ناقص لزائد، قاع: قيمة حدّية دنيا، ناقص اثنين.
ردبالك: f′ تنعدم برك ما تكفيش. لو تنعدم وما تتبدّلش إشارتها، المنحنى يرتاح شوية ويكمّل يطلع: ماكانش قمة.
الخلاصة: احسب f′، ادرس إشارتها، الإشارة تعطيك الأسهم، ووين تتبدّل عندك قيمة حدّية.

The recording follows the script, with «يقولك» added in the first sentence and «والحل كامل» in place of «والسر كامل» (Whisper small and medium both hear «والحل»); the captions follow the recording.

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload (`mt_func_l3` if it goes up the same day).
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
ادرس اتجاه تغير الدالة وشكّل جدول التغيرات 🔥 إشارة المشتقة باك رياضيات

### Description
الاشتقاقية وإشارة المشتقة والقيم الحدية لشعبة رياضيات وتقني رياضي 📚 كيفاش تدرس اتجاه تغير دالة وتشكّل جدول التغيرات فأربع خطوات (حساب المشتقة، إشارتها، الأسهم، القيم الحدية العظمى والدنيا) ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#الدوال #الباك #bac2027 #رياضيات #Shorts

Spell-check: «اتجاه تغير», «جدول التغيرات», «المشتقة», «القيم الحدية».

### Cover (thumbnail frame)
`cover.png`: the frame where the crown lands on the maximum (76.1 s: the curve in green / red / green, the full variation table with «+ 0 −» glowing), with the title «جدول التغيّرات» and «فـ 4 خطوات» between the plane and the table. Made with:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l4/index.html 76.1 lessons/mt_func_l4/cover.png "جدول التغيّرات" "فـ 4 خطوات" --top 1150`

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
ولا تنساش: f′ = 0 وحدها ما تعطيكش قيمة حدية، لازم الإشارة تتبدّل 👀 شكون فيكم كان يكتب «قيمة حدية» غير على خاطر f′ = 0؟ 👇

### Reply templates
- **«وكيفاش ندرس إشارة f′ إذا ماشي ثلاثي حدود؟»:** «حلّلها لجداءات (عامل مشترك، متطابقات) وأعمل جدول إشارة لكل عامل، ولا إذا كانت دايما موجبة (كيما x² + 1) قولها مباشرة 😉».
- **«علاه [0 ; 2] بالمعقوفين مغلقين؟»:** «f مستمرة وf′ تنعدم غير فالأطراف، إذن متناقصة تماما على [0 ; 2] كاملة. وكاين أساتذة يكتبو ]0 ; 2[، الزوج مقبولين».
- **«f′ = 0 ونقطة انعطاف نفس الحاجة؟»:** «لا 👌 نقطة الانعطاف تجي من f″ (إشارتها تتبدّل). هذا السؤال كاين فتمارين الدرس فالتطبيق».
- **«والنهايات −∞ و +∞ منين جاو؟»:** «من الدرس الأول: كثير الحدود نهايتو نهاية الحد الأعلى درجة، x³ ← −∞ و +∞».
- **Confusion:** «قولي وين حبست بالضبط: حساب f′، إشارتها، الأسهم، ولا القيم الحدية؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_func_l5` «المماس والمقاربات (عمودي، أفقي، مائل) والوضع النسبي».

## Scorecards

**YouTube at 48 h:**
- views;
- average view duration and % viewed (target ≥ 50%);
- «viewed vs swiped away» (target ≥ 60% viewed);
- subscribers gained;
- Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships):
- the share of learners who open `mt_func_l4` and start the video;
- the share who finish it;
- the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **The function:** f(x) = x³ − 3x² + 2, a polynomial, differentiable on ℝ ✔.
- **The derivative:** f′(x) = 3x² − 6x = 3x(x − 2) ✔. Zeros 0 and 2 ✔.
- **The definition at x = 1:** f(1) = 1 − 3 + 2 = 0.
  - h = 1: f(2) = 8 − 12 + 2 = −2, slope (−2 − 0)/1 = −2 ✔.
  - h = 0.5: f(1.5) = 3.375 − 6.75 + 2 = −1.375, slope −1.375/0.5 = −2.75 ✔.
  - h = 0.1: f(1.1) = 1.331 − 3.63 + 2 = −0.299, slope −2.99 ✔ (h = 0.01: −2.9999).
  - f′(1) = 3 − 6 = −3 ✔. In general (f(1 + h) − f(1))/h = h² − 3, which tends to −3 ✔. The tangent at A is y = −3(x − 1), going down, consistent with 1 ∈ ]0 ; 2[ where f decreases ✔.
- **The sign:** 3x² − 6x has a = 3 > 0, so it is positive outside [0 ; 2], negative on ]0 ; 2[ ✔ (+ 0 − 0 +).
- **The variations:** f is strictly increasing on ]−∞ ; 0], strictly decreasing on [0 ; 2], strictly increasing on [2 ; +∞[ ✔ (f′ vanishes only at isolated points).
- **The values:** f(0) = 2 and f(2) = 8 − 12 + 2 = −2 ✔. The limits: lim₍ₓ→−∞₎ f = −∞, lim₍ₓ→+∞₎ f = +∞ (the leading term x³) ✔.
- **The extrema:** f′ changes from + to − at 0: local maximum f(0) = 2 ✔; from − to + at 2: local minimum f(2) = −2 ✔. They are local, not global (f takes every real value) ✔, which is why the lesson says «القيم الحدّية المحلية».
- **The plane:** x from −1.1 to 3.1 gives y from f(−1.1) = −2.961 to f(3.1) = 2.961; the curve is symmetric about (1 ; 0) (f(1 + t) = t³ − 3t), so the window is balanced ✔.
- **The trap curve:** drawn as g(x) = 0,35(x − 1)³ (scaled to fit the plane), no formula shown. g′(x) = 1,05(x − 1)² ≥ 0, zero at x = 1 only, sign + 0 +: g is strictly increasing and has no extremum at 1 although g′(1) = 0 ✔ (this is question 3's point, with the lesson's own counterexample x³ left to the question).
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses ⅓x³ − 2x² + 3x + 1 (roots 1 and 3, max 7/3, min 1) and question 2 uses x³ − 4x² + 3x.
  - The video uses x³ − 3x² + 2 (roots 0 and 2, max 2, min −2).
  - f″ and the inflection point (question 5) are not in the video.
