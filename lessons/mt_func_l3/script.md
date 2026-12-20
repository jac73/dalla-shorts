# Lesson video mt_func_l3: الاستمرارية ومبرهنة القيم المتوسطة ونتيجتها (96 s)

**Status:** rendered. Video: `renders/lessons/mt_func_l3_96s.mp4`. Voice: `voice.flac` (89.8 s, the owner's recording, WAV → FLAC). The times below come from the recording: `tools/align.py` (60 segments, Whisper small, checked with medium) plus silencedetect at −30 dB / 0.06 s for the word pins.

**Where it plays:**
- **In the app:** the third lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 3 `mt_func_l3`), as the «شوف الشرح» video before the worked example. The embed stops at **92.0 s** (`end=92`), 2.2 s after the voice, while the summary is still on screen, so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) from 92 to 96 s.

**What it covers (from the lesson in Supabase, read Dec 20):**
- **Hook text:** a continuous function is drawn without lifting the pen. The intermediate value theorem, with its corollary for a strictly monotone function, guarantees a unique solution of f(x) = k.
- **Formula card:** `fc_mt_func_ivt` «مبرهنة القيم المتوسطة ونتيجتها»: f continuous and strictly monotone on [a;b] ⇒ f(x) = k has a unique solution.
- **Worked example:** x³ − 3x − 1 = 0 has a unique solution α in [1.8;2] (f′ = 3(x − 1)(x + 1) > 0 there, f(1.8) = −0.568, f(2) = 1), then a bracket of α to 10⁻¹.
- **The 5 questions:**
  1. MCQ: f is continuous at a ⇔ lim₍ₓ→ₐ₎ f(x) = f(a);
  2. true or false: differentiable at a ⇒ continuous at a;
  3. MCQ: f continuous on [a;b] and f(a) × f(b) < 0 ⇒ f(x) = 0 has at least one solution in ]a;b[;
  4. fill: f continuous and strictly monotone on [2;5], f(2) = −3, f(5) = 7: the number of solutions of f(x) = 0;
  5. true or false: continuous but not strictly monotone ⇒ f(x) = k may have several solutions.

**Examples are new on purpose:** the video uses x³ + x − 1 on [0;1] and the bracket 0.6 < α < 0.7, not x³ − 3x − 1 on [1.8;2]. Its counterexamples (the jump, the curve that goes up and down) are drawn on the same plane, without formulas or the numbers of question 4. It says nothing about derivability ⇒ continuity, so question 2 stays real practice. Questions 1, 3 and 5 test the lesson's own statements (the definition, the theorem, why «وحيد» needs monotony), as question 1 did in l1 and l2: the video shows them, the questions check them.

## Idea brief

- **Topic:** the intermediate value theorem and its corollary: a continuous function that goes from below the axis to above it must cross it (at least one solution); if it is also strictly monotone, it crosses it once (exactly one solution).
- **Angle:** the question in every BAC functions exercise, «بيّن أن المعادلة f(x) = 0 تقبل حلا وحيدا α حيث …», on an equation the student can't solve. You prove the solution exists, and where it is, without ever finding it.
- **One world that grows:** one plane, the x-axis as the line to cross, and one curve from (0 ; −1) to (1 ; 1). A pen draws it without lifting. Every step changes that same curve:
  - it crosses the axis: at least one solution;
  - a horizontal line y = k slides between −1 and 1 and is always crossed: the general statement;
  - the curve breaks into a jump that skips the axis: continuity is required;
  - the curve becomes a wave that crosses three times: monotony is required for «وحيد»;
  - back to f, which only goes up: one crossing;
  - zoom into [0.6 ; 0.7]: α is trapped.
- **Hook (0–4 s):** frame 0 is mid-action: the BAC card is already sliding up with «بيّن أن المعادلة x³ + x − 1 = 0 تقبل حلا وحيدا α، ثم بيّن أن 0,6 < α < 0,7». A pen starts solving for x, stalls, and a red «x = ؟» lands with a thud.
- **Discovery:** the pen goes from −1 to 1 without lifting and has no way around the axis. Only then is the theorem named.
- **Core takeaway:** three conditions, three lines on the exam sheet: continuous, the sign changes (f(a) × f(b) < 0), strictly monotone ⇒ a unique α. Then the calculator traps α.
- **Callbacks:**
  - The hook card's red «x = ؟» flips to «α موجود ✓ · وحيد ✓ · 0,6 < α < 0,7 ✓», one tick per part.
  - The pen of the hook is the pen that draws the curve.
  - The same three words (مستمرة، الإشارة تتبدّل، رتيبة تماما) are the chips, the trap cards and the summary.
- **Ending:** the summary, written as the three-line BAC answer, then stop. Lesson videos end on the takeaway, not on a question: the lesson's own questions come right after the video in the app.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s («فالباك: بيّن أن المعادلة…»).
  - The promise by about 12 s («ثلاث شروط تبيّن بلي كاين حل وحيد، وحتى وين راه»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 10.3 | The BAC card «الباك · الدوال / بيّن أن المعادلة **x³ + x − 1 = 0** تقبل حلا وحيدا **α**، ثم بيّن أن **0,6 < α < 0,7**» slides up (already moving at frame 0). «تقبل حلا وحيدا α» is highlighted in yellow (7.09). «x =» appears (9.46), then a red **«؟»** with a thud and a shake (9.95) | فالباك يقولك: بيّن أن المعادلة x أس ثلاثة زائد x ناقص واحد يساوي صفر، تقبل حل وحيد α. وما تقدرش تحلها! |
| 10.6 – 16.1 | The card docks at the bottom as the question tag «x³ + x − 1 = 0 · ؟ موجود · ؟ وحيد · ؟ 0,6 < α < 0,7» (10.6–11.3). Pill «✏️ ما تحتاجش تحلها» (10.89). The four chips pop: **① مستمرة · ② الإشارة تتبدّل · ③ رتيبة تماما · ④ وين راه α** (12.25–12.8); chip ④ glows at «وين راه» (15.34) | ما تحتاجش تحلها: ثلاث شروط تبيّن بلي كاين حل وحيد، وحتى وين راه. |
| 17.1 – 23.7 | Chip ② lights. The plane, with the x-axis in bold cyan (the line to cross). A red dot at (0 ; −1) (19.79), «f(0) = −1» and «−» (21.15); a green dot at (1 ; 1) (22.29), «f(1) = 1» and «+» (23.38). Card **f(0) × f(1) = (−1) × 1 < 0**, «الإشارة تتبدّل» (23.5–26.0) | نرسمو f من الصفر للواحد: تبدا تحت المحور، ناقص واحد، وتوصل فوقو، واحد. |
| 24.4 – 32.8 | Chip ②✓, ① lights. A pen ✏️ draws **y = x³ + x − 1** from (0 ; −1) to (1 ; 1) in one stroke, with «✏️ بلا ما نرفعو القلم» (24.4–26.9). Card «مستمرة عند a ⇔» (26.21), **lim₍ₓ→ₐ₎ f(x) = f(a)** (29.33), «كثير حدود ← مستمرة على ℝ ✓» (31.27) | والقلم ما يتنحاش: f مستمرة، يعني فكل نقطة النهاية تساوي الصورة. وكثير الحدود ديما مستمر. |
| 33.5 – 41.5 | The pen rides the curve again from below to above (34.23–37.6); where it crosses the axis a yellow ring flashes and a hollow dot **α** stays (36.5). Pill «✅ كاين حل على الأقل» and the tag's first part ticks «موجود ✓» (38.2). Card «📐 مبرهنة القيم المتوسطة» (39.6, glows at 40.54) | إذن باش تروح من تحت لفوق، لازم تقطع المحور: كاين حل على الأقل. هذي مبرهنة القيم المتوسطة. |
| 42.1 – 49.6 | «a» and «b» under the axis (42.12). The card grows: **f مستمرة على [a;b]** (43.3), **و k بين f(a) و f(b)** (44.36, the dot labels turn into f(a) and f(b)), **⇐ f(x) = k عندها حل على الأقل** (47.04). A dashed cyan line **y = k** slides up and down between −1 and 1, a dot always on the curve (43.3–48.6), then settles on the axis as «k = 0»; silent line «k = 0 ⇔ f(a) × f(b) < 0» (48.65) | وبصفة عامة: أي عدد k بين f(a) و f(b)، المعادلة f(x) يساوي k عندها حل. |
| 49.7 – 55.3 | Pill «⚠️ ردبالك: لازم مستمرة». The curve breaks at x = 0.5: the right half jumps above the axis (49.9–50.9), a lifted pen ✏️↑, card «ماشي مستمرة ← قفزت». A dot hops over the axis (52.3–53.1); a red ✗ on the axis and «ما قطعتش المحور ✗» (53.95), «لازم مستمرة» (54.35). The curve closes again (54.7–55.3) | بصح لو كانت ماشي مستمرة؟ المنحنى يقفز فوق المحور، وما يقطعوش. |
| 55.2 – 62.9 | Chip ①✓, ③ lights. Pill «⚠️ ردبالك: وحيد؟», card «مستمرة، بصح ماشي رتيبة». The curve morphs into a wave with the same ends (56.37–57.3); three red dots on the axis, counted 1 · 2 · 3 (57.6, 58.1, 58.61), «3 حلول» (58.61), «كاين حل ✓ بصح ماشي وحيد ✗» (60.64). Back to f (62.0–62.9) | ولو مستمرة بصح تطلع وتهبط؟ تقطع المحور ثلاث مرات: كاين حل، بصح ماشي وحيد. |
| 62.3 – 73.1 | Card **f′(x) = 3x²** (3x² boxed, 63.46) **+ 1** (64.59) **> 0** (65.41), «f متزايدة تماما ↗» (67.29). A green arrow rides the curve upwards with «تطلع برك ↗» (68.85–70.9). One green dot at α (71.21). «مرة وحدة ← حل وحيد ✓» and the tag ticks «وحيد ✓» (72.43) | هنا المشتقة ثلاثة x مربع زائد واحد، ديما موجبة: f متزايدة تماما، تطلع برك. تقطع المحور مرة وحدة: الحل وحيد. |
| 74.0 – 82.9 | Chip ③✓, ④ lights. The view zooms into x ∈ [0.5 ; 0.8] (74.0–75.2), ticks 0,6 and 0,7. Card «🧮 بالآلة الحاسبة» (75.28): **f(0,6) = −0,184** (76.61) **< 0** with a red dot under the axis (78.05); **f(0,7) = 0,043** (78.92) **> 0** with a green dot above (80.34). The strip between 0,6 and 0,7 lights green, **0,6 < α < 0,7** boxed, and the tag's last part ticks (81.53) | ووين راه α؟ بالآلة الحاسبة: f تاع صفر فاصلة ستة سالبة، و f تاع صفر فاصلة سبعة موجبة. إذن α بيناتهم. |
| 83.7 – 92.0 | All chips ✓. The summary «الخلاصة · هكذا تكتبها فالورقة», one line per word: **① f مستمرة على [0;1] (كثير حدود)** (84.91) · **② f(0) × f(1) = −1 < 0 ← الإشارة تتبدّل** (85.95) · **③ f′(x) = 3x² + 1 > 0 ← متزايدة تماما** (87.67) · **⇐ f(x) = 0 تقبل حلا وحيدا α** (89.18) · **f(0,6) × f(0,7) < 0 ← 0,6 < α < 0,7** (89.6). Held 2.2 s after the voice | الخلاصة: مستمرة، والإشارة تتبدّل، ورتيبة تماما: حل وحيد. |
| 92.0 – 96.0 | *(YouTube only: the app embed ends at 92.0 s)* End card «📚 الاستمرارية ومبرهنة القيم المتوسطة / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (ما تقدرش تحلها, ثلاث شروط, حل وحيد, مستمرة, القلم, لازم تقطع, على الأقل, مبرهنة القيم المتوسطة, يقفز, تطلع وتهبط, ماشي وحيد, متزايدة تماما, مرة وحدة, رتيبة تماما), `[c]` cyan for the expressions.

Colour code:
- yellow = the curve of f and what is highlighted;
- cyan = the x-axis (the line to cross) and the line y = k;
- green = the solution α and what is proved;
- red = the dead ends («x = ؟», the jump, the three solutions) and the negative values.

## Voiceover (as recorded)

فالباك يقولك: بيّن أن المعادلة x أس ثلاثة زائد x ناقص واحد يساوي صفر، تقبل حل وحيد α. وما تقدرش تحلها!
ما تحتاجش تحلها: ثلاث شروط تبيّن بلي كاين حل وحيد، وحتى وين راه.
نرسمو f من الصفر للواحد: تبدا تحت المحور، ناقص واحد، وتوصل فوقو، واحد.
والقلم ما يتنحاش: f مستمرة، يعني فكل نقطة النهاية تساوي الصورة. وكثير الحدود ديما مستمر.
إذن باش تروح من تحت لفوق، لازم تقطع المحور: كاين حل على الأقل. هذي مبرهنة القيم المتوسطة.
وبصفة عامة: أي عدد k بين f(a) و f(b)، المعادلة f(x) يساوي k عندها حل.
بصح لو كانت ماشي مستمرة؟ المنحنى يقفز فوق المحور، وما يقطعوش.
ولو مستمرة بصح تطلع وتهبط؟ تقطع المحور ثلاث مرات: كاين حل، بصح ماشي وحيد.
هنا المشتقة ثلاثة x مربع زائد واحد، ديما موجبة: f متزايدة تماما، تطلع برك. تقطع المحور مرة وحدة: الحل وحيد.
ووين راه α؟ بالآلة الحاسبة: f تاع صفر فاصلة ستة سالبة، و f تاع صفر فاصلة سبعة موجبة. إذن α بيناتهم.
الخلاصة: مستمرة، والإشارة تتبدّل، ورتيبة تماما: حل وحيد.

The recording follows the script, with «يقولك» added in the first sentence. Whisper writes «حل واحد» in several places; heard as whole phrases, the words are «حل وحيد», as in the script.

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload (`mt_func_l2` if it goes up the same day).
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
بيّن أن المعادلة تقبل حلا وحيدا α 🔥 مبرهنة القيم المتوسطة باك رياضيات

### Description
مبرهنة القيم المتوسطة ونتيجتها لشعبة رياضيات وتقني رياضي 📚 كيفاش تبيّن أن المعادلة f(x) = 0 تقبل حلا وحيدا α (الاستمرارية، تغيّر الإشارة، الرتابة التامة) وكيفاش تحصر α بالآلة الحاسبة ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#الدوال #الباك #bac2027 #رياضيات #Shorts

Spell-check: «مبرهنة القيم المتوسطة», «الاستمرارية», «حلا وحيدا», «الرتابة».

### Cover (thumbnail frame)
`cover.png`: the crossing (38.5 s: the curve from below to above, the hollow dot α on the axis and the pill «كاين حل على الأقل») with the title «حل وحيد ⁦α⁩ ؟» and «مبرهنة القيم المتوسطة», placed under the plane. The Latin part is wrapped in LRI…PDI so the right-to-left title doesn't flip it. Made with:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l3/index.html 38.5 lessons/mt_func_l3/cover.png "حل وحيد ⁦α⁩ ؟" "مبرهنة القيم المتوسطة" --top 1250`

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
ولا تنساش: مستمرة + الإشارة تتبدّل = حل على الأقل. باش يولي وحيد لازم رتيبة تماما 👀 شكون فيكم كان ينسى الشرط الثالث؟ 👇

### Reply templates
- **«علاه نحسبو f(0,6) و f(0,7) بالضبط؟»:** «لأن السؤال يعطيك المجال. تحسب f فالطرفين، وإذا الإشارة تبدّلت، α بيناتهم (f متزايدة تماما فالمجال هذا تاني) 😉».
- **«وكيفاش نحصرو بـ 10⁻² ؟»:** «نفس الطريقة: نجربو 0,61، 0,62، … حتى تتبدّل الإشارة. هنا f(0,68) < 0 و f(0,69) > 0، إذن 0,68 < α < 0,69».
- **«الأستاذ يكتب: f مستمرة ورتيبة تماما و f(a) × f(b) < 0»:** «صح 👌 هي نفسها: الثلاث شروط فسطر واحد. كاين اللي يسميها مبرهنة القيم المتوسطة، وكاين اللي يقول نتيجتها (حالة الرتابة)».
- **«ولو f(a) × f(b) > 0؟»:** «المبرهنة ما تقولك والو: يمكن ما كاينش حل، ويمكن كاين زوج. لازم تشوف جدول التغيرات».
- **Confusion:** «قولي وين حبست بالضبط: الاستمرارية، تبدّل الإشارة، الرتابة، ولا الحصر بالآلة؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_func_l4` «الاشتقاقية، إشارة المشتقة، والقيم الحدّية».

## Scorecards

**YouTube at 48 h:**
- views;
- average view duration and % viewed (target ≥ 50% for a 1:36 Short);
- «viewed vs swiped away» (target ≥ 60% viewed);
- subscribers gained;
- Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships):
- the share of learners who open `mt_func_l3` and start the video;
- the share who finish it;
- the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **The equation:** f(x) = x³ + x − 1. It has one real root, α ≈ 0.6823 (bisection). Cardano gives it in closed form, but no 3AS method solves it, so «ما تقدرش تحلها» holds for the student ✔.
- **The values:** f(0) = −1 < 0 and f(1) = 1 > 0, so f(0) × f(1) = −1 < 0 ✔.
- **Continuity:** f is a polynomial, so it is continuous on ℝ, in particular on [0;1] ✔. The definition on the card, «f مستمرة عند a ⇔ lim₍ₓ→ₐ₎ f(x) = f(a)», is the lesson's ✔.
- **The theorem:** f continuous on [a;b] and k between f(a) and f(b) ⇒ at least one c ∈ [a;b] with f(c) = k ✔. With k = 0 and f(a) × f(b) < 0, the solution is in ]a;b[, since f(a) ≠ 0 and f(b) ≠ 0 ✔.
- **The jump:** a function with a jump across the axis can take a negative value on the left and a positive value on the right without ever being 0. So continuity is a real condition ✔. The picture keeps f on [0 ; 0.5] (it ends at f(0.5) = −0.375) and draws f(x) + 1.4(1 − x) on ]0.5 ; 1] (it starts at 0.325, ends at 1 and is increasing there, since its derivative 3x² − 0.4 > 0). It is a drawn counterexample, not the function f, and no formula is shown.
- **The wave:** a continuous function from −1 to 1 can cross the axis three times. So «at least one» doesn't mean «exactly one» ✔ (that is lesson question 5). The wave is P(x) = (x − 0.1)(x − 0.5)(x − 0.9)/0.045: P(0) = −1, P(1) = 1, roots 0.1, 0.5 and 0.9, the three dots on screen. No formula is shown.
- **Monotony:** f′(x) = 3x² + 1 ≥ 1 > 0 for every x, so f is strictly increasing on ℝ ✔. A strictly increasing function takes each value at most once, so α is unique on [0;1], and even on ℝ ✔.
- **The bracket:**
  - f(0.6) = 0.216 + 0.6 − 1 = −0.184 < 0 and f(0.7) = 0.343 + 0.7 − 1 = 0.043 > 0 ✔.
  - f is continuous and strictly increasing on [0.6;0.7] and the sign changes, so α ∈ ]0.6;0.7[ ✔. It is the same unique α, since f only crosses the axis once on ℝ.
  - To 10⁻² (reply template): f(0.68) ≈ −0.0056 < 0 and f(0.69) ≈ 0.0185 > 0, so 0.68 < α < 0.69 ✔.
- **The summary:** the three lines are the standard BAC answer: continuity (with the reason), f(a) × f(b) < 0, strict monotony (with f′), then the conclusion and the bracket ✔.
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses x³ − 3x − 1 on [1.8;2] (worked example) and f(2) = −3, f(5) = 7 (question 4).
  - The video uses x³ + x − 1 on [0;1] and on [0.6;0.7], and drawn counterexamples without numbers.
  - Derivability ⇒ continuity (question 2) is not in the video.
