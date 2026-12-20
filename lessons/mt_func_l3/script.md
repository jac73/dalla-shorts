# Lesson video mt_func_l3: الاستمرارية ومبرهنة القيم المتوسطة ونتيجتها (≈ 98 s)

**Status:** script, waiting for the owner's review and recording. The times below are **estimates** (about 1.95 words a second, as in `mt_func_l1` and `mt_func_l2`). The real recordings ran faster: the l2 estimate was 109 s and its recording 85 s. Once the voice is recorded, `tools/align.py` gives the real times.

**Where it plays:**
- **In the app:** the third lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 3 `mt_func_l3`), as the «شوف الشرح» video before the worked example. The embed stops right after the summary (≈ 94 s, set `end=` from the recording), so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) for the last 4 s.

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

## Timed plan (estimated times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 10.5 | The BAC card «الباك · الدوال / بيّن أن المعادلة **x³ + x − 1 = 0** تقبل حلا وحيدا **α**، ثم بيّن أن **0,6 < α < 0,7**» slides up (already moving at frame 0). A blue pen starts «x³ + x = 1 ← x = …», stops; a red **«x = ؟»** with a thud and a shake (at «ما تقدرش تحلها») | فالباك: بيّن أن المعادلة x أس ثلاثة زائد x ناقص واحد يساوي صفر، تقبل حل وحيد α. وما تقدرش تحلها! |
| 10.7 – 17.5 | The card docks at the bottom as the question tag «x³ + x − 1 = 0 · α ؟». Pill «✏️ ما تحتاجش تحلها». The four chips pop along the top: **① مستمرة · ② الإشارة تتبدّل · ③ رتيبة تماما · ④ وين راه α؟** (at «ثلاث شروط»); chip ④ glows at «وين راه» | ما تحتاجش تحلها: ثلاث شروط تبيّن بلي كاين حل وحيد، وحتى وين راه. |
| 17.8 – 24.6 | Chip ② lights. The plane appears with the x-axis in bold cyan (the line to cross) and the window [0 ; 1]. Point **f(0) = −1** in red under the axis, sign «−»; point **f(1) = 1** in green above it, sign «+». Silent: **f(0) × f(1) < 0** | نرسمو f من الصفر للواحد: تبدا تحت المحور، ناقص واحد، وتوصل فوقو، واحد. |
| 24.9 – 32.7 | Chip ① lights. The pen draws **y = x³ + x − 1** from (0 ; −1) to (1 ; 1) in one stroke, a «✏️ بلا ما نرفعو القلم» tag following the tip. Small card **مستمرة عند a ⇔ lim₍ₓ→ₐ₎ f(x) = f(a)** (at «النهاية تساوي الصورة»), then **«كثير حدود ← مستمرة على ℝ ✓»** | والقلم ما يتنحاش: f مستمرة، يعني فكل نقطة النهاية تساوي الصورة. وكثير الحدود ديما مستمر. |
| 33.1 – 41.9 | Replay of the stroke, slowed: the tip can't go around the axis; it flashes yellow where it crosses, a hollow dot **α** on the axis (at «لازم تقطع المحور»). Pill «حل على الأقل» (cyan, at «على الأقل»). Title card «📐 مبرهنة القيم المتوسطة» | إذن باش تروح من تحت لفوق، لازم تقطع المحور: كاين حل على الأقل. هذي مبرهنة القيم المتوسطة. |
| 42.2 – 50.0 | The theorem card: **f مستمرة على [a;b] · k بين f(a) و f(b) ⇒ f(x) = k عندها حل على الأقل في [a;b]**. On the plane a dashed yellow line **y = k** slides up and down between −1 and 1; each time a dot marks where the curve crosses it. Then it settles on **k = 0** (the axis) and the card adds «k = 0 ⇔ f(a) × f(b) < 0» | وبصفة عامة: أي عدد k بين f(a) و f(b)، المعادلة f(x) يساوي k عندها حل. |
| 50.4 – 56.1 | «⚠️ ردبالك ①». The curve breaks at x = 0.5: the left part stops below the axis, the right part starts above it (a jump), the pen lifts with a «✏️↑» tag. No dot on the axis: red **«قفزت ← ما قطعتش ✗»**, then «لازم مستمرة» | بصح لو كانت ماشي مستمرة؟ المنحنى يقفز فوق المحور، وما يقطعوش. |
| 56.5 – 63.8 | «⚠️ ردبالك ②». The curve closes again, then morphs into a wave with the same ends, (0 ; −1) and (1 ; 1), that goes up, down and up. Three red dots on the axis, one at a time, counted «1 · 2 · 3». Red «مستمرة بصح ماشي رتيبة ← 3 حلول، ماشي وحيد ✗» | ولو مستمرة بصح تطلع وتهبط؟ تقطع المحور ثلاث مرات: كاين حل، بصح ماشي وحيد. |
| 64.1 – 74.5 | Chips ①② ✓, ③ lights. The wave morphs back into f. Card **f′(x) = 3x² + 1 > 0** (3x² ≥ 0 boxed, «+ 1» in yellow), then **«f متزايدة تماما ↗»**. An arrow rides the curve upward; a single green dot at α (at «مرة وحدة»). The question tag gets **«موجود ✓ · وحيد ✓»** | هنا المشتقة ثلاثة x مربع زائد واحد، ديما موجبة: f متزايدة تماما، تطلع برك. تقطع المحور مرة وحدة: الحل وحيد. |
| 74.8 – 85.7 | Chip ③ ✓, ④ lights. The view zooms into x ∈ [0.55 ; 0.75] around α. A calculator chip pops: **f(0,6) = −0,184 < 0** (a red dot under the axis, at «سالبة»), **f(0,7) = 0,043 > 0** (a green dot above, at «موجبة»). The two dots squeeze α between them; the bracket **0,6 < α < 0,7** in green. The question tag's last part ticks «0,6 < α < 0,7 ✓» | ووين راه α؟ بالآلة الحاسبة: f تاع صفر فاصلة ستة سالبة، و f تاع صفر فاصلة سبعة موجبة. إذن α بيناتهم. |
| 86.0 – 94.0 | All chips ✓. The summary, written as the BAC answer, one line at a time: **① f مستمرة على [0;1] (كثير حدود)** · **② f(0) × f(1) = −1 × 1 < 0** · **③ f′(x) = 3x² + 1 > 0 ← f متزايدة تماما** · **⇐ f(x) = 0 تقبل حلا وحيدا α**, then the line **f(0,6) × f(0,7) < 0 ← 0,6 < α < 0,7**. The three words glow on «مستمرة», «تتبدّل», «رتيبة تماما», and «حل وحيد» in green. Hold about 2 s after the voice | الخلاصة: مستمرة، والإشارة تتبدّل، ورتيبة تماما: حل وحيد. |
| 94.0 – 98.0 | *(YouTube only: the app embed ends before this)* End card «📚 الاستمرارية ومبرهنة القيم المتوسطة / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (ما تقدرش تحلها, ثلاث شروط, حل وحيد, مستمرة, القلم, لازم تقطع, على الأقل, مبرهنة القيم المتوسطة, يقفز, تطلع وتهبط, ماشي وحيد, متزايدة تماما, مرة وحدة, رتيبة تماما), `[c]` cyan for the expressions.

Colour code:
- yellow = the curve of f and what is highlighted;
- cyan = the x-axis (the line to cross) and the line y = k;
- green = the solution α and what is proved;
- red = the dead ends («x = ؟», the jump, the three solutions) and the negative values.

## Voiceover (copy-ready, 167 words)

فالباك: بيّن أن المعادلة x أس ثلاثة زائد x ناقص واحد يساوي صفر، تقبل حل وحيد α. وما تقدرش تحلها!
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

**Reading notes:**
- «α» is read «ألفا»; «f(a)» «f تاع a», «f(x)» «f تاع x».
- «x أس ثلاثة» can also be «x مكعب», whichever you say in class. Keep the same words in the caption file after recording.
- Pause on the commas of «تبدا تحت المحور، ناقص واحد، وتوصل فوقو، واحد»: the two numbers are the two points.
- «صفر فاصلة ستة» is 0,6 (comma decimals, as on the BAC sheet).
- The two «ردبالك» questions («لو كانت ماشي مستمرة؟», «ولو مستمرة بصح تطلع وتهبط؟») are real questions: rise at the end, short beat after.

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
`cover.png`: the crossing (≈ 38 s: the curve from below to above, the yellow flash and the dot α on the axis) with the title «حل وحيد ⁦α⁩ ؟» and «مبرهنة القيم المتوسطة», placed under the plane. The Latin part is wrapped in LRI…PDI so the right-to-left title doesn't flip it. Command, once the scene exists (adjust the time to the recording):
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l3/index.html 38 lessons/mt_func_l3/cover.png "حل وحيد ⁦α⁩ ؟" "مبرهنة القيم المتوسطة" --top 1250`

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
- average view duration and % viewed (target ≥ 50% for a Short of about 1:30);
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
- **The jump:** a function with a jump across the axis can take a negative value on the left and a positive value on the right without ever being 0. So continuity is a real condition ✔. The picture breaks the curve at x = 0.5, where f(0.5) = −0.375: the left piece ends below the axis and the right piece starts above it. It is a drawn counterexample, not the function f.
- **The wave:** a continuous function from −1 to 1 can cross the axis three times. So «at least one» doesn't mean «exactly one» ✔ (that is lesson question 5). The wave is drawn with the same ends, and no formula is shown.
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
