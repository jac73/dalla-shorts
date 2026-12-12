# Reel 10: تمرين الدوال = نفس الأسئلة كل عام (79s)

This reel answers a competitor reel (لوسيد, 46s, «تمرين الدوال يتعاود من 2008 بنفس الأسئلة»). It makes the same promise with a different proof. They show statistics we can't check. We **prove it live on one function**, question by question, in our Template A world.

The voiceover is `voice.flac` (75.5s, Darija, recorded outside this repo). The scene is timed to it. Speech segments came from `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx from GitHub, no Hugging Face): 47 segments, each matched to a line of the text below.

**What the recording changed from the first draft:**
- It covers **7 questions**: there is no ⑧ (المناقشة البيانية). The checklist and the CTA chips run ①–⑦.
- It has **no spoken CTA**. After «بالمدة الرسمية» (75.46s) an on-screen CTA card holds for 3.5s: «واش من رقم يحبسك؟», the ①–⑦ chips, «اكتب الرقم في الكومنتار 👇», then the app footer.
- The twist line is «ارواح تعرف السر», not «بصح السر هو», and the method line is «ما تقراش ديريكت».

## What the competitor reel does (and what we keep / change)

| Beat | Theirs | Ours |
|---|---|---|
| Hook (0–2s) | «تمرين الدوال في الباك يخوّف» | Same pain, as a question: «يبان طويل ويخلع؟» |
| Twist | «بصح عندو سرّ»: the same questions since 2008 | «الدالة تتبدّل كل عام، والأسئلة؟ هوما هوما»: the formula spins like a slot machine while the 7 question lines lock 🔒 |
| Proof | A bar chart: how many of 42 exams had each question (42, 39, 36, 35, 30) | All 7 questions solved on **one** function, each one adding a new piece to the same graph. Every number is checked below |
| Insight | «اللي يتبدّل هي الدالة، ماشي الأسئلة» | «كي تحفظ طريقة كل سؤال، أي دالة يجيبوها ما تخلعكش»: the formula spins again and the curve morphs, while the 7 ✓ stay lit |
| Method | «ابدا بالأسئلة اللي تجي في كل موضوع» | «ما تقراش ديريكت: تمرّن سؤال بسؤال، وشوف وين راك تغلط» |
| App | 9 lessons, one per question type, with every past BAC question and the official marking | دالة's real features, on real screenshots (from reel 08): تعرف وين غلطت وعلاش، نقاط ضعفك، مواضيع الباك الرسمية بالمدة الرسمية |
| CTA | On screen only, with 4.7s of silence at the end | On screen too (the recording has none), but tied to the content («واش من رقم يحبسك؟» with the ①–⑦ chips), and it holds 3.5s, not 4.7s |

We avoid one of their weak spots: we show no numbers that nobody can check.

## Timed voiceover and visuals

The world is one plane with the curve of f(x) = x − 2 + e⁻ˣ. A checklist ①–⑦ (النهايات، التغيرات، المقارب، الوضعية، المماس، الحلول، الرسم) runs along the top: the current question glows yellow and each finished one turns into a green ✓. Captions are word by word, with `[k]` yellow and `[c]` cyan.

| Time | Voiceover | On screen |
|---|---|---|
| 0.00 – 2.64 | تمرين الدوال في الباك يبان طويل ويخلع؟ | Frame 0 is already moving: the BAC sheet «التمرين الثاني: الدوال العددية (07 نقاط)» slides up with its 7 dense questions. A 😰 pops and the sheet shakes on «يخلع» |
| 3.31 – 4.12 | ارواح تعرف السر: | The sheet settles to full view and a 🔑 pops |
| 4.98 – 6.76 | الدالة تتبدّل كل عام، | The formula line spins like a slot machine (ln x/x, (x−1)e²ˣ, x+1+1/(x−1), …), with a «📅 كل عام» tag. No years are tied to any formula |
| 7.34 – 8.89 | والأسئلة؟ هوما هوما. | The formula keeps rolling while each question line gets a 🔒. Stamp: «نفس الأسئلة 🔒» |
| 9.42 – 11.52 | شوف معايا السيناريو كامل على دالة وحدة: | The slot slows down and lands on f(x) = x − 2 + e⁻ˣ (green glow, «👇 دالة وحدة»). The sheet folds away, the 7 questions pop out as the checklist chips, and the axes draw in |
| 12.21 – 15.98 | واحد: النهايات: من الجهتين تروح لزائد ما لانهاية. | ① lights up. The card shows lim₋∞ f = +∞ and lim₊∞ f = +∞. Both ends of the curve sketch in (dashed), each with a yellow arrow and «+∞» |
| 16.82 – 21.90 | زوج: المشتقة واتجاه التغير: الدالة تنقص حتى الصفر، ومن بعد تزيد. | ② The card shows f′(x) = 1 − e⁻ˣ. The variation table builds: f′ is − 0 +, and **f** goes +∞ ↘ −1 ↗ +∞. The middle of the curve sketches in and a dot lands on the minimum (0 ; −1), with −1 lit on the y-axis |
| 22.69 – 30.57 | ثلاثة: المقارب المائل عند زائد ما لانهاية: y يساوي x ناقص زوج، لأن e أس ناقص x يروح للصفر. | ③ The dashed yellow line y = x − 2 draws in, labelled «(Δ): y = x − 2, عند +∞». The card shows (Δ): y = x − 2, then f(x) − (x − 2) = e⁻ˣ → 0. A cyan bar marks the gap e⁻ˣ and slides right as it shrinks |
| 31.34 – 36.86 | ربعة: الوضعية: الفرق هو e أس ناقص x، موجب، يعني المنحنى فوقو. | ④ The card shows f(x) − (x − 2) = e⁻ˣ, then «> 0» (green), then «المنحنى (C_f) فوق (Δ) ↑». The gap is shaded yellow, with ↑ arrows in it |
| 37.76 – 41.85 | خمسة: المماس في الصفر: y يساوي ناقص واحد. | ⑤ The card shows f′(0) = 0 ; f(0) = −1, then a boxed (T): y = −1. A white horizontal tangent snaps onto the minimum |
| 42.59 – 53.75 | ستة: القيم المتوسطة: f تاع x يساوي صفر عندها زوج حلول: واحد بين ناقص زوج وناقص واحد، والثاني ألفا بين واحد فاصلة ثمانية، وواحد فاصلة تسعة. | ⑥ The pill «f مستمرة ورتيبة تماماً على كل مجال», then «f(x) = 0 عندها زوج حلول: β و α». β and α pop on the x-axis. Left: f(−2) ≈ 3,39 > 0 (green) and f(−1) ≈ −0,28 < 0 (red) ⇒ β ∈ ]−2 ; −1[, with −2 and −1 lit on the axis. Right: a zoom lens on α shows f(1,8) ≈ −0,03 < 0 and f(1,9) ≈ 0,05 > 0 ⇒ α ∈ ]1,8 ; 1,9[ |
| 54.59 – 56.25 | سبعة: ترسم المنحنى. | ⑦ The real curve draws itself in bold cyan through everything built so far: both limits, the minimum, the tangent, the asymptote on the right, β and α. Then «(Δ) + (T) + (C_f) ✓» |
| 57.01 – 60.77 | كي تحفظ طريقة كل سؤال، أي دالة يجيبوها ما تخلعكش. | All 7 chips are ✓ and pulsing. The decorations fade, the formula card spins again and lands on f(x) = (x − 1)eˣ, and the curve morphs into it. «الدالة تتبدّل… الطريقة هي هي ✓», then 😎 on «ما تخلعكش» |
| 61.38 – 65.28 | ما تقراش ديريكت: تمرّن سؤال بسؤال، وشوف وين راك تغلط. | The plane dims and the checklist drops to the centre. «📖 تقرا ديريكت» gets struck through ✗, then «✍️ تمرّن سؤال بسؤال» while a 👆 taps ① to ⑦ in turn. Then «👀 شوف وين راك تغلط»: ③ flashes red ✗ and turns back into a green ✓ |
| 65.62 – 67.75 | وهذا واش يعاونك فيه تطبيق دالة: | A phone flies up with the real app, on the quiz screen (خطوات البرهان بالتراجع) |
| 68.47 – 70.41 | تجاوب، تعرف وين غلطت وعلاش، | A tap and a ring on answer ب. The correction panel wipes in, with pop-outs «❌ هنا غلطت» and «💡 علاش؟» and a ring on the explanation |
| 70.99 – 72.22 | تكتشف نقاط ضعفك، | **Weak points screen:** a ring on «الدوال العددية 33%» and «🎯 نقطة ضعفك» |
| 72.69 – 75.46 | وتجوّز مواضيع الباك الرسمية بالمدة الرسمية. | **Simulations screen:** a ring on the 2024 paper and «✓ موضوع رسمي». On «بالمدة», a ring on «3سا 30د» and a «⏱ المدة الرسمية 03:30:00» timer that counts down |
| 75.50 – 79.00 | *(no voice)* | CTA card: «سؤال ليك 🔥», «واش من رقم يحبسك؟», the ①–⑦ chips, «اكتب الرقم في الكومنتار 👇», then the app footer from `templates/quiz-footer.html` (logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك», Google Play badge) |

## Voiceover (as recorded)

تمرين الدوال في الباك يبان طويل ويخلع؟
ارواح تعرف السر: الدالة تتبدّل كل عام، والأسئلة؟ هوما هوما.
شوف معايا السيناريو كامل على دالة وحدة:
واحد: النهايات: من الجهتين تروح لزائد ما لانهاية.
زوج: المشتقة واتجاه التغير: الدالة تنقص حتى الصفر، ومن بعد تزيد.
ثلاثة: المقارب المائل عند زائد ما لانهاية: y يساوي x ناقص زوج، لأن e أس ناقص x يروح للصفر.
ربعة: الوضعية: الفرق هو e أس ناقص x، موجب، يعني المنحنى فوقو.
خمسة: المماس في الصفر: y يساوي ناقص واحد.
ستة: القيم المتوسطة: f تاع x يساوي صفر عندها زوج حلول: واحد بين ناقص زوج وناقص واحد، والثاني ألفا بين واحد فاصلة ثمانية، وواحد فاصلة تسعة.
سبعة: ترسم المنحنى.
كي تحفظ طريقة كل سؤال، أي دالة يجيبوها ما تخلعكش.
ما تقراش ديريكت: تمرّن سؤال بسؤال، وشوف وين راك تغلط.
وهذا واش يعاونك فيه تطبيق دالة: تجاوب، تعرف وين غلطت وعلاش، تكتشف نقاط ضعفك، وتجوّز مواضيع الباك الرسمية بالمدة الرسمية.

## TikTok / Instagram

**Caption:** تمرين الدوال في الباك؟ الدالة تتبدّل، الأسئلة هوما هوما 🔒 7 أسئلة لازم تعرف طريقتهم قبل الباك 📚 تمرّن عليهم في تطبيق دالة على Google Play 👇
#bac #bac2027 #الباك #رياضيات #الدوال #bacalgerie #دالة #باك_2027

**Pinned comment:** اكتب رقم السؤال اللي يحبسك (من 1 حتى 7) 👇 الأكثر تصويت نديرولو ريل وحدو 🔥 والتطبيق في البيو 📲

## Check: numbers and claims

f(x) = x − 2 + e⁻ˣ on ℝ.
- **Limits:**
  - At +∞, x − 2 → +∞ and e⁻ˣ → 0, so f → +∞ ✔.
  - At −∞, f(x) = e⁻ˣ(1 + (x − 2)eˣ). Since (x − 2)eˣ → 0 and e⁻ˣ → +∞, f → +∞ ✔.
- **Derivative:** f′(x) = 1 − e⁻ˣ, with f′ < 0 for x < 0, f′ > 0 for x > 0 and f′(0) = 0.
  - So **f** decreases, then increases, with minimum f(0) = 0 − 2 + 1 = −1 ✔.
  - f′ itself is increasing (f″(x) = e⁻ˣ > 0). That is why the voice says «الدالة تنقص», never «المشتقة تنقص».
- **Oblique asymptote:** f(x) − (x − 2) = e⁻ˣ → 0 as x → +∞, so y = x − 2 is an asymptote **at +∞ only** ✔.
  - At −∞, f(x)/x = 1 − 2/x + e⁻ˣ/x → −∞, so there is no oblique asymptote there.
  - On screen, the label says «عند +∞».
- **Position:** e⁻ˣ > 0 for every x, so the curve is above the asymptote everywhere ✔.
- **Tangent at 0:** y = f′(0)(x − 0) + f(0) = −1 ✔.
- **TVI:** f is continuous on ℝ, strictly decreasing on ]−∞ ; 0] and strictly increasing on [0 ; +∞[, with f(0) = −1 < 0. So f(x) = 0 has **exactly two solutions** ✔:
  - β in ]−2 ; −1[: f(−2) = −4 + e² ≈ 3.389 > 0 and f(−1) = −3 + e ≈ −0.282 < 0 (β ≈ −1.1462). On screen: 3,39 and −0,28.
  - α in ]1.8 ; 1.9[: f(1.8) = −0.2 + e⁻¹·⁸ ≈ −0.0347 < 0 and f(1.9) = −0.1 + e⁻¹·⁹ ≈ 0.0496 > 0 (α ≈ 1.8414). On screen: −0,03 and 0,05.
- **The morph** (57–61s): f(x) = (x − 1)eˣ is only an example of "another function". Nothing is computed on it.
- **The slot machine** shows made-up example formulas under a «📅 كل عام» tag. It names **no years**, so it doesn't claim that any formula appeared in a given BAC.
- **The 7 questions** (limits, derivative and variations, oblique asymptote, position, tangent, TVI, drawing the curve) are the standard parts of the BAC function exercise. We say «هوما هوما» and give **no counts or years**, so nothing has to be backed by statistics.
- **App claims** (تعرف وين غلطت وعلاش، نقاط ضعفك، مواضيع الباك الرسمية بالمدة الرسمية) come from the app owner, via reel 08's brief and screenshots (`shots/`, copied from `reels/08-promo/shots/`). Nothing else is claimed about the app.

## Before rendering
- Use the app footer only (no old follow line, no header strip). `grep -rnE "تابع|id=\"hdr\"" reels/10-fn-scenario/` finds nothing ✔.

## Render
```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/10-fn-scenario/index.html renders/10-fn-scenario_79s.mp4 30
```
The output is 79.0s, 1080×1920, 30 fps, voice + SFX at about −14 LUFS.
