# Lesson video mt_func_l2: مبرهنة الحصر والنهاية الشهيرة sin(x)/x (91.6 s)

**Status:** rendered. Video: `renders/lessons/mt_func_l2_91s.mp4`. Voice: `voice.flac` (85.2 s, the owner's recording). The times below come from the recording (`tools/align.py` with Whisper small, word pins from silencedetect at −30 dB / 0.06 s).

**Where it plays:**
- **In the app:** the second lesson of شعبة رياضيات (`math_tech`, unit 1 «الدوال العددية», lesson 2 `mt_func_l2`), as the «شوف الشرح» video before the worked example. The embed stops at **87.6 s** (`end=87`), right after the summary, so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the app end card (`templates/quiz-footer.html`) from 87.6 to 91.6 s.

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

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 4.8 | The BAC card «الباك · النهايات / احسب النهاية» slides up with **lim₍ₓ→+∞₎ sin x / x** (already moving at frame 0). The substitution **sin(+∞)** (3.79), then **= ؟** in red with a thud and a shake (4.45) | فالباك، يطلبو منك نهاية sin x على x، عند زائد ما لا نهاية. |
| 5.0 – 9.9 | The card docks at the bottom as the question tag «lim sin x / x = ؟» (5.0–5.7). The plane appears; a pen draws **y = sin x** (5.9–7.6); red tag «تتقلّب، ما تستقرش» (7.42); the dashed cyan rails **y = −1** (8.0) and **y = 1** (8.85). Silent: «طرق الدرس اللي فات؟» with the four l1 tools (نحلّلو · الحد الأعلى درجة · المرافق · كسر), each ✗ (6.0–9.9) | بصح sin ما عندهاش نهاية: تبقى تتقلّب بين ناقص واحد و واحد. |
| 10.05 – 17.25 | Pill «🔒 نحصروها بين زوج دوال» (10.77). Two gendarmes take the rails, one standing on y = 1, one hanging under y = −1, the yellow dot on the wave between them (11.4). The four chips pop: **① x → +∞ · ② مبرهنة الحصر · ③ x → 0 · ④ sin 3x / x** (14.55–15.1); chip ③ glows at «أشهر نهاية» (16.1) | الحل: نحصروها بين زوج دوال عندهم نفس النهاية. وبنفس الفكرة، نلقاو أشهر نهاية فالباك. |
| 17.83 – 28.5 | Chip ① lights. Card **−1 ≤ sin x ≤ 1**, «نقسمو على x (x > 0)» (18.92), **sin x / x** (20.16) while the wave shrinks into y = sin x / x, **−1/x ≤** (21.6) while the lower rail bends into y = −1/x, **≤ 1/x** (23.55) for the upper rail. «والزوج يروحو لصفر»: the view zooms out to x = 40 and the gendarmes walk right as the band closes, «→ 0» (24.78–26.6). The question tag flips to **«= 0 ✓»** and a green dot lights the end of the axis (27.57) | نقسمو على x، وهو موجب: sin x على x، محصورة بين ناقص واحد على x، و واحد على x. والزوج يروحو لصفر… إذن هي تاني: النهاية صفر. |
| 28.73 – 36.5 | Chip ①✓, ② lights. The theorem card «🚓 مبرهنة الحصر (الدركين)»: **إذا g(x) ≤ f(x) ≤ h(x) بجوار a** (29.32). The gendarmes are labelled **h** and **g**, the dot **f** (30.86). **و lim g = lim h = ℓ** with a green ℓ on the axis, and the three walk to it (33.35). **فإن lim f = ℓ** (35.25) | هذي مبرهنة الحصر، كيما زوج دركيين شادين واحد بيناتهم: إذا الزوج وصلو لنفس البلاصة، هو تاني يوصل معاهم. |
| 36.65 – 45.0 | Pill «⚠️ ردبالك». The plane goes back to sin x between y = −1 and y = 1 (36.7–37.8). Card **لازم نفس النهاية: lim g = lim h** (38.16), **−1 ≤ sin x ≤ 1** (39.91); the gendarmes walk side by side and never meet. The rails turn red with «1», «−1», «≠» (42.0), then **«−1 ≠ 1 ← ما نستنتجو والو ✗»** (43.68) | بصح ردبالك: لازم نفس النهاية. sin x بين ناقص واحد و واحد، بصح ناقص واحد ماشي واحد: ما نقدرو نقولو والو. |
| 45.19 – 50.2 | Chip ②✓, ③ lights. The wave becomes sin x / x again and the view moves to x ∈ [−8 ; 8] around 0; the left half draws in and the graph has a hole at (0 ; 1) (46.4). Card **lim₍ₓ→₀₎ sin x / x**, **sin 0 / 0 = 0/0** in red (47.39); pill «🔧 نحلّلو؟ ✗ ماشي كثير حدود» (48.37). Pill «🔒 نحصروها» (49.68) | ودرك، نفس الدالة عند الصفر: صفر على صفر، وما تتحللش. نحصروها: |
| 50.88 – 59.9 | A lens over the plane: the trigonometric circle, the angle x, «0 < x < π/2» (51.5). **sin x** (cyan vertical segment, 52.51), the arc **x** (yellow, 54.12), **tan x** (green tangent segment, 55.81), each added to the card **sin x ≤ x ≤ tan x**. «÷ sin x»: **1 ≤ x / sin x ≤ 1 / cos x** (57.48) | فالدائرة المثلثية، sin x أقصر من القوس x، والقوس أقصر من tan x. نقسمو على sin x ونقلبو: |
| 59.66 – 64.5 | «نقلبو»: **cos x ≤ sin x / x ≤ 1** (59.66). The lens closes; near 0 the dashed curves **y = cos x** (61.66) and **y = 1** (62.10) slide in around the hump, with the gendarmes on them. «cos x → 1»: they slide to x = 0 and meet at (0 ; 1) (63.1–64.5) | sin x على x، بين cos x و واحد. و cos x تروح لواحد… |
| 64.97 – 69.5 | The hole lights green (65.4). Card «⭐ النهاية الشهيرة» **lim₍ₓ→₀₎ sin x / x**, silent «و x < 0: نفس الشي (الدالة زوجية)» (66.8), **= 1** (68.47) | إذن النهاية الشهيرة: sin x على x عند الصفر، تساوي واحد. |
| 69.80 – 82.2 | Chip ③✓, ④ lights. The plane fades. Card «الباك · احسب» **lim₍ₓ→₀₎ sin 3x / x**. Pill «🔧 تحت الكسر = داخل sin» (73.51); the x below turns red (73.85) and the 3x inside sin yellow (74.58). **= lim 3** (76.0) **×** (76.84) **sin 3x / 3x** with both 3x boxed (77.54); silent «x → 0 ← 3x → 0» (78.3); **sin 3x / 3x → 1** (79.80); **= 3 × 1 = 3** (81.03) | وفالباك تجيك هكذا: sin ثلاثة x على x. نديرو تحت الكسر نفس اللي داخل sin: ثلاثة، ضرب sin ثلاثة x على ثلاثة x. هذي تروح لواحد: النهاية ثلاثة. |
| 82.42 – 87.6 | All chips ✓. The summary table, one row at a time (82.5–83.4): **g ≤ f ≤ h · ما تقدرش تحسب؟ احصر** · **lim₍ₓ→±∞₎ sin x / x = 0 · بين −1/x و 1/x** · **lim₍ₓ→₀₎ sin x / x = 1 · بين cos x و 1** · **lim₍ₓ→₀₎ sin 3x / x = 3 · نديرو 3x تحت**. «احصر» glows (84.93). Silent, after the voice: the two sin x / x rows glow and the pill **«⚠️ ما تخلطش: عند 0 ← 1 · عند ∞ ← 0»** (85.7) | الخلاصة: كي ما تقدرش تحسب، احصر. |
| 87.6 – 91.6 | *(YouTube only: the app embed ends at 87.6 s)* End card «📚 مبرهنة الحصر والنهاية الشهيرة / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (ما عندهاش نهاية, نحصروها, نفس النهاية, مبرهنة الحصر, دركيين, ردبالك, صفر على صفر, النهاية الشهيرة, احصر), `[c]` cyan for the expressions.

Colour code:
- yellow = the squeezed function f (the wave, sin x / x) and what is highlighted;
- cyan = the two bounds g and h (the rails, ±1/x, cos x and 1);
- green = the limit;
- red = the dead ends (sin(+∞), 0/0, −1 ≠ 1).

## Voiceover (as recorded)

فالباك، يطلبو منك نهاية sin x على x، عند زائد ما لا نهاية.
بصح sin ما عندهاش نهاية: تبقى تتقلّب بين ناقص واحد و واحد.
الحل: نحصروها بين زوج دوال عندهم نفس النهاية. وبنفس الفكرة، نلقاو أشهر نهاية فالباك.
نقسمو على x، وهو موجب: sin x على x، محصورة بين ناقص واحد على x، و واحد على x. والزوج يروحو لصفر… إذن هي تاني: النهاية صفر.
هذي مبرهنة الحصر، كيما زوج دركيين شادين واحد بيناتهم: إذا الزوج وصلو لنفس البلاصة، هو تاني يوصل معاهم.
بصح ردبالك: لازم نفس النهاية. sin x بين ناقص واحد و واحد، بصح ناقص واحد ماشي واحد: ما نقدرو نقولو والو.
ودرك، نفس الدالة عند الصفر: صفر على صفر، وما تتحللش.
نحصروها: فالدائرة المثلثية، sin x أقصر من القوس x، والقوس أقصر من tan x. نقسمو على sin x ونقلبو: sin x على x، بين cos x و واحد.
و cos x تروح لواحد… إذن النهاية الشهيرة: sin x على x عند الصفر، تساوي واحد.
وفالباك تجيك هكذا: sin ثلاثة x على x. نديرو تحت الكسر نفس اللي داخل sin: ثلاثة، ضرب sin ثلاثة x على ثلاثة x. هذي تروح لواحد: النهاية ثلاثة.
الخلاصة: كي ما تقدرش تحسب، احصر.

**Differences from the draft:**
- The recording adds «يطلبو منك» in the first sentence.
- The draft's last sentence («وردبالك: sin x على x، عند الصفر واحد، وعند ما لا نهاية صفر») is not in the recording, which stops right after «احصر» (85.24 s). The screen carries it instead: the two sin x / x rows of the summary glow and the pill «⚠️ ما تخلطش: عند 0 ← 1 · عند ∞ ← 0» appears at 85.7 s, held 1.9 s before the end card. If the owner records the line later, put it after «احصر», then move `APP_END` and `T.g23` and re-render.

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
`cover.png`: the squeeze at +∞ (26.4 s: the wave between ±1/x, the two gendarmes near x = 30) with the title «⁦sin x / x⁩ = ؟» and «مبرهنة الحصر», placed under the plane. The Latin part is wrapped in LRI…PDI so the right-to-left title doesn't flip it. Made with:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_func_l2/index.html 26.4 lessons/mt_func_l2/cover.png "⁦sin x / x⁩ = ؟" "مبرهنة الحصر" --top 1250`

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
- average view duration and % viewed (target ≥ 50% for a 1:32 Short);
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
- **The summary:** its rows repeat the video's three limits (0, 1, 3) and the step «نديرو 3x تحت». The general rule lim₍ₓ→₀₎ sin ax / x = a (a ≠ 0) is not on screen, so lesson question 2 (sin 5x / x) stays practice ✔. The silent pill «عند 0 ← 1 · عند ∞ ← 0» matches the two limits proved above ✔.
- **No overlap with the lesson's questions or worked example:**
  - The lesson uses sin 5x / x → 5, (1 − cos x)/x² → ½, (cos x − 3)/x → 0 at −∞, and (2 + sin x)/x → 0 at +∞.
  - The video uses sin x / x at +∞ and at 0, and sin 3x / x.
  - Question 1 (the value of the famous limit) is the lesson's subject itself, as l1's question 1 was.
