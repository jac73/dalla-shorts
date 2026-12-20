# Lesson video mt_func_l1: النهايات وحالات عدم التعيين (102 s)

**Status:** rendered. Video: `renders/lessons/mt_func_l1_102s.mp4`. Voice: `voice.flac` (96.8 s, the owner's recording). The times below come from the recording (`tools/align.py` with Whisper small, checked with medium).

**Where it plays:**
- **In the app:** the first lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 1 `mt_func_l1`), as the «شوف الشرح» video before the worked example. The embed stops at **98.5 s** (`end=98`), right after the summary, so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) from 98.5 to 102.5 s.

**What it covers (from the lesson in Supabase):** the hook text names 0/0, ∞−∞ and 0×∞ and the tools «التحليل والمرافقة والعامل المشترك». The lesson's 5 questions test: which form is indeterminate (7/0 and ∞+∞ as traps), 0/0 by factoring, ∞−∞ of a polynomial, ∞/∞ of a rational function, 0/0 with a root (conjugate). The worked example is √(x²+3x) − x → 3/2 at +∞.

**Examples are new on purpose:** none of the video's limits is a lesson question or the worked example, so the questions after the video stay real practice and the worked example still adds something.

## Idea brief

- **Topic:** an indeterminate form is not an answer; it means "rewrite the expression". Four forms, four tools.
- **Angle:** the mistake students make in the exam: substituting, getting 0/0 and writing «= 0».
- **Hook (0–5.6 s):** frame 0 is mid-action: the BAC card is already sliding up with lim₍ₓ→₁₎ (x² + x − 2)/(x − 1); the substitution gives a red 0/0, a hand writes «النهاية = 0» and a red ✗ lands on it.
- **Discovery:** x/x, x²/x and 2x/x all give 0/0 at 0, yet their limits are 1, 0 and 2. The same form, three answers.
- **Core takeaway:** the map *form → tool*: 0/0 polynomial → factor and cancel; ∞/∞ (and ∞−∞) polynomial → factor out the highest power; a root → the conjugate; 0×∞ → write it as one fraction.
- **Callback:** the hook's paper comes back for case 1, and the crossed «= 0 ✗» flips to «= 3 ✓».
- **Ending:** the summary table, then stop. Lesson videos end on the takeaway, not on a question (the owner's call: the lesson's own questions come right after the video in the app).

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels: BAC + topic on screen and in the voice by 3 s, the promise by about 11 s (the four chips «كاين أربع حالات، ولكل حالة طريقة»), one world that grows, chips that turn into ✓, no header strip, the thin progress bar only.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 2.8 | The BAC card «الباك · النهايات / احسب النهاية» slides up with **lim₍ₓ→₁₎ (x² + x − 2)/(x − 1)**. The substitution line (1² + 1 − 2)/(1 − 1) at 0.55, then «= 0/0» in red with a thud (1.95) | فالباك تعوّض فالنهاية وتلقى صفر على صفر. |
| 3.45 – 5.6 | A blue hand line «النهاية = 0» writes itself (3.7–4.4); a red ✗ slams on it and the card shakes (5.14) | تكتب تساوي صفر؟ غالط. |
| 5.9 – 11.5 | The paper shrinks away. A big red 0/0 and «حالة عدم تعيين» (6.6), the silent subtitle «ماشي جواب ← بدّل الكتابة» (7.9), the four chips **0/0 · ∞/∞ · ∞ − ∞ · 0 × ∞** pop along the top (8.71), «4 حالات · 4 طرق» (9.9) | هذي حالة عدم تعيين. كاين أربع حالات، ولكل حالة طريقة. |
| 11.76 – 27.0 | «علاه غير معيّنة؟». Three rows lim₍ₓ→₀₎ **x/x**, **x²/x**, **2x/x** (13.55, 14.94, 16.62); each gets a red tag «الشكل 0/0» (19.6–20.3); the tags dim, then «= 1», «= 0», «= 2» in green (22.67, 23.43, 24.17); the tags glow yellow (25.17) and «نفس الشكل ← 3 أجوبة» (26.38) | علاه غير معيّنة؟ x على x، x مربع على x، زوج x على x: عند الصفر، الثلاثة صفر على صفر. بصح النهايات: واحد، صفر، زوج. نفس الشكل، ثلاث أجوبة. |
| 27.9 – 34.7 | «⚠️ ردبالك». A real limit, **lim₍ₓ→₁₎ 7/(x − 1)**, with the red tag «الشكل 7/0» (29.23). The tag dims and a green «ماشي عدم تعيين ✓ · الفوق 7 ≠ 0» appears (30.68). The two sides: **lim₍ₓ→₁⁺₎ 7/(x − 1) = 7/0⁺ = +∞** in green (32.02) and **lim₍ₓ→₁⁻₎ 7/(x − 1) = 7/0⁻ = −∞** in red (32.6), then «النتيجة ∞، والإشارة حسب إشارة المقام» (32.85) | وردبالك: سبعة على صفر ماشي عدم تعيين، تعطي ما لا نهاية حسب الإشارة. |
| 35.04 – 49.4 | Chip ① lights. The hook's paper comes back with its crossed «= 0». Tool pill «🔧 نحلّلو ونختزلو» (37.99); the numerator lights yellow (40.04); «= lim (x − 1)(x + 2)/(x − 1)» (42.95, 44.09); the two (x − 1) are struck out in red (45.93); «= lim (x + 2) = 1 + 2 = 3» (46.97–47.81); the old line flips to **«النهاية = 3 ✓»** (47.81) | الحالة الأولى، صفر على صفر: نحلّلو ونختزلو. x مربع زائد x ناقص زوج، يساوي x ناقص واحد، ضرب x زائد زوج. نختزلو، ونعوّضو: النهاية ثلاثة. |
| 49.36 – 69.4 | Chip ①✓, ② lights. **lim₍ₓ→+∞₎ (3x² − x)/(x² + 4)** with the tag «الشكل ∞/∞» (50.62). Tool pill «🔧 نخرجو الحد الأعلى درجة» (52.79). x² pulled out on top (54.88) and bottom (57.4), struck out (59.94), «= (3 − 0)/(1 + 0) = 3» (61.68). Rule card «الدالة الناطقة عند ±∞: نهاية الحدين الأعلى درجة» (63.79) with 3x²/x² = 3 (66.1). Silent card «ونفس الطريقة لـ ∞ − ∞ (كثير حدود): x² − 5x = x²(1 − 5/x) → +∞», chip ③ glows (67.3) | الحالة الثانية، ما لا نهاية على ما لا نهاية: نخرجو الحد الأعلى درجة. ثلاثة x مربع ناقص x، على x مربع زائد أربعة: x مربع يتختزل، تبقى ثلاثة. يعني الدالة الناطقة عند ما لا نهاية، نهايتها نهاية الحدين الأعلى درجة. |
| 69.6 – 81.35 | Chip ②✓, ③ lights. **lim₍ₓ→+∞₎ (√(x² + 1) − x)**, the root glows (70.85). Tool pill «🔧 نضربو فالمرافق» (72.12). Silent tag «الشكل ∞ − ∞» (75.72). The conjugate line (76.5), the top becomes (x² + 1) − x² (77.03), «= lim 1/(√(x² + 1) + x)» (78.0), «التحت ← +∞» (78.25), «= 0» (80.04) | الحالة الثالثة، كاين جذر: نضربو فالمرافق. جذر x مربع زائد واحد، ناقص x: الفوق يولي واحد، والتحت يروح لما لا نهاية. النهاية صفر. |
| 81.54 – 93.6 | Chip ③✓, ④ lights. **lim₍ₓ→+∞₎ (1/x)(2x + 5)**, 1/x glows cyan (82.78), (2x + 5) yellow (83.5), tag «الشكل 0 × ∞» (83.75). Tool pill «🔧 نكتبوها كسر» (85.02). «= lim (2x + 5)/x» (86.35), «= lim (2 + 5/x)» (89.36–90.63), «= 2» (92.34) | الحالة الرابعة، صفر ضرب ما لا نهاية: نكتبوها كسر. واحد على x، ضرب زوج x زائد خمسة، يولي زوج زائد خمسة على x: النهاية زوج. |
| 93.83 – 98.5 | All chips ✓. The summary table, one row at a time: **0/0 → نحلّلو ونختزلو · ∞/∞, ∞ − ∞ → نخرجو الحد الأعلى درجة · √ → نضربو فالمرافق · 0 × ∞ → نكتبوها كسر**. The forms column glows cyan (94.99), the tools column yellow (96.04) | الخلاصة: شوف الشكل، وختار الطريقة. |
| 98.5 – 102.5 | *(YouTube only: the app embed ends at 98.5 s)* End card «📚 النهايات وحالات عدم التعيين / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (صفر على صفر, غالط, عدم تعيين, ثلاث أجوبة, نحلّلو, الحد الأعلى درجة, المرافق, كسر), `[c]` cyan for the expressions. Colour code: red = the indeterminate form / the wrong answer, cyan = the conjugate and the forms, yellow = what is pulled out or highlighted, green = the limit.

## Voiceover (as recorded)

فالباك تعوّض فالنهاية وتلقى صفر على صفر. تكتب تساوي صفر؟ غالط.
هذي حالة عدم تعيين. كاين أربع حالات، ولكل حالة طريقة.
علاه غير معيّنة؟ x على x، x مربع على x، زوج x على x: عند الصفر، الثلاثة صفر على صفر. بصح النهايات: واحد، صفر، زوج. نفس الشكل، ثلاث أجوبة.
وردبالك: سبعة على صفر ماشي عدم تعيين، تعطي ما لا نهاية حسب الإشارة.
الحالة الأولى، صفر على صفر: نحلّلو ونختزلو. x مربع زائد x ناقص زوج، يساوي x ناقص واحد، ضرب x زائد زوج. نختزلو، ونعوّضو: النهاية ثلاثة.
الحالة الثانية، ما لا نهاية على ما لا نهاية: نخرجو الحد الأعلى درجة. ثلاثة x مربع ناقص x، على x مربع زائد أربعة: x مربع يتختزل، تبقى ثلاثة. يعني الدالة الناطقة عند ما لا نهاية، نهايتها نهاية الحدين الأعلى درجة.
الحالة الثالثة، كاين جذر: نضربو فالمرافق. جذر x مربع زائد واحد، ناقص x: الفوق يولي واحد، والتحت يروح لما لا نهاية. النهاية صفر.
الحالة الرابعة، صفر ضرب ما لا نهاية: نكتبوها كسر. واحد على x، ضرب زوج x زائد خمسة، يولي زوج زائد خمسة على x: النهاية زوج.
الخلاصة: شوف الشكل، وختار الطريقة.

Two phrases of the draft were not recorded, and the screen carries them instead: «ماشي جواب، معناها بدّل الكتابة» (the subtitle at 7.9 s) and «ما لا نهاية ناقص ما لا نهاية» in case 3 (the tag at 75.72 s).

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time. YouTube is a separate channel, so the 6 h spacing only concerns other YouTube uploads.
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
حالات عدم التعيين في النهايات: 4 حالات و4 طرق 🔥 باك رياضيات

### Description
النهايات وحالات عدم التعيين (0/0، ∞/∞، ∞−∞، 0×∞) لشعبة رياضيات وتقني رياضي 📚 التحليل والاختزال، العامل المشترك (الحد الأعلى درجة)، المرافق، والكتابة على شكل كسر ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#النهايات #الباك #bac2027 #رياضيات #Shorts

Spell-check: «حالات عدم التعيين», «النهايات», «المرافق».

### Cover (thumbnail frame)
`cover.png`: the hook at 2.6 s (the substitution and the red 0/0) with the title «0/0 = 0 ؟ / حالات عدم التعيين». Made with `CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l1/index.html 2.6 lessons/mt_func_l1/cover.png "⁦0/0 = 0⁩ ؟" "حالات عدم التعيين"`.

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
وانت، واش من حالة تحبسك أكثر؟ 1، 2، 3 ولا 4؟ 👇

### Reply templates
- **«علاه 7/0 ماشي عدم تعيين؟»:** «لأن الفوق ماشي صفر 😉 عدد على حاجة تروح لصفر يعطي ما لا نهاية، تبقى غير الإشارة: تدرسها من اليمين ومن اليسار».
- **«والقاعدة تاع الحدين الأعلى درجة نكتبها فالباك؟»:** «إيه، للدالة الناطقة (كثير حدود على كثير حدود) عند ±∞ برك. فالجذور ولا x → عدد، ما تنفعش».
- **Confusion:** «قولي وين حبست بالضبط: الحالة الأولى، الثانية، الثالثة ولا الرابعة؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_func_l2` «مبرهنة الحصر والنهاية الشهيرة sin(x)/x».

## Scorecards

**YouTube at 48 h:** views, average view duration and % viewed (target ≥ 50% for a 1:42 Short), «viewed vs swiped away» (target ≥ 60% viewed), subscribers gained, Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships): the share of learners who open `mt_func_l1` and start the video, the share who finish it, and the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **Hook:** at x = 1, x² + x − 2 = 1 + 1 − 2 = 0 and x − 1 = 0 → 0/0 ✔. (x − 1)(x + 2) = x² + 2x − x − 2 = x² + x − 2 ✔. For x ≠ 1 the quotient is x + 2 → 3 ✔.
- **Discovery (x → 0):** x/x = 1 for x ≠ 0 → 1; x²/x = x → 0; 2x/x = 2 → 2. Each gives 0/0 by substitution ✔.
- **The 7/0 trap:** for x → 1⁺, x − 1 > 0 and → 0, so 7/(x − 1) → +∞; for x → 1⁻, x − 1 < 0 and → 0, so 7/(x − 1) → −∞ ✔. In general a/0 with a ≠ 0 gives ±∞, with the sign set by the signs of a and of the denominator ✔. (A first version showed a bare «7/0 → ±∞» with no limit; the owner found it made no sense, so it became this concrete one-sided limit, and the silent (+∞) + (+∞) card was dropped.) The four indeterminate forms are 0/0, ∞/∞, ∞ − ∞, 0 × ∞ (the same list as the lesson's first question) ✔.
- **Case 2:** at +∞, (3x² − x)/(x² + 4) = x²(3 − 1/x) / [x²(1 + 4/x²)] = (3 − 1/x)/(1 + 4/x²) → (3 − 0)/(1 + 0) = 3 ✔. Highest-degree rule: 3x²/x² = 3 ✔ (valid for rational functions at ±∞ only; the voice says «الدالة الناطقة عند ما لا نهاية»). Silent card: x² − 5x = x²(1 − 5/x), x² → +∞ and 1 − 5/x → 1 → +∞ ✔.
- **Case 3:** at +∞, √(x² + 1) → +∞ and x → +∞: ∞ − ∞ ✔. (√(x² + 1) − x)(√(x² + 1) + x) = (x² + 1) − x² = 1, so the expression = 1/(√(x² + 1) + x), and the denominator → +∞ → 0 ✔. (Different from the lesson's worked example √(x² + 3x) − x → 3/2.)
- **Case 4:** at +∞, 1/x → 0 and 2x + 5 → +∞: 0 × ∞ ✔. (1/x)(2x + 5) = (2x + 5)/x = 2 + 5/x → 2 ✔.
- **No overlap with the lesson's questions:** they use (x² − 9)/(x − 3) → 6, x³ − 100x² → +∞, (2x² + x)/(5x² − 3) → 2/5, (√(x + 9) − 3)/x → 1/6; the video uses none of these.
