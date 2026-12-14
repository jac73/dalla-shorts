# Reel 14: علاه لعنده باك لازم يقرا الاشتقاق والتكامل؟ (93s)

Built on **reel 10's model** (تمرين الدوال, our most viewed reel):
- a relatable BAC-sheet hook with a red stamp;
- a checklist of chips along the top that lights up yellow while it's being answered and turns into a green ✓ when it's done;
- one plane built piece by piece, with KaTeX cards revealed in parts at the bottom;
- a CTA card that ends on the app footer.

The voiceover is `voice.flac` (90.1s, Darija, supplied by the user as a WAV and converted to FLAC). The scene is timed to it:
- `tools/align.py` (ffmpeg pauses + Whisper small via sherpa-onnx from GitHub, no Hugging Face) gave 42 segments.
- A second pass at −30 dB / 0.06 s split them into sub-phrases, to pin key words («الاشتقاق», «60», «120», «كل فترة», «التكامل», «الكواكب»…).
- The text is the user's script, and the times come from Whisper.

No header strip: only the progress bar, with the captions at the top. The last card has the app footer.

**One world that grows:**
1. A BAC sheet with «الدالة المشتقة» and «التكامل» gets a red «علاه؟» stamp.
2. A top-down road with a car (the road is the **position axis**) and a speedometer. The car stops for a "snapshot" at 30 min (speed?), then finishes the trip (distance?).
3. The two questions become the chips ① ⏱ السرعة في لحظة؟ and ② 📏 المسافة كاملة؟
4. The trip is replayed while a pen traces x(t). A secant turns into the tangent at t = 0,5 h, so the speed is 90 km/h.
5. The road shrinks into the **speed axis**: a constant 60 km/h for 2 h gives a rectangle of 120 km.
6. The line turns into the real speed curve, and the time is cut into 4, 8, 16, then 64 rectangles (120 → 137,8 → 142,4 → 143,9 km).
7. The rectangles melt into ∫₀² v(t) dt = 144 km.
8. x(t) on top and v(t) below, with one time cursor: the tangent above = the height below, and the area below = the height above.
9. Planets, bridges, epidemics.
10. The CTA: comment «دالة».

| Time | Voiceover | On screen |
|---|---|---|
| 0.00 – 2.82 | علاه لعنده باك لازم يقرا الاشتقاق والتكامل؟ | Frame 0 is mid-action: a BAC sheet slides up (f(x) = (x+1)e⁻ˣ, three questions). 😩 pops. «الدالة المشتقة» is highlighted yellow on «الاشتقاق», «التكامل» cyan on «والتكامل», then the red stamp «علاه؟ 🤔» slams down and the sheet shakes |
| 4.27 – 5.13 | تخيّل عندك طوموبيل، | The sheet folds away. A top-down road draws itself (start line, 🏁 at the end) and a car pops at the start |
| 6.01 – 8.26 | وحاب تعرف قدّاش سرعتها في لحظة معيّنة؟ | The car drives up the road and a speedometer pops (needle and digits live, a ⏱ clock above it). On «في لحظة» (7.38): a camera flash, the car freezes at ⏱ 0:30 with a pulsing ring, and the digits turn into «؟». Chip ① «⏱ السرعة في لحظة؟» pops |
| 9.00 – 11.23 | وشحال من مسافة قطعت خلال الرحلة كاملة؟ | The car finishes the trip, leaving a cyan band (the distance covered). On «كاملة»: a dimension line along the whole road and «📏 المسافة كاملة = ؟ km». Chip ② pops |
| 12.53 – 14.62 | السؤال الأول يجاوب عليه الاشتقاق، | Chip ① lights up yellow. On «الاشتقاق» its answer appears: «الاشتقاق x′(t)». Card: v(t) = x′(t), «السرعة = مشتقة الموضع» |
| 15.43 – 17.37 | يعني نعرفو قدّاش الموضع تاع الطوموبيل | The road becomes the vertical axis «الموضع x (km)», and a time axis grows to the right. «⏪ نعاودو الرحلة»: the car replays the trip while a pen linked to it traces x(t) in cyan |
| 17.70 – 19.11 | راه يتبدّل في اللحظة بالضبط. | The car goes back to 30 min. P(0,5 ; 36) glows, with dashed guides to «0,5» and «36». A secant P→Q with Δt (cyan) and Δx (yellow) closes in on P, and its tag counts Δx/Δt ≈ 72 → 80,4 → 86,5 → … On 19.1 it locks as the tangent: «x′(0,5) = 90 km/h». The speedometer shows 90, and the card adds Δx/Δt → x′(0,5) = 90 km/h |
| 20.72 – 22.82 | السؤال الثاني يجاوب عليه التكامل. | Chip ① turns into a green ✓ and chip ② lights up. On «التكامل» its answer appears: «التكامل ∫» |
| 24.31 – 25.83 | تخيّل السرعة تاع الطوموبيل ثابتة: | The curve and the car fade, and the road shrinks into a thin axis relabelled «السرعة v (km/h)» (30, 60, 90). The speedometer flies to the top right and locks at 60 «🔒 ثابتة» |
| 26.70 – 29.24 | 60 كيلومتر فالساعة لمدة ساعتين. | The 60 tick glows and the line v = 60 draws from 0 to 2 h («60 km/h» tag). On «ساعتين»: «2» glows and a ↔ «2 h» dimension appears |
| 30.34 – 32.42 | المسافة هي 120 كيلومتر. | Card d = 60 × 2, then «= 120 km» |
| 33.69 – 38.31 | رياضياً، هذي هي مساحة المستطيل لي تحت منحنى السرعة مع الزمن. | The rectangle under the line fills in cyan, labelled «120 km», and the card adds «= مساحة المستطيل تحت منحنى السرعة». The line glows on «منحنى السرعة», then the time axis on «الزمن» |
| 39.85 – 44.03 | بصح في الواقع، السرعة تتبدّل كل لحظة! كيفاش نحسبو المسافة؟ | The rectangle fades. The 60 line bends into the real speed curve, and a dot runs along it, driving the speedometer. On «كيفاش»: the area under the curve fills and a big «؟» bobs in it |
| 45.65 – 47.86 | نقسمو الوقت لفترات صغيرة بزاف، | Dashed dividers drop at 0,5, 1 and 1,5, with the tag «n = 4 ; Δt = 30 min» |
| 48.85 – 51.46 | نحسبو المسافة في كل فترة، ونجمعوهم كامل. | Four rectangles rise one by one (left endpoints: speeds 0, 90, 60, 90), labelled 0, 45, 30, 45. Card «في كل فترة: المسافة ≈ v × Δt», then on «ونجمعوهم»: d ≈ 0 + 45 + 30 + 45 = 120 km |
| 52.74 – 54.19 | وكل ما نصغّرو هذي الفترات، | The gaps between the curve and the rectangles turn red. The rectangles split 4 → 8 → 16 → 64, with the tag updating Δt. The table card fills: 4 · 30 min · 120 km; 8 · 15 min · 137,8 km; 16 · 7,5 min · 142,4 km |
| 54.57 – 56.45 | نقرّبو أكثر للمسافة الحقيقية. | 64 · ≈ 1,9 min · 143,9 km (cyan). The red gaps almost vanish |
| 57.79 – 59.17 | وهذا بالضبط هو التكامل: | The rectangles melt into the smooth area. Card ∑ v Δt → ∫₀² v(t) dt |
| 59.95 – 61.48 | يجمع التغيّرات الصغيرة | A bright sweep runs from 0 to 2 h, adding the thin slices |
| 61.80 – 63.17 | باش يعطينا النتيجة الكاملة. | d = ∫₀² v(t) dt, then on «الكاملة»: «= 144 km», and the area tag «144 km» glows. Chip ② turns into a green ✓ |
| 64.66 – 66.70 | والاشتقاق والتكامل مرتبطين ببعضاهم: | The speed graph shrinks to the bottom and x(t) redraws on top. A ⇄ badge spins in between the chips. Pills: «الاشتقاق x→v ↓» and «التكامل v→x ↑» |
| 67.77 – 69.92 | الاشتقاق يعطينا معدل التغيّر في لحظة، | A time cursor sweeps both graphs: the tangent to x(t) on top (yellow) and the dot on v(t) below (the same number). The yellow pill and chip ① glow. Card row: «الاشتقاق: التغيّر في لحظة»: x′(t) = v(t) |
| 70.56 – 73.81 | والتكامل يرجّعنا للتغيّر المتراكم خلال مدة. | The cursor sweeps again. The area under v fills up to it, while the top curve lights up to the same time, with a bar «x = … km» counting up to 144. The cyan pill and chip ② glow. Card row: «التكامل: التغيّر المتراكم»: ∫ₐᵇ v(t) dt = x(b) − x(a) |
| 75.39 – 76.36 | وماشي غير فالطوموبيلات! | The graphs fade. Pill «🚗 ماشي غير فالطوموبيلات!» |
| 77.08 – 83.62 | نفس الرياضيات نلقاوها في حساب حركة الكواكب، تصميم الجسور، وحتى نمذجة انتشار الأمراض. | Pill «نفس الرياضيات: الاشتقاق ⇄ التكامل», then three panels, each popping on its word:<br>🪐 a planet on an orbit with its velocity arrow tangent to the path («السرعة في كل لحظة ← الاشتقاق»)<br>🌉 an arch bridge with the load arrows filling the deck («الحمولة الكاملة ← التكامل»)<br>🦠 new cases per day (yellow bell) and the running total (cyan S-curve) («الحالات الجديدة ⇄ المجموع») |
| 85.23 – 85.99 | كومنتي «دالة» | The world dims. CTA card «📲 حاب التطبيق؟», «كومنتي «دالة» 👇». A comment box types «دالة» letter by letter, and the send button taps |
| 86.42 – 88.35 | ونبعثلك تطبيق فيه ڨع واش تحتاج | A reply from the دالة logo: «نبعثلك التطبيق 📲» (notification chime). Three real app screens fan in: «❌ وين غلطت وعلاش», «🎯 نقاط ضعفك», «📝 مواضيع الباك» |
| 88.68 – 89.95 | باش تطلع الرياضيات فالباك | The app footer from `templates/quiz-footer.html`: the logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك», and the Google Play badge |
| 90.1 – 93.0 | *(end of voice)* | The card holds |

## Voiceover (as recorded)

علاه لعنده باك لازم يقرا الاشتقاق والتكامل؟
تخيّل عندك طوموبيل، وحاب تعرف قدّاش سرعتها في لحظة معيّنة؟ وشحال من مسافة قطعت خلال الرحلة كاملة؟
السؤال الأول يجاوب عليه الاشتقاق، يعني نعرفو قدّاش الموضع تاع الطوموبيل راه يتبدّل في اللحظة بالضبط.
السؤال الثاني يجاوب عليه التكامل.
تخيّل السرعة تاع الطوموبيل ثابتة: 60 كيلومتر فالساعة لمدة ساعتين. المسافة هي 120 كيلومتر.
رياضياً، هذي هي مساحة المستطيل لي تحت منحنى السرعة مع الزمن.
بصح في الواقع، السرعة تتبدّل كل لحظة! كيفاش نحسبو المسافة؟
نقسمو الوقت لفترات صغيرة بزاف، نحسبو المسافة في كل فترة، ونجمعوهم كامل. وكل ما نصغّرو هذي الفترات، نقرّبو أكثر للمسافة الحقيقية.
وهذا بالضبط هو التكامل: يجمع التغيّرات الصغيرة باش يعطينا النتيجة الكاملة.
والاشتقاق والتكامل مرتبطين ببعضاهم: الاشتقاق يعطينا معدل التغيّر في لحظة، والتكامل يرجّعنا للتغيّر المتراكم خلال مدة.
وماشي غير فالطوموبيلات! نفس الرياضيات نلقاوها في حساب حركة الكواكب، تصميم الجسور، وحتى نمذجة انتشار الأمراض.
كومنتي «دالة» ونبعثلك تطبيق فيه ڨع واش تحتاج باش تطلع الرياضيات فالباك.

## TikTok / Instagram

**Caption:** علاه تقرا الاشتقاق والتكامل؟ 🚗 الاشتقاق يعطيك السرعة في لحظة، والتكامل يجمعلك المسافة كاملة 📏 ونفس الرياضيات تلقاها في الكواكب، الجسور والأمراض 🪐🌉🦠 كومنتي «دالة» ونبعثلك التطبيق 📲
#bac #bac2027 #الباك #رياضيات #الاشتقاق #التكامل #bacalgerie #دالة #باك_2027

**Pinned comment:** كومنتي «دالة» 👇 ونبعثلك رابط التطبيق 📲 وسؤال صغير 🔥 طوموبيل تمشي بسرعة ثابتة 90 km/h لمدة ساعة ونص. شحال من مسافة قطعت؟ (تلميح: مساحة المستطيل 😉)

**Answer reply (post after a day):** الجواب: 90 × 1,5 = 135 km ✅ هي مساحة المستطيل تحت منحنى السرعة: العرض 1,5 h والطول 90 km/h.

## Check: numbers and claims

**The trip.** t in hours on [0 ; 2], speed in km/h, position in km:
- v(t) = 240 t (2 − t) ((t − 1)² + ¼) = −240t⁴ + 960t³ − 1260t² + 600t.
  - Every factor is ≥ 0 on [0 ; 2], so v ≥ 0: the car never goes backwards.
  - v(0) = v(2) = 0: it starts and ends at rest.
- x(t) = −48t⁵ + 240t⁴ − 420t³ + 300t², with x(0) = 0 and x′(t) = v(t) ✔.
- x(0,5) = −1,5 + 15 − 52,5 + 75 = **36 km** ✔. x(1) = 72. x(2) = −1536 + 3840 − 3360 + 1200 = **144 km** ✔.
- v(0,5) = 240 × 0,5 × 1,5 × 0,5 = **90 km/h** ✔. v(1) = 60.
- v′ = 0 at t = 1 and t = 1 ± √0,375 (≈ 0,388 and 1,612), where v = 240 × 0,625 × 0,625 = 93,75 km/h (the two humps on screen) ✔.
- The speedometer is graduated 0–120 km/h and always shows v(t) for the car's trip time t.

**Derivative (secant → tangent at t = 0,5).** Δx/Δt = (x(0,5 + h) − 36)/h:

| h | Δx/Δt (km/h) |
|---|---|
| 1 | (108 − 36)/1 = 72 |
| 0,5 | (72 − 36)/0,5 = 72 |
| 0,25 | 80,44 |
| 0,1 | 86,52 |
| 0,01 | 89,69 |
| → 0 | 90 = x′(0,5) = v(0,5) ✔ |

On screen h shrinks continuously from 1 to 0,004, and the tag shows the exact slope for the current h (one decimal).

**Constant speed.** 60 km/h × 2 h = 120 km, the area of the 2 × 60 rectangle ✔.

**Riemann sums** (left endpoints, Δt = 2/n h):

| n | Δt | sum |
|---|---|---|
| 4 | 30 min | speeds v(0), v(0,5), v(1), v(1,5) = 0, 90, 60, 90; pieces 0, 45, 30, 45 km; sum **120 km** ✔ |
| 8 | 15 min | 2205/16 = 137,8125 ≈ **137,8 km** ✔ |
| 16 | 7,5 min | 36465/256 = 142,44… ≈ **142,4 km** ✔ |
| 64 | 120/64 = 1,875 ≈ **1,9 min** | 143,90… ≈ **143,9 km** ✔ |

- For this curve, the left sums grow towards the exact value. That is a fact about this function, not a general rule.
- The n = 4 sum lands on 120 km, the same number as the constant-speed case. That is a coincidence: the four sampled speeds average 60 km/h. The table makes it clear that 120 is only a first rough value.

**Integral.** ∫₀² v(t) dt = x(2) − x(0) = **144 km** ✔.
- Since v ≥ 0, the displacement equals the distance travelled.
- The midpoint sums also converge to 144 (155,6; 147,1; 144,8; 144,05 for n = 4, 8, 16, 64).

**The link.**
- Derivative: x′(t) = v(t).
- Fundamental theorem: ∫ₐᵇ v(t) dt = x(b) − x(a).
- During the sweep the tag shows x(t) rounded to the km, ending at 144.

**Hook sheet.** f(x) = (x + 1)e⁻ˣ is a sample exercise. No year is claimed and nothing on it is computed on screen. It is still a valid exercise:
- f′(x) = −x e⁻ˣ;
- the tangent at 0 is y = 1;
- I = ∫₀¹ f(x) dx = [−(x + 2)e⁻ˣ]₀¹ = 2 − 3/e ≈ 0,896 > 0, the area under (C_f) between x = 0 and x = 1 (since f > 0 there).

**Applications** (general statements, no figures):
- Planets: the velocity is the derivative of the position, tangent to the orbit (the arrow).
- Bridges: the total load is the integral of the load spread along the deck.
- Epidemics: the new cases per day are the rate of change of the total, and the total is the integral of the new cases. The two curves are illustrative shapes, not data.

**App claims.** The same as reel 10 (corrections that show where and why you got it wrong, weak points, official BAC papers), on the real screenshots (`shots/`, copied from `reels/10-fn-scenario/shots/`, originally reel 08). The comment box and the reply bubble are a generic mock-up of the CTA, branded only دالة.

## Before rendering
- App footer only, with no old follow line and no header strip. `grep -rnE "تابع|id=\"hdr\"" reels/14-calc/` finds nothing ✔.

## Render
```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/14-calc/index.html renders/14-calc_93s.mp4 30
```
The output is 93.0s, 1080×1920, 30 fps, voice + SFX at about −14 LUFS.
