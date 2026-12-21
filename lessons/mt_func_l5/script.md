# Lesson video mt_func_l5: المماس والمقاربات (عمودي، أفقي، مائل) والوضع النسبي (≈ 120 s)

**Status:** script, waiting for the owner's review and recording. The times below are **estimates** (about 1.95 words a second, as in `mt_func_l1` to `mt_func_l4`). The real recordings run a little faster (l4: 177 words in 100 s). Once the voice is recorded, `tools/align.py` gives the real times.

**Where it plays:**
- **In the app:** the fifth lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 5 `mt_func_l5`, a practice lesson, the last one before the unit test `mt_func_boss`), as the «شوف الشرح» video before the worked example. The embed stops about 2 s after the voice, while the summary is still on screen (set `end=` from the recording), so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) for the last 4 s.

**What it covers (from the lesson in Supabase, read Dec 21):**
- **Hook text:** write the tangent equation at a point, study the curve near infinity through its asymptotes (vertical, horizontal or oblique), then the relative position of the curve and its asymptote.
- **Formula card:** `fc_mt_func_asymptote` «المقارب المائل»: y = ax + b is an oblique asymptote ⇔ lim (f(x) − (ax + b)) = 0.
- **Worked example:** f(x) = (x² − x + 2)/(x − 1) = x + 2/(x − 1), oblique asymptote y = x, vertical x = 1, curve above Δ on ]1 ; +∞[, below on ]−∞ ; 1[.
- **The 5 questions:**
  1. MCQ: the tangent formula y = f′(x₀)(x − x₀) + f(x₀);
  2. fill: the tangent to x² − 3x at x₀ = 2 (y = x − 4);
  3. MCQ: lim₍ₓ→₂₎ f = +∞ ⇒ a vertical asymptote x = 2;
  4. true or false: √(x² + 1) − x has the horizontal asymptote y = 0 at +∞ (true);
  5. MCQ: continuity at 1 of a piecewise function (yes).

**Examples are new on purpose:** the video uses f(x) = 2x + 1 − 2/(x + 1) (vertical x = −1, oblique y = 2x + 1, curve **below** Δ on the right and **above** on the left, the opposite of the worked example), and the tangent at 0 (y = 4x − 1). Not the lesson's (x² − x + 2)/(x − 1), not question 2's x² − 3x, not question 3's x = 2, not question 4's √(x² + 1) − x. The horizontal asymptote is shown only as a rule with the value 3 and a sketch, no formula, so question 4 stays real practice. Question 5 (continuity) was covered in l3. Questions 1 and 3 test what the video shows (the formula, x = a for a vertical asymptote), as in l1 to l4.

## Idea brief

- **Topic:** the three asymptotes and how a limit tells you which one, the relative position from the sign of f(x) − (ax + b), and the tangent equation.
- **Angle:** the BAC line «احسب النهايات **وفسّر النتائج بيانياً**» comes after almost every limit in the functions exercise, and the expected answer is usually an asymptote. The video turns it into a lookup: which limit → which line.
- **One world that grows:** one plane, with the BAC card's four questions as chips. Every step adds one line to the plane:
  - the dashed vertical x = −1 drops in as f dives;
  - a ghost horizontal y = 3 slides in, then fades with ✗ (not this curve);
  - the oblique y = 2x + 1 draws itself, and the gap between curve and line shrinks to nothing far away;
  - the gap turns into coloured strips: red below on the right, green above on the left;
  - the tangent at (0 ; −1) snaps on.
- **Hook (0–4 s):** frame 0 is mid-action: the BAC card is already sliding up with «احسب lim f(x) عند −1 **وفسّر النتيجة بيانياً**». «فسّر النتيجة بيانياً» is highlighted, and a red «؟» spins over an empty plane. At «مقارب» a dashed cyan line drops in with a thud.
- **Discovery:** before the oblique rule is named, a zoom-out shows the curve and the line y = 2x + 1 almost overlapping far away, with a live readout of the gap: x = 10 → −0,18, x = 100 → −0,02, x = 1000 → −0,002. Then «الفرق → 0» is named as the definition.
- **Core takeaway:** a lookup of three lines (finite point and infinite limit → vertical; infinity and finite limit → horizontal; difference → 0 → oblique), and the sign of that same difference is the relative position.
- **Callbacks:**
  - The red «؟» of the hook becomes «مقارب ✓».
  - The gap readout of the oblique step is the expression whose sign gives the relative position.
  - The four chips (عمودي · أفقي · مائل · المماس) are the steps and the summary.
- **Ending:** the summary as a three-line lookup table plus the tangent formula, then stop. Lesson videos end on the takeaway, not on a question: the lesson's own questions come right after the video in the app.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s («فالباك، بعد كل نهاية يقولك: فسّر النتيجة بيانياً»).
  - The promise by about 12 s («ثلاث مقاربات، الوضع النسبي، والمماس: … على دالة وحدة»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (estimated times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 7.2 | The BAC card «الباك · الدوال / احسب lim₍ₓ→₋₁₎ f(x) **وفسّر النتيجة بيانياً**» slides up (already moving at frame 0); «فسّر النتيجة بيانياً» highlighted yellow. A red **«؟»** spins over the empty plane. At «مقارب» a dashed cyan line drops in with a thud and the «؟» turns into «مقارب ✓» | فالباك، بعد كل نهاية يقولك: فسّر النتيجة بيانياً. وفي أغلب الأحيان، الجواب هو: مقارب. |
| 7.2 – 12.3 | The card flies off. Four chips pop: **عمودي** · **أفقي** · **مائل** · **المماس**, with «+ الوضع النسبي» under مائل | ثلاث مقاربات، الوضع النسبي، والمماس: نشوفوهم كامل على دالة وحدة. |
| 12.3 – 23.1 | Card **f(x) = 2x + 1 − 2/(x + 1)**; the pen draws both branches of (C_f) in yellow. Card **D_f = ℝ − {−1}**; a hole marker at x = −1 on the x-axis | f تاع x يساوي اثنين x زائد واحد، ناقص اثنين على x زائد واحد. معرّفة كي x يختلف على ناقص واحد. |
| 23.1 – 37.4 | Chip عمودي lights. A dot rides the right branch toward x = −1 from the right, a live readout «x + 1 → 0⁺» and **lim₍ₓ→₋₁⁺₎ f(x) = −∞**; the curve dives off the bottom. The dashed cyan line **x = −1** drops in. Silent: the left branch climbs, **lim₍ₓ→₋₁⁻₎ f(x) = +∞**. Card «نهاية ∞ عند عدد ⇐ مقارب **عمودي** x = −1». Chip ✓ | كي x يقرّب لناقص واحد من اليمين، المقام يقرّب للصفر، و f تهبط لناقص ما لانهاية. نهاية لا نهائية عند عدد: مقارب عمودي، معادلتو x يساوي ناقص واحد. |
| 37.4 – 49.2 | Chip أفقي lights. A small inset: a generic curve flattening onto a dashed **y = 3**, card «lim₍ₓ→∞₎ f(x) = 3 ⇐ مقارب **أفقي** y = 3». Back on our plane: **lim₍ₓ→+∞₎ f(x) = +∞**, the curve climbs off the top; the inset gets a red ✗ «ماكانش أفقي». Chip greys out with ✗ | ولو النهاية عند ما لانهاية عدد، كيما ثلاثة، المقارب أفقي: y يساوي ثلاثة. بصح هنا f تروح لزائد ما لانهاية، إذن ماكانش أفقي. |
| 49.2 – 67.7 | Chip مائل lights. The line **(Δ): y = 2x + 1** draws itself in cyan. Card **f(x) − (2x + 1) = −2/(x + 1)**. The plane zooms out; a live gap readout: x = 10 → −0,18 · x = 100 → −0,02 · x = 1000 → −0,002, then **lim = 0** ✓. Card «⇐ (Δ) مقارب **مائل** عند +∞ و −∞». The curve and Δ merge far away on both sides | نجرّبو المائل: نحسبو f تاع x ناقص، اثنين x زائد واحد. يبقى ناقص اثنين على x زائد واحد، وهذا يروح للصفر. إذن y يساوي اثنين x زائد واحد مقارب مائل: كل ما نبعدو، المنحنى يلصق فيه. |
| 67.7 – 81.0 | Zoom back in. The gap fills as vertical strips between (C_f) and Δ. Sign line under the plane: **x > −1 : −2/(x + 1) < 0** → red strips, label «(C_f) تحت (Δ)»; **x < −1 : > 0** → green strips, label «(C_f) فوق (Δ)». Chip مائل ✓ | والوضع النسبي؟ نفس الفرق، نشوفو إشارتو. كي x أكبر من ناقص واحد، الفرق سالب: المنحنى تحت المقارب. وكي x أصغر من ناقص واحد، موجب: المنحنى فوقو. |
| 81.0 – 101.5 | Chip المماس lights. Point **A(0 ; −1)** on the curve. Card **y = f′(x₀)(x − x₀) + f(x₀)**, built term by term. Then **f(0) = −1**, **f′(x) = 2 + 2/(x + 1)²**, **f′(0) = 4**. The tangent snaps on at A in cyan, card **(T): y = 4x − 1**. Chip ✓ | وأخيراً المماس عند الصفر. الدستور: y يساوي f فتحة x صفر، ضرب x ناقص x صفر، زائد f تاع x صفر. هنا f تاع صفر ناقص واحد، و f فتحة تاع صفر أربعة. إذن y يساوي أربعة x ناقص واحد. |
| 101.5 – 107.2 | Pill «⚠️ ردبالك». The vertical asymptote glows with «x = −1 ✓», a struck-out «y = −1 ✗» next to it; then y = 3 from the inset with «y = 3 ✓» | ردبالك: العمودي ديما x يساوي، والأفقي y يساوي. ما تخلطش بيناتهم. |
| 107.2 – 120.5 | The plane shrinks to the top; the summary «الخلاصة» takes its place, one line per phrase: **lim₍ₓ→a₎ f = ±∞ ⇐ عمودي x = a** · **lim₍ₓ→±∞₎ f = L ⇐ أفقي y = L** · **f(x) − (ax + b) → 0 ⇐ مائل y = ax + b**, with «إشارتو = الوضع النسبي» · **(T): y = f′(x₀)(x − x₀) + f(x₀)**. Held about 2 s after the voice | الخلاصة: نهاية لا نهائية عند عدد، عمودي. عدد عند ما لانهاية، أفقي. الفرق يروح للصفر، مائل، وإشارتو هي الوضع النسبي. والمماس، ميلو f فتحة x صفر. |
| + 4 s | *(YouTube only: the app embed ends before it)* End card «📚 المماس والمقاربات / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (فسّر النتيجة بيانياً, مقارب, ثلاث مقاربات, عمودي, أفقي, مائل, يلصق, الوضع النسبي, تحت, فوق, المماس, ردبالك, x يساوي, y يساوي), `[c]` cyan for the expressions.

Colour code:
- yellow = the curve of f and what is highlighted;
- cyan = the asymptotes and the tangent;
- green = what is proved, the curve above Δ;
- red = the «؟», what is ruled out, the curve below Δ.

## Voiceover (copy-ready, 235 words)

فالباك، بعد كل نهاية يقولك: فسّر النتيجة بيانياً. وفي أغلب الأحيان، الجواب هو: مقارب.
ثلاث مقاربات، الوضع النسبي، والمماس: نشوفوهم كامل على دالة وحدة.
f تاع x يساوي اثنين x زائد واحد، ناقص اثنين على x زائد واحد. معرّفة كي x يختلف على ناقص واحد.
كي x يقرّب لناقص واحد من اليمين، المقام يقرّب للصفر، و f تهبط لناقص ما لانهاية. نهاية لا نهائية عند عدد: مقارب عمودي، معادلتو x يساوي ناقص واحد.
ولو النهاية عند ما لانهاية عدد، كيما ثلاثة، المقارب أفقي: y يساوي ثلاثة. بصح هنا f تروح لزائد ما لانهاية، إذن ماكانش أفقي.
نجرّبو المائل: نحسبو f تاع x ناقص، اثنين x زائد واحد. يبقى ناقص اثنين على x زائد واحد، وهذا يروح للصفر. إذن y يساوي اثنين x زائد واحد مقارب مائل: كل ما نبعدو، المنحنى يلصق فيه.
والوضع النسبي؟ نفس الفرق، نشوفو إشارتو. كي x أكبر من ناقص واحد، الفرق سالب: المنحنى تحت المقارب. وكي x أصغر من ناقص واحد، موجب: المنحنى فوقو.
وأخيراً المماس عند الصفر. الدستور: y يساوي f فتحة x صفر، ضرب x ناقص x صفر، زائد f تاع x صفر. هنا f تاع صفر ناقص واحد، و f فتحة تاع صفر أربعة. إذن y يساوي أربعة x ناقص واحد.
ردبالك: العمودي ديما x يساوي، والأفقي y يساوي. ما تخلطش بيناتهم.
الخلاصة: نهاية لا نهائية عند عدد، عمودي. عدد عند ما لانهاية، أفقي. الفرق يروح للصفر، مائل، وإشارتو هي الوضع النسبي. والمماس، ميلو f فتحة x صفر.

Reading notes:
- «اثنين x زائد واحد، ناقص اثنين على x زائد واحد»: pause at the comma, so the fraction −2/(x + 1) is heard as one block.
- «f تاع x ناقص، اثنين x زائد واحد»: the pause stands for the bracket f(x) − (2x + 1).
- f′ is read «f فتحة», as in l4.
- If it runs long, the first cut is the horizontal-asymptote sentence (37–49 s); the chips and the summary still name it.

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload (`mt_func_l4` if it goes up the same day).
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
فسّر النتيجة بيانيا 🔥 المقارب العمودي والأفقي والمائل والمماس باك رياضيات

### Description
المقاربات (عمودي، أفقي، مائل)، الوضع النسبي ومعادلة المماس لشعبة رياضيات وتقني رياضي 📚 كيفاش تفسّر النهاية بيانيا، تبيّن أن مستقيم مقارب مائل، وتدرس وضعية المنحنى بالنسبة للمقارب ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#الدوال #الباك #bac2027 #رياضيات #Shorts

Spell-check: «فسّر النتيجة بيانيا», «مقارب مائل», «الوضع النسبي», «معادلة المماس».

### Cover (thumbnail frame)
`cover.png`: the frame where the curve and Δ merge on the zoom-out (about 66 s: both asymptotes and both branches on screen, the gap readout at −0,002), with the title «فسّر النتيجة بيانياً» and «3 مقاربات + المماس». Made with (time and `--top` to set after the scene is built):
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l5/index.html 66 lessons/mt_func_l5/cover.png "فسّر النتيجة بيانياً" "3 مقاربات + المماس" --top 1150`

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
ولا تنساش: المقارب العمودي معادلتو x = …، والأفقي y = … 👀 شكون فيكم كتب y = −1 فالباك بلاصة x = −1؟ 👇

### Reply templates
- **«وكيفاش نلقى المقارب المائل إذا ماعطاوهوش؟»:** «اكتب f(x) على شكل ax + b + حاجة تروح للصفر (بالقسمة الإقليدية كيما هنا)، ولا احسب a = lim f(x)/x ومن بعد b = lim (f(x) − ax). وفالباك غالبا يعطوك المستقيم ويقولولك "بيّن" 😉».
- **«المنحنى يقدر يقطع المقارب المائل؟»:** «إيه يقدر، فمجال منتهي. باش تعرف وين، حل f(x) − (ax + b) = 0. هنا الفرق −2/(x + 1) عمرو ما يساوي صفر، إذن ما يقطعوش».
- **«f تروح لما لانهاية، إذن ديما كاين مائل؟»:** «لا 👌 كيما x² ولا √x: يروحو لما لانهاية وماعندهمش مقارب مائل. لازم الفرق مع مستقيم يروح للصفر».
- **«علاه درسنا من اليمين ومن اليسار عند −1؟»:** «على خاطر الإشارة تتبدّل: من اليمين −∞ ومن اليسار +∞. الزوج يعطيو نفس المقارب x = −1، بصح الباك يطلب الزوج».
- **Confusion:** «قولي وين حبست بالضبط: العمودي، الأفقي، المائل، الوضع النسبي ولا المماس؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_func_boss` is the unit test (no video). Next video: `mt_seq_l1` «تعريف المتتاليات وحساب حدودها» (unit 2).

## Scorecards

**YouTube at 48 h:**
- views;
- average view duration and % viewed (target ≥ 50%);
- «viewed vs swiped away» (target ≥ 60% viewed);
- subscribers gained;
- Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships):
- the share of learners who open `mt_func_l5` and start the video;
- the share who finish it;
- the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **The function:** f(x) = 2x + 1 − 2/(x + 1), defined for x ≠ −1, D_f = ℝ − {−1} ✔. As one fraction: f(x) = (2x² + 3x − 1)/(x + 1) ✔ ((2x + 1)(x + 1) − 2 = 2x² + 3x + 1 − 2).
- **At −1:** as x → −1⁺, x + 1 → 0⁺, −2/(x + 1) → −∞ and 2x + 1 → −1, so f → −∞ ✔. As x → −1⁻, x + 1 → 0⁻, −2/(x + 1) → +∞, so f → +∞ ✔. Vertical asymptote x = −1 ✔.
- **At ±∞:** 2x + 1 → ±∞ and −2/(x + 1) → 0, so lim₍ₓ→+∞₎ f = +∞ and lim₍ₓ→−∞₎ f = −∞ ✔: no horizontal asymptote ✔.
- **Oblique:** f(x) − (2x + 1) = −2/(x + 1) → 0 at +∞ and at −∞ ✔, so (Δ): y = 2x + 1 is an oblique asymptote at both ✔.
- **Gap readout:** −2/11 = −0,18 ✔; −2/101 = −0,0198 ≈ −0,02 ✔; −2/1001 = −0,001998 ≈ −0,002 ✔.
- **Relative position:** −2/(x + 1) < 0 for x > −1 ⇒ (C_f) below (Δ) on ]−1 ; +∞[ ✔; > 0 for x < −1 ⇒ above on ]−∞ ; −1[ ✔. The difference is never 0, so (C_f) never meets (Δ) ✔ (this is why «يلصق فيه» with no crossing is true here).
- **Tangent at 0:** f(0) = 1 − 2 = −1 ✔. f′(x) = 2 + 2/(x + 1)² (the derivative of −2/(x + 1) is 2/(x + 1)²) ✔, f′(0) = 2 + 2 = 4 ✔. (T): y = 4(x − 0) + (−1) = 4x − 1 ✔, and it passes through A(0 ; −1) ✔.
- **The plane:** x from −4 to 3. Sample values: f(−4) = −7 + 2/3 ≈ −6,33; f(−2) = −1; f(−1,5) = 2; f(−0,5) = −4; f(0) = −1; f(1) = 2; f(3) = 6,5. f′ > 0 on each branch, so both branches rise, consistent with the drawing ✔. Clip the branches at |y| ≈ 9 near x = −1.
- **The horizontal rule:** lim₍ₓ→±∞₎ f(x) = L (a real number) ⇒ y = L is a horizontal asymptote ✔; shown only with L = 3 and a generic sketch.
- **The trap:** a vertical line has the equation x = a, a horizontal line y = b ✔.
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses (x² − x + 2)/(x − 1) (Δ: y = x, vertical x = 1, curve above Δ on the right).
  - Question 2 uses x² − 3x at 2, question 3 uses x = 2, question 4 uses √(x² + 1) − x.
  - The video uses 2x + 1 − 2/(x + 1) (Δ: y = 2x + 1, vertical x = −1, curve below Δ on the right) and the tangent at 0.
