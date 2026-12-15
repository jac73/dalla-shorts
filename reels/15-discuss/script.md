# Reel 15: ترسم المنحنى مرة… وتجاوب على المناقشة البيانية (117s)

Built on **reel 10's model** (تمرين الدوال) and **reel 05's model** (نقطة الدوران):
- From reel 10: the BAC-sheet hook, the checklist of chips along the top (yellow while it's being answered, then a green ✓), one plane built piece by piece with dashed sketch pieces and yellow arrows, the variation table and KaTeX cards revealed in parts at the bottom.
- From reel 05: the glowing yellow line y = m with its «m» tag, the green intersection dots, the live counter pill «عدد الحلول: N» (red 0 / yellow 1 / green 2), and the quiz card with numbered options, «جاوب في الكومنتار 👇» and the app footer.

The voiceover is `voice.flac` (113.8s, Darija, supplied by the user as a 24 kHz WAV and converted to FLAC). The scene is timed to it:
- `tools/align.py` (ffmpeg pauses + Whisper small via sherpa-onnx from GitHub, no Hugging Face) gave the speech segments.
- A second pass at −30 dB / 0.06 s split them into sub-phrases, with Whisper on each one, to pin key words («ترسم», «يناقشولك», «المجال», «لمالانهاية», «يطلع», «يهبط», «تقاطع», «y = m», «x²», «صغرى», «3»…).
- The text is the user's script, and the times come from Whisper.
- The voice ends at 113.6s. The quiz card holds until 117s (options at 113.75, «جاوب في الكومنتار» at 114.35, footer at 114.9).

No header strip: only the progress bar, with the captions at the top. The last card has the app footer.

**One world that grows:**
1. A BAC sheet: f(x) = x²/(x − 1) with 6 questions. «أنشئ المنحنى (C_f)» lights yellow, «ناقش بيانياً» cyan, and f(x) = m and m glow red.
2. The secret: the finished curve flashes once with «✏️ ترسمو مرة وحدة», and three questions hang off it (اتجاه التغيّر؟، إشارة f(x)؟، عدد حلول f(x)=m؟), each getting a ✓.
3. «⏪ نبنيوه خطوة بخطوة»: the curve erases and the 6 chips pop in (المجال، النهايات، التغيرات، النقاط، الرسم، المناقشة).
4. A guessed wobbly shape is struck through ✗. The rule: «كل معلومة 📋 ← ✏️ حاجة في الرسم».
5. ① to ④ each add pieces to the same plane: the forbidden line x = 1, the four ends and both asymptotes, the variation table with green/red sketch pieces, max 0 and min 4, O(0 ; 0) and the tangent (T) at A.
6. ⑤ All the pieces gather, a table of values drops dots, chevrons show the direction, and the real curve draws through everything.
7. ⑥ The discussion: f(x) = m, «عدد الحلول = ؟», the line (D_m): y = m, «= عدد نقاط تقاطع (C_f) و (D_m)», and a sweep of the line with the live counter (2 → 1 → 0 → 1 → 2).
8. The test on x²: the card morphs, the view zooms, the parabola draws, and the three cases fill a summary card.
9. «لاحظ!»: «x² = m ⇒ x = ±√m» is struck through, then «📈 غير المنحنى ✓».
10. The quiz, then the footer.

## Timed voiceover and visuals

| Time | Voiceover | On screen |
|---|---|---|
| 0.00 – 3.34 | في الباك يقدرو يعطوك دالة ويطلبو منك ترسم منحناها، | Frame 0 is mid-action: the BAC sheet «التمرين الثاني: الدوال العددية (07 نقاط)» slides up, with f(x) = x²/(x − 1) on ℝ − {1} and 6 questions. 😰 pops. On «ترسم», «أنشئ المنحنى (C_f)» is highlighted yellow |
| 3.91 – 9.05 | ومن بعد يناقشولك عدد حلول المعادلة f(x)=m حسب قيم m. | On «يناقشولك», «ناقش بيانياً» is highlighted cyan. f(x) = m glows red on «f(x)=m», then m glows on «قيم m» |
| 9.88 – 10.21 | والسر؟ | 🔑 pops. The sheet folds away, the plane draws in and the formula card f(x) = x²/(x − 1) moves to the top left |
| 10.89 – 14.53 | المنحنى اللي ترسمو مرة، تقدر تستعملو باش تجاوب على مجموعة أسئلة! | The finished curve flashes in, with «✏️ ترسمو مرة وحدة». Three bubbles hang off the curve: «📈 اتجاه التغيّر؟», «± إشارة f(x)؟», «🔢 عدد حلول f(x)=m؟». All three get a green ✓ |
| 15.38 – 15.86 | شوف كيفاش: | «⏪ نبنيوه خطوة بخطوة». The curve erases and the 6 chips pop in along the top |
| 17.00 – 19.72 | باش ترسم منحنى دالة، ما تبداش تخمّم في شكله. | A dashed wobbly guess draws itself across the plane next to a 🤔, with the pill «🤔 تخمّن الشكل». The pill gets struck through ✗ and the guess fades |
| 20.45 – 23.87 | لازم كل معلومة في دراسة الدالة تتحوّل لحاجة في الرسم. | The pill «كل معلومة 📋 ← ✏️ حاجة في الرسم». Chips ① to ④ pulse cyan in turn on «كل معلومة», then ⑤ on «في الرسم» |
| 24.68 – 27.98 | واحد: المجال، تعرف وين الدالة موجودة. | ① lights up. The card shows x − 1 ≠ 0 ⟺ x ≠ 1 (red), then D_f = ]−∞ ; 1[ ∪ ]1 ; +∞[. A red forbidden line «🚫 x = 1» appears on the plane. ① turns green ✓ |
| 28.95 – 31.14 | زوج: النهايات والمقاربات، | ② lights up |
| 31.91 – 37.05 | تعرف كيفاش يتصرف المنحنى كي x تروح لمالانهاية ولا تقرب لقيمة ممنوعة. | Four «؟» marks at the ends. On «لمالانهاية», the limits card (−∞ at −∞, +∞ at +∞), dashed end pieces with yellow arrows and the −∞ / +∞ labels. Then f(x) − (x + 1) → 0 ⇒ (Δ): y = x + 1, drawn dashed yellow, labelled «مقارب مائل». On «تقرب» and «لقيمة», the pieces near x = 1 shoot down (1⁻) and up (1⁺), and x = 1 turns into the dashed vertical asymptote «مقارب عمودي» |
| 37.97 – 45.39 | ثلاثة: المشتقة وجدول التغيّرات، تعرف وين المنحنى يطلع، وين يهبط، ووين عندو قيمة عظمى ولا صغرى. | ③ lights up. The card shows f′(x) = x(x − 2)/(x − 1)², then the variation table builds (double bar at 1): f′ is + 0 − ‖ − 0 +. On «يطلع», the green rising arrows and the increasing sketch pieces. On «يهبط», the red falling ones. On «قيمة», the tags «قيمة عظمى 0» at (0 ; 0) and «قيمة صغرى 4» at (2 ; 4) |
| 46.30 – 52.40 | أربعة: تحدّد النقاط المهمة، كيما تقاطع المنحنى مع المحاور والمماس إذا كان معطى. | ④ lights up. The card «📍 النقاط المهمة»: f(0) = 0 ; f(x) = 0 ⟺ x = 0, so the curve cuts both axes at O(0 ; 0) only. On «والمماس», (T): y = ¾x + ¼, «المماس عند A(−1 ; −½)», and the white tangent line through A |
| 53.48 – 59.62 | درك تجمع هاذ المعلومات، تحط النقاط وتحترم اتجاه التغيّر، وهكذا ترسم المنحنى. | ⑤ lights up. The pieces gather. On «تحط النقاط», a table of values (x = −2, −1, 0, ½, 3/2, 2, 3, 4) drops its dots onto the plane. On «اتجاه», chevrons run along the pieces. On «ترسم», the real curve (C_f) draws itself in bold cyan through all of it, and the pill «(Δ) + x = 1 + (T) + (C_f) ✓» |
| 60.46 – 63.56 | بصح هنا تبدأ المناقشة البيانية! مثلاً، | ⑥ «المناقشة» lights up. The construction marks fade and the asymptotes dim, leaving the curve |
| 64.00 – 67.79 | عندك المعادلة f(x)=m. كيفاش تعرف عدد حلولها؟ | The card shows f(x) = m, then «عدد الحلول = ؟» |
| 68.63 – 72.33 | بكل بساطة، ترسم المستقيم الأفقي y=m، | The glowing yellow line draws across the plane, with its «m» tag, then the label «(D_m): y = m» |
| 73.04 – 75.25 | وتشوف شحال من مرة يقطع منحنى الدالة. | The card adds «= عدد نقاط تقاطع (C_f) و (D_m)». The line sweeps up: m = −2 (2 green dots), m = 0 (1), m = 2 (0), m = 4 (1), m = 6 (2), with the live counter «عدد الحلول: N» |
| 76.06 – 78.28 | نجرّبو على الدالة f(x)=x²: | The formula card's x²/(x − 1) is struck red and turns into f(x) = x². The view zooms and the old curve fades as the parabola draws |
| 79.15 – 84.51 | كي تكون m أصغر من الصفر، ما كاين حتى تقاطع، يعني ما كاين حتى حل. | The line drops to m = −1.5 with the tag «m < 0». A red dashed gap arrow ✗ shows that it misses the curve. The counter shows 0 (red). The summary card's first row: «m < 0 : ما كاين حتى حل 0» |
| 85.31 – 90.25 | كي تكون m تساوي الصفر، يمسّ المنحنى في نقطة وحدة، يعني حل واحد. | The line rises to m = 0 («m = 0»). It touches the parabola at O: one green dot, the counter shows 1 (yellow). Second row: «m = 0 : حل واحد: x = 0 1» |
| 90.80 – 97.35 | وكي تكون m أكبر من الصفر، يقطع المنحنى في زوج نقاط، يعني زوج حلول. | The line rises to m = 3 («m > 0»). Two green dots, with dashed drops to x₁ and x₂ on the x-axis. The counter shows 2 (green). Third row: «m > 0 : زوج حلول: x₁ و x₂ 2» |
| 97.93 – 101.59 | لاحظ! ما حلّيناش المعادلة، غير استعملنا المنحنى! | «👀 لاحظ!» pops. The pill «✍️ x² = m ⇒ x = ±√m» gets struck through ✗, then «📈 غير المنحنى ✓» |
| 101.91 – 106.97 | درك نختبرك: إذا كانت الدالة عندها قيمة صغرى تساوي 3، | The quiz card «درك نختبرك 🔥»: «الدالة f عندها قيمة صغرى تساوي 3», with a small graph whose lowest point (yellow dot) sits on the dashed line y = 3 |
| 108.01 – 113.60 | شحال يكون عدد حلول f(x)=m كي m تكون أصغر من 3؟ | «شحال من حل للمعادلة f(x) = m», then «كي m < 3؟» (red). A red line y = m slides in below y = 3 with «؟» |
| 113.75 – 117.00 | *(no voice)* | The options ① ما كاين حتى حل ② حل واحد ③ زوج حلول, then «جاوب في الكومنتار 👇», then the app footer from `templates/quiz-footer.html` (logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك», Google Play badge) |

## Voiceover (as recorded)

في الباك يقدرو يعطوك دالة ويطلبو منك ترسم منحناها، ومن بعد يناقشولك عدد حلول المعادلة f(x)=m حسب قيم m.
والسر؟ المنحنى اللي ترسمو مرة، تقدر تستعملو باش تجاوب على مجموعة أسئلة!
شوف كيفاش: باش ترسم منحنى دالة، ما تبداش تخمّم في شكله. لازم كل معلومة في دراسة الدالة تتحوّل لحاجة في الرسم.
واحد: المجال، تعرف وين الدالة موجودة.
زوج: النهايات والمقاربات، تعرف كيفاش يتصرف المنحنى كي x تروح لمالانهاية ولا تقرب لقيمة ممنوعة.
ثلاثة: المشتقة وجدول التغيّرات، تعرف وين المنحنى يطلع، وين يهبط، ووين عندو قيمة عظمى ولا صغرى.
أربعة: تحدّد النقاط المهمة، كيما تقاطع المنحنى مع المحاور والمماس إذا كان معطى.
درك تجمع هاذ المعلومات، تحط النقاط وتحترم اتجاه التغيّر، وهكذا ترسم المنحنى.
بصح هنا تبدأ المناقشة البيانية! مثلاً، عندك المعادلة f(x)=m. كيفاش تعرف عدد حلولها؟ بكل بساطة، ترسم المستقيم الأفقي y=m، وتشوف شحال من مرة يقطع منحنى الدالة.
نجرّبو على الدالة f(x)=x²: كي تكون m أصغر من الصفر، ما كاين حتى تقاطع، يعني ما كاين حتى حل. كي تكون m تساوي الصفر، يمسّ المنحنى في نقطة وحدة، يعني حل واحد. وكي تكون m أكبر من الصفر، يقطع المنحنى في زوج نقاط، يعني زوج حلول.
لاحظ! ما حلّيناش المعادلة، غير استعملنا المنحنى!
درك نختبرك: إذا كانت الدالة عندها قيمة صغرى تساوي 3، شحال يكون عدد حلول f(x)=m كي m تكون أصغر من 3؟

## TikTok / Instagram

**Caption:** ترسم المنحنى مرة وحدة… وتجاوب بيه على المناقشة البيانية 📈 ترسم y = m وتحسب نقاط التقاطع، بلا ما تحل المعادلة! | #bac #bac2027 #الباك #رياضيات #المناقشة_البيانية #bacalgerie #دالة

**Pinned comment:** اكتب رقم الجواب 1، 2 ولا 3 👇 ولي يشرح علاش يربح احترامنا 😎 الجواب الصحيح نحطوه غدوة 🔥

**Answer reply (post after a day):** الجواب الصحيح ① ما كاين حتى حل ✅ القيمة الصغرى تاع f هي 3، يعني f(x) ≥ 3 على كل المجال، والمستقيم y = m مع m < 3 راهو تحت المنحنى كامل وما يقطعوش 📉 ② يكون صحيح غير كي m = 3 (يمسّ المنحنى في النقطة الصغرى)، و③ يقدر يكون كي m > 3.

## Check: numbers and claims

**The main function** f(x) = x²/(x − 1). Every result below was checked with sympy and with exact fractions.
- **Domain:** x − 1 ≠ 0 ⟺ x ≠ 1, so D_f = ]−∞ ; 1[ ∪ ]1 ; +∞[ ✔.
- **Limits at the ends of D_f:**
  - At ±∞, f(x) behaves like x, so the limits are −∞ at −∞ and +∞ at +∞ ✔.
  - At 1⁻, the numerator → 1 and the denominator → 0⁻, so the limit is −∞. At 1⁺ it is +∞ ✔.
- **Asymptotes:**
  - f(x) − (x + 1) = [x² − (x² − 1)]/(x − 1) = 1/(x − 1) → 0 at ±∞, so (Δ): y = x + 1 is an oblique asymptote at both ends ✔.
  - x = 1 is a vertical asymptote ✔.
- **Derivative:** f′(x) = [2x(x − 1) − x²]/(x − 1)² = x(x − 2)/(x − 1)² ✔.
  - Its sign is + on ]−∞ ; 0[, − on ]0 ; 1[ and on ]1 ; 2[, + on ]2 ; +∞[. The table on screen is + 0 − ‖ − 0 + ✔.
  - Local maximum f(0) = 0 and local minimum f(2) = 4/1 = 4 ✔. Both are local extrema, as in the BAC table: f has no global extremum, since it goes to −∞ (at −∞ and at 1⁻) and to +∞ (at 1⁺ and at +∞).
- **Axes:** f(x) = 0 ⟺ x² = 0 ⟺ x = 0, and f(0) = 0. So the curve cuts both axes at O(0 ; 0) only ✔.
- **Tangent at −1:** f(−1) = 1/(−2) = −½ and f′(−1) = (−1)(−3)/(−2)² = ¾. So (T): y = ¾(x + 1) − ½ = ¾x + ¼, through A(−1 ; −½) ✔.
- **Table of values:** f(−2) = −4/3, f(−1) = −½, f(0) = 0, f(½) = −½, f(3/2) = 9/2, f(2) = 4, f(3) = 9/2, f(4) = 16/3 ✔.
- **The sweep (73–76s):** f(x) = m ⟺ x² − mx + m = 0 (x = 1 is never a root, since it would give 1 = 0). The discriminant is m² − 4m = m(m − 4).
  - m = −2: x = −1 ± √3 (≈ −2.73 and 0.73), so **2** ✔. For every m < 0 the product of the roots is m < 0, so one root is negative and one is in ]0 ; 1[, both on the left branch.
  - m = 0: x = 0 (double), so **1** ✔.
  - m = 2: the discriminant is −4 < 0, so **0** ✔ (for every m in ]0 ; 4[).
  - m = 4: x = 2 (double), so **1** ✔.
  - m = 6: x = 3 ± √3 (≈ 1.27 and 4.73, both > 1), so **2** ✔.
  - The full discussion is 2 / 1 / 0 / 1 / 2 for m < 0 / m = 0 / 0 < m < 4 / m = 4 / m > 4. The reel only shows it with the sweep: the voice does not state it.

**The example** g(x) = x² (shown as f(x) = x², as in the voice).
- x² = m: for m < 0 there is no solution, since x² ≥ 0 ✔. For m = 0 the only solution is x = 0 ✔. For m > 0 there are two, x = ±√m ✔.
- On screen m = −1.5 (0 points), m = 0 (touches at O), m = 3 (x₁ = −√3 ≈ −1.73 and x₂ = √3 ≈ 1.73) ✔.
- «ما حلّيناش المعادلة»: the struck-through line x² = m ⇒ x = ±√m is the algebra we did *not* need. It is correct for m ≥ 0; it is struck to show we skipped it, not because it's wrong.

**The quiz.**
- The voice says «قيمة صغرى تساوي 3». We read it as the minimum of f over its whole domain, which is what the quiz needs. The quiz graph shows exactly that: q(x) = 3 + ½(x − 1)²·e^{(x − 1)/4}, where (x − 1)² ≥ 0 and the exponential is > 0, so q(x) ≥ 3, with equality only at x = 1.
- If m < 3, then f(x) ≥ 3 > m for every x, so f(x) = m has **no solution**. The answer is ① ✔.
- (If «قيمة صغرى» were only a *local* minimum, the answer could change. The quiz graph makes the minimum global, and the answer reply says «على كل المجال».)

## Before rendering
- Use the app footer only (no old follow line, no header strip). `grep -rnE "تابع|id=\"hdr\"" reels/15-discuss/` finds nothing ✔.

## Render
```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/15-discuss/index.html renders/15-discuss_117s.mp4 30
```
The output is 117.0s, 1080×1920, 30 fps, voice + SFX at about −14 LUFS.
