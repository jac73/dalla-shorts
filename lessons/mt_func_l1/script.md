# Lesson video mt_func_l1: النهايات وحالات عدم التعيين (≈ 2 min)

**Status:** script, not recorded yet. Times below are estimates at about 1.9 words/s; replace them with the real ones from `tools/align.py` after recording.

**Where it plays:**
- **In the app:** the first lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 1 `mt_func_l1`), as the «شوف الشرح» video before the worked example. The embed stops at the end of the challenge reveal (`end=` ≈ 116 s), so the app footer never shows inside the app.
- **On YouTube:** the same file as a Short (≤ 3 min), with the app end card (`templates/quiz-footer.html`) in the last 4 s.

**What it covers (from the lesson in Supabase):** the hook text names 0/0, ∞−∞ and 0×∞ and the tools «التحليل والمرافقة والعامل المشترك». The lesson's 5 questions test: which form is indeterminate (7/0 and ∞+∞ as traps), 0/0 by factoring, ∞−∞ of a polynomial, ∞/∞ of a rational function, 0/0 with a root (conjugate). The worked example is √(x²+3x) − x → 3/2 at +∞.

**Examples are new on purpose:** none of the video's limits is a lesson question or the worked example, so the questions after the video stay real practice and the worked example still adds something.

## Idea brief

- **Topic:** an indeterminate form is not an answer; it means "rewrite the expression". Four forms, four tools.
- **Angle:** the mistake students make in the exam: substituting, getting 0/0 and writing «= 0», or writing «حالة عدم تعيين» and stopping.
- **Hook (0–4 s):** frame 0 is mid-action: a BAC-style limit is already being substituted, the numerator and denominator turn into 0 and 0, a hand writes «= 0» and a red ✗ slams on it.
- **Discovery:** x/x, x²/x and 2x/x all give 0/0 at 0, yet their limits are 1, 0 and 2. The same form, three answers: that is why it is called «غير معيّن».
- **Core takeaway:** the map *form → tool*: 0/0 polynomial → factor and cancel; ∞/∞ and ∞−∞ polynomial → factor out the highest power; a root → the conjugate; 0×∞ → write it as one fraction.
- **Callback:** the hook's limit comes back in tool ①, and the crossed «= 0» becomes «= 3».

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill: the viewer is already in the app.
- The challenge is answered **in the video** after a 3-second countdown: in the app nobody can read a pinned comment.
- Still applied from the reels: BAC + topic on screen and in the voice by 3 s, the promise by about 12 s (the four chips), one world that grows, chips that turn into ✓, letters for the options, no header strip, the thin progress bar only.

## Timed plan (estimates)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 5.0 | A BAC card «الباك · النهايات» already sliding up with **lim₍ₓ→₁₎ (x² + x − 2)/(x − 1)**. The 1s drop into the x's: the numerator shows «1 + 1 − 2 = 0», the denominator «1 − 1 = 0», the fraction becomes a big **0/0** (1.6). A hand writes «= 0» (3.0), a red ✗ slams on it (4.2) | فالباك تعوّض فالنهاية وتلقى صفر على صفر. تكتب تساوي صفر؟ غالط. |
| 5.0 – 12.5 | The 0/0 shrinks into the first of four chips that pop along the top: **0/0 · ∞/∞ · ∞ − ∞ · 0 × ∞**. Title under them: «حالات عدم التعيين» (yellow) | هذي حالة عدم تعيين: ماشي جواب، معناها بدّل الكتابة. كاين أربع حالات، ولكل حالة طريقة. |
| 12.5 – 26.5 | Three rows, each with lim₍ₓ→₀₎: **x/x**, **x²/x**, **2x/x**. Each row first shows «0/0» in red (one after the other), then simplifies: «= 1», «= x → 0», «= 2», the three results glow cyan. A yellow bracket groups the three «0/0»: «نفس الشكل… 3 أجوبة» | علاه غير معيّنة؟ x على x، x مربع على x، زوج x على x: عند الصفر، الثلاثة صفر على صفر. بصح النهايات: واحد، صفر، زوج. نفس الشكل، ثلاث أجوبة. |
| 26.5 – 33.0 | Two cards with a green «ماشي عدم تعيين ✓»: **7/0 → ±∞** («حسب الإشارة») and, silent, **(+∞) + (+∞) = +∞** | وردبالك: سبعة على صفر ماشي عدم تعيين، تعطي ما لا نهاية حسب الإشارة. |
| 33.0 – 46.0 | Chip ① **0/0** lights up, tag «نحلّلو ونختزلو». The hook's card comes back: x² + x − 2 = (x − 1)(x + 2) (cyan), the two (x − 1) are struck out, «x + 2» remains, «→ 1 + 2 = 3». The old «= 0 ✗» flips to **«= 3 ✓»**. Chip ① ✓ | الحالة الأولى، صفر على صفر: نحلّلو ونختزلو. x مربع زائد x ناقص زوج، يساوي x ناقص واحد، ضرب x زائد زوج. نختزلو، ونعوّضو: النهاية ثلاثة. |
| 46.0 – 66.0 | Chip ② **∞/∞** lights up, tag «نخرجو الحد الأعلى درجة». **lim₍ₓ→+∞₎ (3x² − x)/(x² + 4)**: x² is pulled out on top and bottom (yellow), they cancel, leaving (3 − 1/x)/(1 + 4/x²); 1/x and 4/x² fade to 0, «→ 3». Rule card: «دالة ناطقة عند ±∞: نهاية الحدين الأعلى درجة · 3x²/x² = 3». Silent line under it, with chip **∞ − ∞** glowing: **x² − 5x = x²(1 − 5/x) → +∞** «نفس الطريقة». Chip ② ✓ | الحالة الثانية، ما لا نهاية على ما لا نهاية: نخرجو الحد الأعلى درجة. ثلاثة x مربع ناقص x، على x مربع زائد أربعة: x مربع يتختزل، تبقى ثلاثة. يعني الدالة الناطقة عند ما لا نهاية، نهايتها نهاية الحدين الأعلى درجة. |
| 66.0 – 79.0 | Chip ③ **√** (∞ − ∞ with a root) lights up, tag «نضربو فالمرافق». **lim₍ₓ→+∞₎ (√(x² + 1) − x)**, form «∞ − ∞». Multiply and divide by √(x² + 1) + x (cyan); the top becomes (x² + 1) − x² = **1**; «1 / (√(x² + 1) + x)», the denominator grows to +∞ with an arrow, «→ 0». Chip ③ ✓ | الحالة الثالثة، كاين جذر: نضربو فالمرافق. جذر x مربع زائد واحد، ناقص x: الفوق يولي واحد، والتحت يروح لما لا نهاية. النهاية صفر. |
| 79.0 – 91.0 | Chip ④ **0 × ∞** lights up, tag «نكتبوها كسر». **lim₍ₓ→+∞₎ (1/x)(2x + 5)** = (2x + 5)/x = 2 + 5/x → **2**. Chip ④ ✓ | الحالة الرابعة، صفر ضرب ما لا نهاية: نكتبوها كسر. واحد على x، ضرب زوج x زائد خمسة، يولي زوج زائد خمسة على x: النهاية زوج. |
| 91.0 – 94.5 | All four chips ✓ fold into one summary table: **0/0 → نحلّل ونختزل · ∞/∞ و ∞ − ∞ → الحد الأعلى درجة · √ → المرافق · 0 × ∞ → كسر** | الخلاصة: شوف الشكل، وختار الطريقة. |
| 94.5 – 106.5 | Challenge card «جرّب 🔥 احسب lim₍ₓ→+∞₎ (x − √x)», options pop on each letter: **أ) 0 · ب) +∞ · ج) غير معيّنة**. Then a 3-2-1 ring countdown (103.5–106.5, no voice) | جرّب: نهاية x ناقص جذر x عند زائد ما لا نهاية. أ صفر، ب زائد ما لا نهاية، ج غير معيّنة. |
| 106.5 – 116.0 | ب lights green: x − √x = x(1 − 1/√x) → (+∞) × 1 = **+∞**. ج is struck out with the tag «الشكل غير معيّن، ماشي النهاية» | الجواب ب: نخرجو x عامل مشترك، تولي ما لا نهاية ضرب واحد. وج فخ: الشكل غير معيّن، ماشي النهاية. |
| 116.0 – 120.0 | *(YouTube only: the app embed ends at 116 s)* App footer from `templates/quiz-footer.html`: logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك», GET IT ON Google Play | |

Captions: word by word, `[k]` yellow for the key words (غالط, عدم تعيين, ثلاث أجوبة, نحلّلو, الحد الأعلى درجة, المرافق, كسر), `[c]` cyan for the rewritten expressions. Colour code: red = the indeterminate form / the wrong answer, cyan = the rewriting, yellow = what is pulled out or cancelled, green = the limit.

## Voiceover (copy-ready, math read in words)

فالباك تعوّض فالنهاية وتلقى صفر على صفر. تكتب تساوي صفر؟ غالط.
هذي حالة عدم تعيين: ماشي جواب، معناها بدّل الكتابة. كاين أربع حالات، ولكل حالة طريقة.
علاه غير معيّنة؟ x على x، x مربع على x، زوج x على x: عند الصفر، الثلاثة صفر على صفر. بصح النهايات: واحد، صفر، زوج. نفس الشكل، ثلاث أجوبة.
وردبالك: سبعة على صفر ماشي عدم تعيين، تعطي ما لا نهاية حسب الإشارة.
الحالة الأولى، صفر على صفر: نحلّلو ونختزلو. x مربع زائد x ناقص زوج، يساوي x ناقص واحد، ضرب x زائد زوج. نختزلو، ونعوّضو: النهاية ثلاثة.
الحالة الثانية، ما لا نهاية على ما لا نهاية: نخرجو الحد الأعلى درجة. ثلاثة x مربع ناقص x، على x مربع زائد أربعة: x مربع يتختزل، تبقى ثلاثة. يعني الدالة الناطقة عند ما لا نهاية، نهايتها نهاية الحدين الأعلى درجة.
الحالة الثالثة، كاين جذر: نضربو فالمرافق. جذر x مربع زائد واحد، ناقص x: الفوق يولي واحد، والتحت يروح لما لا نهاية. النهاية صفر.
الحالة الرابعة، صفر ضرب ما لا نهاية: نكتبوها كسر. واحد على x، ضرب زوج x زائد خمسة، يولي زوج زائد خمسة على x: النهاية زوج.
الخلاصة: شوف الشكل، وختار الطريقة.
جرّب: نهاية x ناقص جذر x عند زائد ما لا نهاية. أ صفر، ب زائد ما لا نهاية، ج غير معيّنة.
(pause about 3 s for the countdown)
الجواب ب: نخرجو x عامل مشترك، تولي ما لا نهاية ضرب واحد. وج فخ: الشكل غير معيّن، ماشي النهاية.

226 words: about 115–125 s at our usual 1.8–2 words/s, plus the 3 s countdown and the 4 s YouTube end card: 2:00–2:15 in all.

**Recording notes:** say «زائد ما لا نهاية» where the sign matters on screen; read the letters as «أ»، «ب»، «ج» with a short pause after each option; keep «x» as «إكس» throughout. Speak at your normal pace: if the recording runs past 2:10, cut the silent ∞ + ∞ card first, not the voice.

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time. YouTube is a separate channel, so the 6 h spacing only concerns other YouTube uploads.
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
حالات عدم التعيين في النهايات: 4 حالات و4 طرق 🔥 باك رياضيات

### Description
النهايات وحالات عدم التعيين (0/0، ∞/∞، ∞−∞، 0×∞) لشعبة رياضيات وتقني رياضي 📚 التحليل والاختزال، العامل المشترك (الحد الأعلى درجة)، المرافق، والكتابة على شكل كسر ✅ وتمرين فالأخير.
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#النهايات #الباك #bac2027 #رياضيات #Shorts

Spell-check: «حالات عدم التعيين», «النهايات», «المرافق».

### Cover (thumbnail frame)
The hook at about 3.5 s (the 0/0 with «= 0 ✗») with the title «0/0 = 0؟ ✗ / حالات عدم التعيين». Make it with `node tools/cover.js lessons/mt_func_l1/index.html 3.5 lessons/mt_func_l1/cover.png "⁦0/0 = 0⁩ ؟ ✗" "حالات عدم التعيين"`.

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
وانت، واش جاوبت فالتمرين اللي فالأخير قبل ما يبان الجواب؟ 👇

### Reply templates
- **«علاه ماشي 0؟» (under ∞ − ∞ → 0 vs x² − 5x → +∞):** «بالضبط هذا هو عدم التعيين 😉 نفس الشكل ∞ − ∞ يعطي مرة 0 ومرة +∞، لهذا لازم تبدّل الكتابة».
- **«والقاعدة تاع الحدين الأعلى درجة نكتبها فالباك؟»:** «إيه، للدالة الناطقة (كثير حدود على كثير حدود) عند ±∞ برك. فالجذور ولا x → عدد، ما تنفعش».
- **Confusion:** «قولي وين حبست بالضبط: الحالة الأولى، الثانية، الثالثة ولا الرابعة؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_func_l2` «مبرهنة الحصر والنهاية الشهيرة sin(x)/x».

## Scorecards

**YouTube at 48 h:** views, average view duration and % viewed (target ≥ 50% for a 2-min Short), «viewed vs swiped away» (target ≥ 60% viewed), subscribers gained, Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships): the share of learners who open `mt_func_l1` and start the video, the share who finish it, and the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **Hook:** at x = 1, x² + x − 2 = 1 + 1 − 2 = 0 and x − 1 = 0 → 0/0 ✔. (x − 1)(x + 2) = x² + 2x − x − 2 = x² + x − 2 ✔. For x ≠ 1 the quotient is x + 2 → 3 ✔.
- **Discovery (x → 0):** x/x = 1 for x ≠ 0 → 1; x²/x = x → 0; 2x/x = 2 → 2. Each gives 0/0 by substitution ✔.
- **Traps:** a limit of the form a/0 with a ≠ 0 is ±∞, the sign depends on the side (a sign study) ✔. (+∞) + (+∞) = +∞ ✔. The four indeterminate forms are 0/0, ∞/∞, ∞ − ∞, 0 × ∞ (the same list as the lesson's first question) ✔.
- **Tool ②:** at +∞, (3x² − x)/(x² + 4) = x²(3 − 1/x) / [x²(1 + 4/x²)] = (3 − 1/x)/(1 + 4/x²) → 3/1 = 3 ✔. Highest-degree rule: 3x²/x² = 3 ✔ (valid for rational functions at ±∞ only; said in the voice as «الدالة الناطقة عند ما لا نهاية»). x² − 5x = x²(1 − 5/x), x² → +∞ and 1 − 5/x → 1 → +∞ ✔.
- **Tool ③:** at +∞, √(x² + 1) → +∞ and x → +∞: ∞ − ∞ ✔. (√(x² + 1) − x)(√(x² + 1) + x) = x² + 1 − x² = 1, so the expression = 1/(√(x² + 1) + x), and the denominator → +∞ → 0 ✔. (Different from the lesson's worked example √(x² + 3x) − x → 3/2.)
- **Tool ④:** at +∞, 1/x → 0 and 2x + 5 → +∞: 0 × ∞ ✔. (1/x)(2x + 5) = (2x + 5)/x = 2 + 5/x → 2 ✔.
- **Challenge:** at +∞, x − √x is ∞ − ∞. For x > 0, x(1 − 1/√x) = x − x/√x = x − √x ✔; x → +∞ and 1 − 1/√x → 1, so the limit is +∞ → **ب** ✔. أ) 0 is the "∞ − ∞ = 0" mistake; ج) confuses the form with the limit.
- **No overlap with the lesson's questions:** they use (x² − 9)/(x − 3) → 6, x³ − 100x² → +∞, (2x² + x)/(5x² − 3) → 2/5, (√(x + 9) − 3)/x → 1/6; the video uses none of these.
