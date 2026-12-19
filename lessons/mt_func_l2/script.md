# Lesson video mt_func_l2: مبرهنة الحصر والنهاية الشهيرة sin(x)/x (≈ 109 s)

**Status:** script, waiting for the owner's review and recording. The times below are **estimates** (about 1.95 words a second, as in `mt_func_l1`). Once the voice is recorded, `tools/align.py` gives the real ones.

**Where it plays:**
- **In the app:** the second lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 2 `mt_func_l2`), as the «شوف الشرح» video before the worked example. The embed stops right after the summary (≈ 105 s, set `end=` from the recording), so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) for the last 4 s.

**What it covers (from the lesson in Supabase, read Dec 19):**
- **Hook text:** when a limit is hard to compute directly, squeeze the function between two functions with the same limit; the most important application is lim₍ₓ→₀₎ sin x / x = 1.
- **Formula card:** `fc_mt_func_sinx` «النهاية الشهيرة» lim₍ₓ→₀₎ sin x / x = 1.
- **Worked example:** lim₍ₓ→+∞₎ (2 + sin x)/x = 0, from 1 ≤ 2 + sin x ≤ 3 and division by x > 0.
- **The 5 questions:**
  1. the value of lim₍ₓ→₀₎ sin x / x;
  2. lim₍ₓ→₀₎ sin 5x / x;
  3. true or false: the statement of the squeeze theorem;
  4. lim₍ₓ→₀₎ (1 − cos x)/x², with the half-angle hint given;
  5. lim₍ₓ→−∞₎ (cos x − 3)/x.

**Examples are new on purpose:** the video uses sin x / x at +∞ (not (2 + sin x)/x), sin 3x / x (not sin 5x / x), and nothing on 1 − cos x or cos x − 3. The questions after the video stay real practice, and the worked example still adds a step (shifting the bounds to 1 and 3).

## Idea brief

- **Topic:** the squeeze theorem: when you can't compute a limit, trap the function between two functions that have the same limit. Its most famous use: lim₍ₓ→₀₎ sin x / x = 1.
- **Angle:** the exam limit the tools of lesson 1 can't touch: sin x has no limit at +∞, and at 0 the form 0/0 doesn't factor.
- **One world that grows:** one plane, one curve, y = sin x / x, squeezed twice:
  - at +∞, between −1/x and 1/x (→ 0);
  - at 0, between cos x and 1 (→ 1).

  The two bounding curves are ridden by two gendarmes (the theorem's other name in the lesson: «مبرهنة الدركين»).
- **Hook (0–4 s):** frame 0 is mid-action: the BAC card is already sliding up with lim₍ₓ→+∞₎ sin x / x; the substitution gives «sin(+∞) = ؟» in red.
- **Discovery:** the sine wave bouncing between the rails y = −1 and y = 1 is divided by x: the rails bend into ±1/x and close in, and the wave has to follow them to 0. Only then is the rule named.
- **Core takeaway:** g ≤ f ≤ h and the same limit ℓ for g and h ⇒ the limit of f is ℓ. Same limit is required: −1 ≤ sin x ≤ 1 proves nothing.
- **Callbacks:**
  - The hook card's red «؟» flips to «= 0 ✓».
  - At 0 the l1 tool «نحلّلو» is tried and greyed out (the series link).
  - The ending puts the two limits of the same function side by side (1 at 0, 0 at ∞), the classic exam mix-up.
- **Ending:** the summary table, then stop. Lesson videos end on the takeaway, not on a question: the lesson's own questions come right after the video in the app.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s.
  - The promise by about 12 s («نحصروها بين زوج دوال عندهم نفس النهاية»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (estimated times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 4.0 | The BAC card «الباك · النهايات / احسب» slides up with **lim₍ₓ→+∞₎ sin x / x**. The substitution line **sin(+∞) = ؟** with a red «؟» and a thud (≈ 2.8) | فالباك: نهاية sin x على x، عند زائد ما لا نهاية. |
| 4.3 – 9.5 | The card moves up. A pen draws **y = sin x** left to right, bouncing between two dashed cyan rails **y = 1** and **y = −1**; tag «ما تستقرش» on the wave. Silent: the four l1 tool pills (نحلّلو · الحد الأعلى درجة · المرافق · كسر) pop greyed with ✗ | بصح sin ما عندهاش نهاية: تبقى تتقلّب بين ناقص واحد و واحد. |
| 9.8 – 16.5 | Tool pill «🔒 نحصروها» (yellow). Two gendarme icons appear on the two rails, the wave between them. The four chips pop along the top: **① x → +∞ · ② مبرهنة الحصر · ③ x → 0 · ④ sin 3x / x** (at «أشهر نهاية») | الحل: نحصروها بين زوج دوال عندهم نفس النهاية. وبنفس الفكرة، نلقاو أشهر نهاية فالباك. |
| 17 – 31 | Chip ① lights. Card **−1 ≤ sin x ≤ 1**, then «÷ x (x > 0)»: **−1/x ≤ sin x / x ≤ 1/x**. The rails bend into **y = 1/x** and **y = −1/x** (cyan) while the wave shrinks into **y = sin x / x** (yellow): one continuous morph. The camera pans right: the band narrows, the gendarmes ride the rails, «→ 0» under each bound (green), then «= 0» (green). The hook card's «؟» flips to **«= 0 ✓»** | نقسمو على x، وهو موجب: sin x على x، محصورة بين ناقص واحد على x، و واحد على x. والزوج يروحو لصفر… إذن هي تاني: النهاية صفر. |
| 31.5 – 40.5 | Chip ①✓, ② lights. The theorem card, revealed in parts: **إذا g(x) ≤ f(x) ≤ h(x) بجوار a** · **و lim g = lim h = ℓ** · **فإن lim f = ℓ** (g and h cyan, f yellow, ℓ green). Beside it the two gendarmes (g, h) walk to the same point ℓ with f between them; title «مبرهنة الحصر (الدركين)» | هذي مبرهنة الحصر، كيما زوج دركيين شادين واحد بيناتهم: إذا الزوج وصلو لنفس البلاصة، هو تاني يوصل معاهم. |
| 41 – 51.5 | «⚠️ ردبالك». Back to the rails **y = −1** and **y = 1** around sin x: they run parallel and never meet. Red «−1 ≠ 1», then «ما نستنتجو والو ✗». The line «لازم نفس النهاية» stays | بصح ردبالك: لازم نفس النهاية. sin x بين ناقص واحد و واحد، بصح ناقص واحد ماشي واحد: ما نقدرو نقولو والو. |
| 52 – 57 | Chip ②✓, ③ lights. The camera slides left along the same curve to x = 0, where the graph has a hole (open circle, no value yet). Substitution **sin 0 / 0 = 0/0** in red; the l1 pill «🔧 نحلّلو؟» pops and is greyed with ✗ | ودرك، نفس الدالة عند الصفر: صفر على صفر، وما تتحللش. |
| 57.5 – 72 | A lens pops out: the trigonometric circle with an angle x (silent «0 < x < π/2»): the vertical segment **sin x** (cyan), the arc **x** (yellow), the tangent segment **tan x** (green), each labelled as it is said. Card **sin x ≤ x ≤ tan x**, then «÷ sin x»: **1 ≤ x / sin x ≤ 1 / cos x**, then «نقلبو»: **cos x ≤ sin x / x ≤ 1**. Back on the plane, near 0, the curves **y = cos x** (below) and **y = 1** (above) slide in around the hump; the gendarmes jump onto them | نحصروها: فالدائرة المثلثية، sin x أقصر من القوس x، والقوس أقصر من tan x. نقسمو على sin x ونقلبو: sin x على x، بين cos x و واحد. |
| 72.5 – 80.5 | cos x rises to 1 (arrow «→ 1»), the two bounds meet at (0 ; 1), the hole lights green. The big card **lim₍ₓ→₀₎ sin x / x = 1** with ⭐ «النهاية الشهيرة». Silent note «x < 0: نفس الشي (الدالة زوجية)» | و cos x تروح لواحد… إذن النهاية الشهيرة: sin x على x عند الصفر، تساوي واحد. |
| 81 – 95.5 | Chip ③✓, ④ lights. BAC-style card **lim₍ₓ→₀₎ sin 3x / x**. Tool pill «🔧 تحت الكسر = داخل sin». **= lim 3 · sin 3x / (3x)**, with both 3x boxed in yellow. Silent «3x → 0». **sin 3x / (3x) → 1** in green, then **= 3 × 1 = 3** | وفالباك تجيك هكذا: sin ثلاثة x على x. نديرو تحت الكسر نفس اللي داخل sin: ثلاثة، ضرب sin ثلاثة x على ثلاثة x. هذي تروح لواحد: النهاية ثلاثة. |
| 96 – 105 | All chips ✓. The summary table, one row at a time: **ما تقدرش تحسب؟ → احصر: g ≤ f ≤ h، نفس النهاية** · **sin x / x عند ±∞ → 0** · **sin x / x عند 0 → 1** · **sin ax / x فالباك: نديرو ax تحت**. At «وردبالك» the two sin x / x rows glow yellow side by side (1 vs 0) | الخلاصة: كي ما تقدرش تحسب، احصر. وردبالك: sin x على x، عند الصفر واحد، وعند ما لا نهاية صفر. |
| 105 – 109 | *(YouTube only: the app embed ends before this)* End card «📚 مبرهنة الحصر والنهاية الشهيرة / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (ما عندهاش نهاية, نحصروها, نفس النهاية, مبرهنة الحصر, دركيين, ردبالك, صفر على صفر, النهاية الشهيرة, احصر), `[c]` cyan for the expressions.

Colour code:
- yellow = the squeezed function f (the wave, sin x / x) and what is highlighted;
- cyan = the two bounds g and h (the rails, ±1/x, cos x and 1);
- green = the limit;
- red = the dead ends (sin(+∞), 0/0, −1 ≠ 1).

## Voiceover (copy-ready, 204 words)

فالباك: نهاية sin x على x، عند زائد ما لا نهاية.
بصح sin ما عندهاش نهاية: تبقى تتقلّب بين ناقص واحد و واحد.
الحل: نحصروها بين زوج دوال عندهم نفس النهاية. وبنفس الفكرة، نلقاو أشهر نهاية فالباك.
نقسمو على x، وهو موجب: sin x على x، محصورة بين ناقص واحد على x، و واحد على x. والزوج يروحو لصفر… إذن هي تاني: النهاية صفر.
هذي مبرهنة الحصر، كيما زوج دركيين شادين واحد بيناتهم: إذا الزوج وصلو لنفس البلاصة، هو تاني يوصل معاهم.
بصح ردبالك: لازم نفس النهاية. sin x بين ناقص واحد و واحد، بصح ناقص واحد ماشي واحد: ما نقدرو نقولو والو.
ودرك، نفس الدالة عند الصفر: صفر على صفر، وما تتحللش.
نحصروها: فالدائرة المثلثية، sin x أقصر من القوس x، والقوس أقصر من tan x. نقسمو على sin x ونقلبو: sin x على x، بين cos x و واحد.
و cos x تروح لواحد… إذن النهاية الشهيرة: sin x على x عند الصفر، تساوي واحد.
وفالباك تجيك هكذا: sin ثلاثة x على x. نديرو تحت الكسر نفس اللي داخل sin: ثلاثة، ضرب sin ثلاثة x على ثلاثة x. هذي تروح لواحد: النهاية ثلاثة.
الخلاصة: كي ما تقدرش تحسب، احصر. وردبالك: sin x على x، عند الصفر واحد، وعند ما لا نهاية صفر.

**Reading notes:**
- «sin» is read «سين», «cos» «كوس», «tan x» «طون x» (as students say it).
- Pause on the commas: «ناقص واحد على x، و واحد على x» are two separate bounds.
- «…» marks a short beat before the result.

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload (`mt_func_l1` if it goes up the same day).
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
مبرهنة الحصر والنهاية الشهيرة sin(x)/x = 1 🔥 باك رياضيات

### Description
مبرهنة الحصر (الدركين) في النهايات لشعبة رياضيات وتقني رياضي 📚 كيفاش نحسبو نهاية sin x / x عند ما لا نهاية وعند الصفر، والنهاية الشهيرة sin(x)/x = 1، وكيفاش نحسبو sin 3x / x ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#النهايات #الباك #bac2027 #رياضيات #Shorts

Spell-check: «مبرهنة الحصر», «النهاية الشهيرة», «النهايات».

### Cover (thumbnail frame)
`cover.png`: the squeeze at +∞ (≈ 28 s: the wave between ±1/x, the two gendarmes on the rails) with the title «⁦sin x / x⁩ = ؟» and «مبرهنة الحصر». The Latin part is wrapped in LRI…PDI so the right-to-left title doesn't flip it. Command, once the scene exists (adjust the time to the recording):
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l2/index.html 28 lessons/mt_func_l2/cover.png "⁦sin x / x⁩ = ؟" "مبرهنة الحصر"`

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
ولا تعرف: sin x / x عند الصفر واحد، وعند ما لا نهاية صفر 👀 واش من وحدة كنت تخلّط فيها؟ 👇

### Reply templates
- **«علاه sin x أصغر من x و x أصغر من tan x؟»:** «فالدائرة المثلثية: المثلث الصغير داخل القطاع، والقطاع داخل المثلث الكبير. المساحات: sin x / 2 ≤ x / 2 ≤ tan x / 2 😉».
- **«وكيفاش من اليسار (x سالب)؟»:** «sin x / x و cos x زوجيتين، يعني نفس الحصر يخدم من الجهتين».
- **«الأستاذ برهنها بالمشتقة»:** «صح 👌 sin x / x = (sin x − sin 0)/(x − 0)، يعني العدد المشتق لـ sin عند 0، وهو cos 0 = 1. جوج طرق، نفس النتيجة».
- **«علاه −1 ≤ sin x ≤ 1 ما تعطيش نهاية؟»:** «لأن الحدّين ماشي نفس النهاية (−1 و 1)، والحصر يخدم غير كي الزوج يروحو لنفس العدد».
- **Confusion:** «قولي وين حبست بالضبط: عند ما لا نهاية، المبرهنة، عند الصفر، ولا sin 3x / x؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_func_l3` «الاستمرارية ومبرهنة القيم المتوسطة ونتيجتها».

## Scorecards

**YouTube at 48 h:**
- views;
- average view duration and % viewed (target ≥ 50% for a 1:49 Short);
- «viewed vs swiped away» (target ≥ 60% viewed);
- subscribers gained;
- Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships):
- the share of learners who open `mt_func_l2` and start the video;
- the share who finish it;
- the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **Hook:** sin x takes every value in [−1 ; 1] on each period, so it has no limit at +∞ ✔. Direct substitution is meaningless («sin(+∞)»), and none of the four l1 tools applies ✔.
- **At +∞:**
  - For every x, −1 ≤ sin x ≤ 1. For x > 0, dividing by x keeps the order: −1/x ≤ sin x / x ≤ 1/x ✔.
  - lim₍ₓ→+∞₎ (−1/x) = lim₍ₓ→+∞₎ 1/x = 0, so by the squeeze theorem lim₍ₓ→+∞₎ sin x / x = 0 ✔.
  - Numbers: sin 10 / 10 ≈ −0.054 (bound 0.1), sin 50 / 50 ≈ −0.005 (bound 0.02) ✔.
  - At −∞ the division by x < 0 flips the order (1/x ≤ sin x / x ≤ −1/x) and the limit is also 0, so the summary's «عند ±∞ → 0» holds ✔.
- **The theorem (lesson question 3):** if g(x) ≤ f(x) ≤ h(x) near a (or for x large enough at ±∞) and lim g = lim h = ℓ, then lim f = ℓ ✔. The card says «بجوار a» like the lesson.
- **The trap:** −1 ≤ sin x ≤ 1 with limits −1 ≠ 1 gives no conclusion, and indeed sin x has no limit at +∞ ✔.
- **At 0:**
  - sin 0 / 0 is the form 0/0, and sin x is not a polynomial, so «نحلّلو» doesn't apply ✔.
  - For 0 < x < π/2 on the trigonometric circle: sin x < x < tan x ✔. The video states it with lengths (the vertical segment, the arc, the tangent segment), which is true. The textbook proof uses the areas: triangle (sin x / 2) < sector (x / 2) < triangle (tan x / 2). It is in the reply templates.
  - Dividing by sin x > 0: 1 < x / sin x < 1 / cos x. All three are positive, so taking reciprocals reverses the order: cos x < sin x / x < 1 ✔.
  - Numbers: x = 0.5 gives 0.878 < 0.959 < 1; x = 0.1 gives 0.995 < 0.998 < 1 ✔.
  - For −π/2 < x < 0: sin x / x and cos x are even, so the same inequality holds ✔.
  - lim₍ₓ→₀₎ cos x = 1 = lim 1, so lim₍ₓ→₀₎ sin x / x = 1 ✔.
  - The graph of sin x / x has a hole at (0 ; 1): the function is not defined at 0 ✔.
- **sin 3x / x:**
  - For x ≠ 0, sin 3x / x = 3 · sin 3x / (3x) ✔.
  - As x → 0, X = 3x → 0 and sin X / X → 1, so the limit is 3 × 1 = 3 ✔.
  - Numbers: x = 0.001 gives 2.999995 ✔.
- **The summary:** the general step «نديرو ax تحت» gives lim₍ₓ→₀₎ sin ax / x = a for a ≠ 0. Only the method is on screen, not the formula, so lesson question 2 (sin 5x / x) stays practice ✔.
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses sin 5x / x → 5, (1 − cos x)/x² → ½, (cos x − 3)/x → 0 at −∞, and (2 + sin x)/x → 0 at +∞.
  - The video uses sin x / x at +∞ and at 0, and sin 3x / x.
  - Question 1 (the value of the famous limit) is the lesson's subject itself, as l1's question 1 was.
