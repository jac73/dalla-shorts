# Reel 05: نقطة الدوران في المناقشة البيانية (84s)

**No voice yet.** The timings below are estimates from the script, at about 2.5 words per second with the formulas read slower. Record the voice along this table.
- Once it is recorded, put `voice.flac` in this folder and uncomment `window.VOICE` and `window.SFX_GAIN` in `index.html`.
- Then run `python3 tools/align.py reels/05-pivot/voice.flac` and copy the segment times into `V`, and the matching anchors into `T`.

No header strip: only the progress bar at the top, and the captions start near the top.

## The hook (0 – 5.4s)

From frame 0, a yellow line spins fast around a glowing point, with a cyan motion trail, over a curve. The red BAC stamp «ناقش بيانياً حسب قيم الوسيط m» slams in.

A live counter «عدد الحلول: 0 / 2» flickers as the line crosses the curve. Green dots mark the intersections, and a tick sounds at each change.

On «فثواني» a stopwatch starts. On «بلا ما ترسم حتى منحنى» a red eraser wipes the curve away, the line slows to a stop, and a reticle locks onto the point: **(0;2)** with a ding, and the stopwatch freezes green at 1.8 s. The payoff lands inside 5 seconds.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 4.8 | علابالك تقدر تلقى نقطة الدوران في المناقشة البيانية فثواني، بلا ما ترسم حتى منحنى! | The hook above |
| 5.4 – 13.6 | شوف معايا هذو الدوال: f_m(x) = mx، g_m(x) = mx + 2، h_m(x) = m(x − 1) | Three cards (cyan, yellow, green). Each family appears as a fan of lines that turn gently, meeting at (0;0), (0;2) and (1;0) |
| 14.2 – 20.4 | واش تلاحظ؟ كامل فيهم الوسيط m، بصح واش هي نقطة الدوران في كل حالة؟ | The three fans together; every m glows yellow; each card gets «→ (?;?)» |
| 21.2 – 29.2 | الفكرة بسيطة: نبحثو على اللي مضروب في m ونساويوه بالصفر، واللي يبقى خارج m هو الترتيبة. | The rule card y = m × (▢) + ▢, with a cyan box «مضروب في m» and a yellow box «خارج m». Pills «▢ = 0 ⇒ x» and «▢ ⇒ y». In the plane a line turns around a «؟» point, with a cyan projection to x and a yellow one to y |
| 30.0 – 37.2 | مثلاً في f_m(x) = mx، نلقاو x = 0، والزيادة هي صفر، إذن نقطة الدوران هي (0;0). | The point slides to the origin and the line turns cyan; «x = 0», a ghost «+0» pops; lock-on (0;0) ✓ |
| 38.0 – 45.4 | في g_m(x) = mx + 2، نفس الشيء x = 0، بصح الزيادة هي 2، إذن نقطة الدوران (0;2). | The point slides to (0;2) and the line turns yellow; the tick 2 lights up; lock-on (0;2) ✓ |
| 46.2 – 54.6 | أما في h_m(x) = m(x − 1)، نساويو x − 1 = 0، نلقاو x = 1، والزيادة صفر، إذن نقطة الدوران (1;0). | The point slides to (1;0) and the line turns green; «x − 1 = 0 ⇒ x = 1», «+0»; lock-on (1;0) ✓ |
| 55.4 – 62.4 | يعني كي تلقى دالة على الشكل m(x − a) + b، نقطة الدوران مباشرة هي (a;b). | The card m(x − a) + b with (x − a) cyan and + b yellow; the point goes back to the generic spot, with projections tagged a and b; ⇒ boxed (a;b) |
| 63.2 – 70.9 | وهذي النقطة مهمة، لأن الدوران مرتبط بمعامل التوجيه تاع المماس والمستقيم المقارب المائل. | (C_f) comes back (the hook's curve). The line, around (0;2), turns from m < 0 (0 solutions) to the tangent y = 2 at (1;2), «m = 0», 1 solution. Then the asymptote y = x appears dashed and the line turns parallel to it, «m = 1», 1 solution. The solution counter is live again |
| 71.7 – 78.2 | درك نختبرك: إذا كانت الدالة f_m(x) = m(x − 3) + 4، واش هي نقطة الدوران؟ | The plane dims. The quiz card: ① (−3;4) ② (4;3) ③ (3;4), «جاوب في الكومنتار 👇», then the app footer with the Google Play badge |
| 78.2 – 84.0 | (end of voice) | The quiz card holds |

## Wording changes from the script you sent

Record with these:

1. «علالالك» became **«علابالك»**, which looks like a typo.
2. «نبحثو على **العدد** اللي مضروب في m … والعدد اللي يبقى خارج m» became **«نبحثو على اللي مضروب في m … واللي يبقى خارج m»**. What is multiplied by m is an expression (x, x − 1), not a number, so «العدد» would be wrong for h_m.
3. «لأن **الدورانية** مرتبطة» became **«لأن الدوران مرتبط»**, because «الدورانية» isn't a term students will meet.

## Post texts

**Pinned comment:** اكتب رقم الجواب 1، 2 ولا 3 👇 والي يشرح كيفاش لقاها يربح احترامنا 😎 الجواب الصحيح نحطوه غدوة 🔥

**Answer reply (post after a day):** الجواب الصحيح ③ (3 ; 4) ✅ اللي مضروب في m هو (x − 3) = 0 ⇒ x = 3، واللي خارج m هو 4 ⇒ y = 4. لي جاوب ① (−3 ; 4) غلط في الإشارة، ولي جاوب ② (4 ; 3) بدّل الفاصلة بالترتيبة 😉

**Caption:** تلقى نقطة الدوران في المناقشة البيانية في ثواني ⏱ بلا ما ترسم حتى منحنى! m(x − a) + b ⇒ (a ; b) | #bac #bac2027 #الباك #رياضيات #المناقشة_البيانية #bacalgerie

## Math check

- **The rule.** For m·A(x) + B(x), the point (x₀ ; B(x₀)) with A(x₀) = 0 is on every line of the family, because there the value doesn't depend on m.
  - f_m = mx gives x = 0, y = 0, so (0;0) ✔
  - g_m = mx + 2 gives x = 0, y = 2, so (0;2) ✔
  - h_m = m(x − 1) gives x = 1, y = 0, so (1;0) ✔
  - m(x − a) + b gives (a;b) ✔
  - The quiz, m(x − 3) + 4, gives (3;4) ✔ (option ③). Checked with sympy.
- **The example curve** in the hook and in «why it matters» is y = x + 1/x, with the lines D_m : y = mx + 2 through (0;2).
  - x·(f(x) − (mx + 2)) = (1 − m)x² − 2x + 1, for x ≠ 0, and its discriminant is 4m.
  - m < 0: 0 solutions. m = 0: 1 solution (the double root x = 1). 0 < m < 1: 2 solutions. m = 1: 1 solution (x = 1/2). m > 1: 2 solutions (roots of opposite signs). The vertical line x = 0 is never in the domain, so 0 solutions. The counter on screen computes exactly this.
- **The tangent through (0;2).** The tangent at t meets x = 0 at y = 2/t, so t = 1 is the only one: y = 2 at (1;2), slope m = 0 ✔
- **The oblique asymptote.** f(x) − x = 1/x → 0, so y = x, and the parallel line D_m has m = 1 ✔
