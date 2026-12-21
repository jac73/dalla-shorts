# Lesson video mt_func_l5: المماس والمقاربات (عمودي، أفقي، مائل) والوضع النسبي (113 s)

**Status:** rendered. Video: `renders/lessons/mt_func_l5_113s.mp4`. Voice: `voice.flac` (107.2 s, the owner's recording, WAV → FLAC). The times below come from the recording: `tools/align.py` (57 segments, Whisper small) plus silencedetect at −30 dB / 0.06 s for the word pins.

**Where it plays:**
- **In the app:** the fifth lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 5 `mt_func_l5`, a practice lesson, the last one before the unit test `mt_func_boss`), as the «شوف الشرح» video before the worked example. The embed stops at **109.2 s** (`end=109`), 2.1 s after the voice, while the summary is still on screen, so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) from 109.2 to 113.2 s.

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
- **One world that grows:** one plane, with the five cases as chips. Every step adds one line to the plane:
  - the dashed vertical x = −1 drops in as f dives;
  - a small inset shows a generic horizontal asymptote y = 3, then gets a ✗ (this curve climbs to +∞);
  - the oblique y = 2x + 1 draws itself, and the gap between curve and line shrinks to nothing far away;
  - the gap turns into coloured strips: red below on the right, green above on the left;
  - the tangent at (0 ; −1) snaps on.
- **Hook (0–4 s):** frame 0 is mid-action: the BAC sheet is already sliding up with the function and its three questions; «فسّر النتيجة بيانياً» is highlighted and a red «؟» lands on it with a thud.
- **Discovery:** a zoom-out shows the curve and the line y = 2x + 1 merging far away, with a live readout of the gap: x = 10 → −0,182, x = 100 → −0,020, x = 1000 → −0,002.
- **Core takeaway:** a lookup of three lines (finite point and infinite limit → vertical; infinity and finite limit → horizontal; difference → 0 → oblique), and the sign of that same difference is the relative position.
- **Callbacks:**
  - The gap readout of the oblique step is the expression whose sign gives the relative position.
  - The five chips (عمودي · أفقي · مائل · الوضع النسبي · المماس) are the steps and the five lines of the summary.
- **Ending:** the summary in five lines (the three asymptotes, the relative position, the tangent formula), then stop. Lesson videos end on the takeaway, not on a question: the lesson's own questions come right after the video in the app.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s («فالباك، بعد كل نهاية يقولك: فسّر النتيجة بيانياً»).
  - The promise by about 8 s («ارواح نشوفو الحالات كامل، في مثال واحد وفأقل من دقيقتين», with the five chips).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 3.6 | The BAC sheet «الباك · الدوال / التمرين 2» slides up (already moving at frame 0): **f(x) = 2x + 1 − 2/(x + 1)** on ℝ − {−1}, then the three questions: 1) نهايتي f عند −1 ثم **فسّر النتيجة بيانياً**، 2) (Δ): y = 2x + 1 مقارب مائل والوضع النسبي، 3) المماس (T) عند x₀ = 0. «فسّر النتيجة بيانياً» is highlighted (2.15); a red **«؟»** lands on the sheet with a thud (2.6) | فالباك، بعد كل نهاية يقولك: فسّر النتيجة بيانياً. |
| 4.2 – 8.9 | The sheet flies off. Five chips pop: **عمودي · أفقي · مائل · الوضع النسبي · المماس** (4.85–6.25). Pill «⏱ مثال واحد · أقل من دقيقتين» (6.76) | ارواح نشوفو الحالات كامل، في مثال واحد وفأقل من دقيقتين. |
| 8.2 – 17.6 | The axes draw. Card **f(x) = 2x + 1** (9.25) **− 2/(x + 1)** (12.64); a pen draws the left branch, then the right one (9.4–13.9), tagged (C_f). **D_f = ℝ − {−1}** (14.79), a ring on −1 on the x-axis (16.38) | f تاع x يساوي اثنين x زائد واحد، ناقص اثنين على x زائد واحد. معرّفة كي x يختلف على ناقص واحد. |
| 17.7 – 29.7 | Chip عمودي lights. A dot rides the right branch toward −1 (17.73–23.3). Card **x + 1 → 0⁺** (20.08) **⇒ lim₍ₓ→₋₁, ₓ>₋₁₎ f(x) = −∞** (21.6), a red arrow «−∞» at the bottom. «نهاية ∞ عند عدد» (24.18); the dashed cyan line **x = −1** drops in with a thud, «⇐ مقارب عمودي x = −1» (25.93); the line's label (27.93). Silent: a dot climbs the left branch, **lim₍ₓ→₋₁, ₓ<₋₁₎ f(x) = +∞** and a green «+∞» (28.3). Chip ✓ (29.5) | كي x يقرّب لناقص واحد من اليمين، المقام يقرّب للصفر، و f تهبط لناقص ما لانهاية. نهاية لا نهائية عند عدد: مقارب عمودي، معادلتو x يساوي ناقص واحد. |
| 29.9 – 40.9 | Chip أفقي lights. An inset «أفقي» in the empty top-left corner: a generic curve (no formula) flattens onto a dashed **y = 3** (32.17). Card «لو lim₍ₓ→∞₎ f(x) = 3» (32.17) «⇐ مقارب أفقي» (33.21) «y = 3» (34.80). «بصح هنا» dims the inset (36.58); a dot runs up our right branch to «+∞» and the card adds «هنا: lim₍ₓ→+∞₎ f(x) = +∞» (37.59). A red ✗ on the inset and «ماكانش أفقي ✗» (39.38); the chip turns red ✗ (40.3) | ولو النهاية عند ما لانهاية عدد، كيما ثلاثة، المقارب أفقي: y يساوي ثلاثة. بصح هنا f تروح لزائد ما لانهاية، إذن ماكانش أفقي. |
| 41.1 – 56.5 | Chip مائل lights. The dashed line **(Δ)** draws itself left to right (41.08–42.1). Card **f(x) − (2x + 1)** (42.32) **= −2/(x + 1)** (46.76), **lim₍ₓ→±∞₎ (−2/(x + 1)) = 0 ✓** (48.44). The view zooms out while a dot runs along (C_f) to x = 1000, with a live readout «x = … · الفرق = …» (x = 10 → −0,182, x = 100 → −0,020, x = 1000 → −0,002) (48.6–55.6): far away the curve and (Δ) merge. «⇐ (Δ): y = 2x + 1 مقارب مائل ✓» (51.21). Zoom back in (55.75–56.45). Chip ✓ | نجرّبو المائل: نحسبو f تاع x ناقص، اثنين x زائد واحد. يبقى ناقص اثنين على x زائد واحد، وهذا يروح للصفر. إذن y يساوي اثنين x زائد واحد مقارب مائل: كل ما نبعدو، المنحنى يلصق فيه. |
| 56.4 – 69.1 | Chip الوضع النسبي lights. Card **f(x) − (2x + 1) = −2/(x + 1)** (57.88), glowing at «إشارتو» (58.81). «x > −1 :» (60.68) «الفرق سالب» (61.99): the gap on the right fills red with hatching; «⇐ (C_f) تحت (Δ)» and the label «تحت (Δ)» on the plane (63.08). «x < −1 :» (65.4) «الفرق موجب» (66.59): the gap on the left fills green; «⇐ (C_f) فوق (Δ)» and «فوق (Δ)» (67.36). Chip ✓ (68.4) | والوضع النسبي؟ نفس الفرق، نشوفو إشارتو. كي x أكبر من ناقص واحد، الفرق سالب: المنحنى تحت المقارب. وكي x أصغر من ناقص واحد، موجب: المنحنى فوقو. |
| 69.3 – 85.6 | Chip المماس lights. Point **A(0 ; −1)** (70.10). The card builds **y = f′(x₀)** (72.9, 73.82) **(x − x₀)** (75.75) **+ f(x₀)** (77.70); **f(0) = −1** (79.23); silent **f′(x) = 2 + 2/(x + 1)²** (80.1); **f′(0) = 4** (81.25); **⇒ (T): y = 4x − 1** and the tangent grows from A, labelled (83.21). Chip ✓ | وأخيراً المماس عند الصفر. الدستور: y يساوي f فتحة x صفر، ضرب x ناقص x صفر، زائد f تاع x صفر. هنا f تاع صفر ناقص واحد، و f فتحة تاع صفر أربعة. إذن y يساوي أربعة x ناقص واحد. |
| 86.0 – 92.4 | Pill «⚠️ ردبالك: x = … ولا y = …؟». The vertical asymptote glows, «x = −1 ✓» (87.8) and a struck-out red «y = −1 ✗» (88.3) on the plane and in the card. The inset «أفقي · y = 3» comes back (88.83), «الأفقي ← y = 3 ✓» (89.87). The card glows green at «ما تخلطش» (91.17) | ردبالك: العمودي ديما x يساوي، والأفقي y يساوي. ما تخلطش بيناتهم. |
| 92.3 – 109.2 | The plane fades; the summary «الخلاصة», one line per phrase: **① lim₍ₓ→a₎ f = ±∞ ⇐ عمودي x = a** (93.66, «عمودي» glows at 95.35) · **② lim₍ₓ→±∞₎ f = L ⇐ أفقي y = L** (96.33 / 97.82) · **③ f(x) − (ax + b) → 0 ⇐ مائل y = ax + b** (98.93 / 100.29) · **④ إشارة الفرق ⇐ الوضع النسبي** (101.02) · **⑤ (T): y = f′(x₀)(x − x₀) + f(x₀)** (103.05), f′(x₀) glowing at «f فتحة x صفر» (105.17). Held 2.1 s after the voice | الخلاصة: نهاية لا نهائية عند عدد، عمودي. عدد عند ما لانهاية، أفقي. الفرق يروح للصفر، مائل، وإشارتو هي الوضع النسبي. والمماس، ميلو f فتحة x صفر. |
| 109.2 – 113.2 | *(YouTube only: the app embed ends at 109.2 s)* End card «📚 المماس والمقاربات / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (فسّر النتيجة بيانياً, الحالات كامل, واحد, دقيقتين, اليمين, للصفر, تهبط, نهاية لا نهائية, عمودي, أفقي, ماكانش, المائل, يلصق, الوضع النسبي, سالب, تحت, موجب, فوقو, المماس, ردبالك, تخلطش), `[c]` cyan for the expressions.

Colour code:
- yellow = the curve of f and what is highlighted;
- cyan = the asymptotes (dashed) and the tangent (solid);
- green = what is proved, the curve above (Δ), +∞ from the left;
- red = the «؟», what is ruled out, the curve below (Δ), −∞.

## Voiceover (as recorded)

فالباك، بعد كل نهاية يقولك: فسّر النتيجة بيانياً.
ارواح نشوفو الحالات كامل، في مثال واحد وفأقل من دقيقتين.
f تاع x يساوي اثنين x زائد واحد، ناقص اثنين على x زائد واحد. معرّفة كي x يختلف على ناقص واحد.
كي x يقرّب لناقص واحد من اليمين، المقام يقرّب للصفر، و f تهبط لناقص ما لانهاية. نهاية لا نهائية عند عدد: مقارب عمودي، معادلتو x يساوي ناقص واحد.
ولو النهاية عند ما لانهاية عدد، كيما ثلاثة، المقارب أفقي: y يساوي ثلاثة. بصح هنا f تروح لزائد ما لانهاية، إذن ماكانش أفقي.
نجرّبو المائل: نحسبو f تاع x ناقص، اثنين x زائد واحد. يبقى ناقص اثنين على x زائد واحد، وهذا يروح للصفر. إذن y يساوي اثنين x زائد واحد مقارب مائل: كل ما نبعدو، المنحنى يلصق فيه.
والوضع النسبي؟ نفس الفرق، نشوفو إشارتو. كي x أكبر من ناقص واحد، الفرق سالب: المنحنى تحت المقارب. وكي x أصغر من ناقص واحد، موجب: المنحنى فوقو.
وأخيراً المماس عند الصفر. الدستور: y يساوي f فتحة x صفر، ضرب x ناقص x صفر، زائد f تاع x صفر. هنا f تاع صفر ناقص واحد، و f فتحة تاع صفر أربعة. إذن y يساوي أربعة x ناقص واحد.
ردبالك: العمودي ديما x يساوي، والأفقي y يساوي. ما تخلطش بيناتهم.
الخلاصة: نهاية لا نهائية عند عدد، عمودي. عدد عند ما لانهاية، أفقي. الفرق يروح للصفر، مائل، وإشارتو هي الوضع النسبي. والمماس، ميلو f فتحة x صفر.

The owner changed the opening: the first line stops at «فسّر النتيجة بيانياً» (no «الجواب هو: مقارب»), and the promise became «ارواح نشوفو الحالات كامل، في مثال واحد وفأقل من دقيقتين». The scene follows: no early asymptote in the hook, a «؟» instead, and a pill «مثال واحد · أقل من دقيقتين». The YouTube file is 1 min 53 s, so «أقل من دقيقتين» holds.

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
`cover.png`: the relative-position frame (67.8 s: both branches, both asymptotes, the gap filled green above and red below with «فوق (Δ)» and «تحت (Δ)»), with the title «فسّر النتيجة بيانياً» and «3 مقاربات + المماس». Made with:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l5/index.html 67.8 lessons/mt_func_l5/cover.png "فسّر النتيجة بيانياً" "3 مقاربات + المماس" --top 1150`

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
- **Gap readout** (3 decimals on screen): −2/11 = −0,1818… → −0,182 ✔; −2/101 = −0,0198… → −0,020 ✔; −2/1001 = −0,001998… → −0,002 ✔.
- **Relative position:** −2/(x + 1) < 0 for x > −1 ⇒ (C_f) below (Δ) on ]−1 ; +∞[ ✔; > 0 for x < −1 ⇒ above on ]−∞ ; −1[ ✔. The difference is never 0, so (C_f) never meets (Δ) ✔ (this is why «يلصق فيه» with no crossing is true here).
- **Tangent at 0:** f(0) = 1 − 2 = −1 ✔. f′(x) = 2 + 2/(x + 1)² (the derivative of −2/(x + 1) is 2/(x + 1)²) ✔, f′(0) = 2 + 2 = 4 ✔. (T): y = 4(x − 0) + (−1) = 4x − 1 ✔, and it passes through A(0 ; −1) ✔.
- **The plane:** x from −4.5 to 3.5, y from −9 to 9. Sample values: f(−4) = −7 + 2/3 ≈ −6,33; f(−2) = −1; f(−1,5) = 2; f(−0,5) = −4; f(0) = −1; f(1) = 2; f(3) = 6,5. f′ > 0 on each branch, so both branches rise, consistent with the drawing ✔. f(3.5) = 8 − 0,44 ≈ 7,56 and f(−4.5) = −8 + 0,57 ≈ −7,43 fit in the window; the branches leave it near x = −1 ✔. The inset's curve is a generic 3 − 3/(1 + 1,2u), drawn without a formula, increasing to 3 ✔.
- **The horizontal rule:** lim₍ₓ→±∞₎ f(x) = L (a real number) ⇒ y = L is a horizontal asymptote ✔; shown only with L = 3 and a generic sketch.
- **The trap:** a vertical line has the equation x = a, a horizontal line y = b ✔.
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses (x² − x + 2)/(x − 1) (Δ: y = x, vertical x = 1, curve above Δ on the right).
  - Question 2 uses x² − 3x at 2, question 3 uses x = 2, question 4 uses √(x² + 1) − x.
  - The video uses 2x + 1 − 2/(x + 1) (Δ: y = 2x + 1, vertical x = −1, curve below Δ on the right) and the tangent at 0.
