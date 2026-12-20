# Lesson video mt_func_l4: الاشتقاقية، إشارة المشتقة، والقيم الحدّية (≈ 98 s)

**Status:** script, waiting for the owner's review and recording. The times below are **estimates** (about 1.95 words a second, as in `mt_func_l1` to `mt_func_l3`). The real recordings run a little faster: l3 was estimated at 98 s and recorded in 89.8 s. Once the voice is recorded, `tools/align.py` gives the real times.

**Where it plays:**
- **In the app:** the fourth lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 4 `mt_func_l4`), as the «شوف الشرح» video before the worked example. The embed stops right after the summary (set `end=` from the recording, about 2 s after the voice), so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) for the last 4 s.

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
  - BAC + topic on screen and in the voice by 3 s («فالباك ديما: ادرس اتجاه تغيّر الدالة…»).
  - The promise by about 12 s («السر كامل فحاجة وحدة: إشارة المشتقة. أربع خطوات…»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (estimated times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 8.2 | The BAC card «الباك · الدوال / ادرس اتجاه تغيّر الدالة f حيث **f(x) = x³ − 3x² + 2**، ثم شكّل جدول تغيّراتها» slides up (already moving at frame 0). Under it, the empty variation table (rows x · f′(x) · f(x)), every cell a red **«؟»**, shakes with a thud (at «جدول تغيّراتها»). At «إشارة المشتقة» the f′ row glows yellow | فالباك ديما: ادرس اتجاه تغيّر الدالة f وشكّل جدول تغيّراتها. والسر كامل فحاجة وحدة: إشارة المشتقة. |
| 8.8 – 14.4 | The card docks at the top as the tag «f(x) = x³ − 3x² + 2»; the table docks at the bottom. The four chips pop: **① f′ · ② إشارة f′ · ③ الأسهم · ④ القيم الحدّية**, one per word | أربع خطوات: نحسبو f′، ندرسو إشارتها، نعمّرو الجدول، ونلقاو القيم الحدّية. |
| 15.0 – 26.8 | Chip ① lights. The plane with the curve of f drawn in yellow (x from −1.1 to 3.1). Point **A(1 ; 0)**. A secant from A to (1 + h ; f(1 + h)) closes in: h = 1 → **ميل = −2**, h = 0,5 → **−2,75**, h = 0,1 → **−2,99**, and locks into the tangent (cyan) at «ناقص ثلاثة»: **f′(1) = −3**. Card **f′(x₀) = lim₍ₕ→₀₎ (f(x₀ + h) − f(x₀)) / h** (at «العدد المشتق»), then «= ميل المماس» | بصح f′ واش هي؟ عند x يساوي واحد، نرسمو وتر ونقرّبو h للصفر: الميل يقرّب لناقص ثلاثة. هذا هو العدد المشتق: ميل المماس. |
| 27.4 – 39.7 | The tangent rides the curve from left to right. Rising part: tangent tilted up, a green **f′ > 0 ↗** tag rides with it. At the top (0 ; 2): the tangent goes flat, yellow **f′ = 0**. Falling part: red **f′ < 0 ↘**. At the bottom (2 ; −2): flat again, **f′ = 0**. Card `fc_mt_func_var`: **f′ > 0 ⇒ f ↗ · f′ < 0 ⇒ f ↘** | ودوّر المماس على المنحنى: كي يميل لفوق، f′ موجبة والدالة تطلع. كي يميل لتحت، f′ سالبة وتهبط. وفالقمة والقاع، المماس أفقي: f′ تساوي صفر. |
| 40.3 – 50.1 | Chip ①✓, ② lights. Card **f′(x) = 3x² − 6x** (at «ستة x»), **= 3x(x − 2)** (at «ناقص اثنين»). Two dots on the x-axis at **0** and **2**, they drop into the table's x row between −∞ and +∞, and two **0** fill the f′ row under them | نحسبو: f′(x) يساوي ثلاثة x مربع ناقص ستة x، يعني ثلاثة x ضرب x ناقص اثنين. تنعدم فالصفر وفالاثنين. |
| 50.7 – 56.8 | Small card «ثلاثي حدود: a = 3 > 0». The f′ row fills: **+** (green, outside) · **−** (red, between) · **+** (green, outside), one per word «زائد، ناقص، زائد». Chip ②✓ | ثلاثي حدود: نفس إشارة a برّا الجذور، وعكسها بيناتهم: زائد، ناقص، زائد. |
| 57.4 – 67.7 | Chip ③ lights. Each sign turns into an arrow in the f row: **↗ ↘ ↗**, and the curve's three parts light green / red / green with them. The values fill: **f(0) = 2** at the top of the first arrow, **f(2) = −2** at the bottom of the second. Silent: the ends of the f row show **−∞** and **+∞** in grey (the limits, lesson 1). Chip ③✓ | والإشارة تولي أسهم: تطلع، تهبط، تطلع. ونكمّلو بالصور: f تاع صفر يساوي اثنين، و f تاع اثنين يساوي ناقص اثنين. |
| 68.3 – 79.1 | Chip ④ lights. In the table, the «+ → −» around 0 glows; on the curve, a crown 👑 on (0 ; 2): **قيمة حدّية عظمى: f(0) = 2**. Then «− → +» around 2 glows; on the curve, a dot in the dip (2 ; −2): **قيمة حدّية دنيا: f(2) = −2** | وين الإشارة تتبدّل من زائد لناقص، عندك قمة: قيمة حدّية عظمى، اثنين. ومن ناقص لزائد، قاع: قيمة حدّية دنيا، ناقص اثنين. |
| 79.7 – 88.9 | Pill «⚠️ ردبالك». The curve morphs into a curve that rises, flattens at one point (a flat tangent, **f′ = 0**) and keeps rising. Its mini sign row: **+ 0 +**. A red ✗ on «قيمة حدّية» and «f′ = 0 ✗ ما تكفيش · لازم الإشارة تتبدّل ✓». The curve morphs back to f. Chip ④✓ | ردبالك: f′ تنعدم برك ما تكفيش. لو تنعدم وما تتبدّلش إشارتها، المنحنى يرتاح شوية ويكمّل يطلع: ماكانش قمة. |
| 89.5 – 96.2 | All chips ✓, the table is full. The summary «الخلاصة · هكذا تكتبها فالورقة», one line per phrase: **① f′(x) = 3x(x − 2)** · **② إشارة f′: + 0 − 0 +** · **③ f متزايدة تماما على ]−∞ ; 0] و [2 ; +∞[، متناقصة تماما على [0 ; 2]** · **④ عظمى f(0) = 2 · دنيا f(2) = −2**. Held about 2 s after the voice | الخلاصة: احسب f′، ادرس إشارتها، الإشارة تعطيك الأسهم، ووين تتبدّل عندك قيمة حدّية. |
| ≈ 98 – 102 | *(YouTube only: the app embed ends here)* End card «📚 الاشتقاقية وجدول التغيّرات / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (جدول تغيّراتها, إشارة المشتقة, أربع خطوات, العدد المشتق, ميل المماس, تطلع, تهبط, أفقي, زائد، ناقص، زائد, قمة, عظمى, قاع, دنيا, ما تكفيش, تتبدّل), `[c]` cyan for the expressions.

Colour code:
- yellow = the curve of f and what is highlighted;
- cyan = the tangent and the secant;
- green = f′ > 0, rising parts, what is proved;
- red = f′ < 0, falling parts, the «؟» cells and the trap.

## Voiceover (copy-ready, 177 words)

فالباك ديما: ادرس اتجاه تغيّر الدالة f وشكّل جدول تغيّراتها. والسر كامل فحاجة وحدة: إشارة المشتقة.
أربع خطوات: نحسبو f′، ندرسو إشارتها، نعمّرو الجدول، ونلقاو القيم الحدّية.
بصح f′ واش هي؟ عند x يساوي واحد، نرسمو وتر ونقرّبو h للصفر: الميل يقرّب لناقص ثلاثة. هذا هو العدد المشتق: ميل المماس.
ودوّر المماس على المنحنى: كي يميل لفوق، f′ موجبة والدالة تطلع. كي يميل لتحت، f′ سالبة وتهبط. وفالقمة والقاع، المماس أفقي: f′ تساوي صفر.
نحسبو: f′(x) يساوي ثلاثة x مربع ناقص ستة x، يعني ثلاثة x ضرب x ناقص اثنين. تنعدم فالصفر وفالاثنين.
ثلاثي حدود: نفس إشارة a برّا الجذور، وعكسها بيناتهم: زائد، ناقص، زائد.
والإشارة تولي أسهم: تطلع، تهبط، تطلع. ونكمّلو بالصور: f تاع صفر يساوي اثنين، و f تاع اثنين يساوي ناقص اثنين.
وين الإشارة تتبدّل من زائد لناقص، عندك قمة: قيمة حدّية عظمى، اثنين. ومن ناقص لزائد، قاع: قيمة حدّية دنيا، ناقص اثنين.
ردبالك: f′ تنعدم برك ما تكفيش. لو تنعدم وما تتبدّلش إشارتها، المنحنى يرتاح شوية ويكمّل يطلع: ماكانش قمة.
الخلاصة: احسب f′، ادرس إشارتها، الإشارة تعطيك الأسهم، ووين تتبدّل عندك قيمة حدّية.

Reading notes for the recording:
- Read «f′» as «f بريم» (or «المشتقة») the same way every time, so Whisper and the captions stay in step.
- Pause briefly after each «زائد، ناقص، زائد» and «تطلع، تهبط، تطلع»: each word fills one cell of the table.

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
`cover.png`: the frame where the table is full and the crown sits on the maximum (about 77 s, set from the recording), with the title «جدول التغيرات» and «فـ 4 خطوات», placed under the plane:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l4/index.html <t> lessons/mt_func_l4/cover.png "جدول التغيرات" "فـ 4 خطوات" --top 1250`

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
- **The trap curve:** drawn as g(x) = (x − 1)³ (shifted to fit the plane), no formula shown. g′(x) = 3(x − 1)² ≥ 0, zero at x = 1 only, sign + 0 +: g is strictly increasing and has no extremum at 1 although g′(1) = 0 ✔ (this is question 3's point, with the lesson's own counterexample x³ left to the question).
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses ⅓x³ − 2x² + 3x + 1 (roots 1 and 3, max 7/3, min 1) and question 2 uses x³ − 4x² + 3x.
  - The video uses x³ − 3x² + 2 (roots 0 and 2, max 2, min −2).
  - f″ and the inflection point (question 5) are not in the video.
