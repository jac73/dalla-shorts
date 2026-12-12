# Reel 05: نقطة الدوران في المناقشة البيانية (96s)

**Voice and timing**
- The voiceover is `voice.flac` (90.2s, Darija). You supplied it as WAV audio in a `.mp3` file, and it was converted to FLAC.
- The scene is timed to it. Speech segments come from `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx from GitHub, no Hugging Face), refined with a finer `silencedetect` pass (0.07s pauses) to pin the formulas and the points.
- The intro (0 – 25s) runs on voice time (`I` in the scene).
- From the rule on, the scene keeps its own clock (`T`), and `WARP` maps voice time to scene time, with one anchor per spoken event.

No header strip: only the progress bar at the top, and the captions start near the top.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 5.8 | علابالك تقدر تلقى نقطة الدوران في المناقشة البيانية فثواني، بلا ما ترسم حتى منحنى! | **Hook.** From frame 0, one yellow line spins fast around a glowing point marked «؟», with a short motion trail. The card «نقطة الدوران: (? ; ?)» sits above it. On «فثواني» (3.6s) the line slows, a reticle locks on with a ding, and the card turns green: (0;2) ✓. The line keeps turning slowly around the point |
| 6.7 – 17.4 | شوف معايا هذو الدوال: f_m(x) = mx، g_m(x) = mx + 2، h_m(x) = m(x − 1) | One function at a time: its card appears (the others dim) and **one** line in its colour turns around its own point (cyan, yellow, green) |
| 18.3 – 24.0 | واش تلاحظ؟ كامل فيهم الوسيط m، بصح واش هي نقطة الدوران في كل حالة؟ | The three lines together; every m glows yellow; each card gets «→ (?;?)» |
| 25.1 – 32.7 | الفكرة بسيطة: نبحثو على العدد اللي مضروب في m، ونساويوه بالصفر، والعدد اللي يبقى خارج m هو الترتيبة. | The rule card y = m × (▢) + ▢ with a cyan box «مضروب في m» and a yellow box «خارج m». The pills «▢ = 0 ⇒ x» and «▢ ⇒ y». A white line turns around a «؟» point, with projections to x (cyan) and y (yellow) |
| 33.6 – 42.6 | مثلاً في f_m(x) = mx، نلقاو x = 0، والزيادة هي صفر، إذن نقطة الدوران هي (0;0). | The point slides to the origin and the line turns cyan; «x = 0», the «+0» pops; lock-on (0;0) ✓ |
| 43.5 – 52.8 | في g_m(x) = mx + 2، نفس الشيء x = 0، بصح الزيادة هي 2، إذن نقطة الدوران (0;2). | The point slides to (0;2) and the line turns yellow; the tick 2 lights up; lock-on (0;2) ✓ |
| 53.7 – 65.3 | أما في h_m(x) = m(x − 1)، نساويو x − 1 = 0، نلقاو x = 1، والزيادة صفر، إذن نقطة الدوران (1;0). | The point slides to (1;0) and the line turns green; «x − 1 = 0 ⇒ x = 1», «+0»; lock-on (1;0) ✓ |
| 66.1 – 73.4 | يعني كي تلقى دالة على الشكل m(x − a) + b، نقطة الدوران مباشرة هي (a;b). | The card m(x − a) + b; the point goes back to the generic spot, with projections tagged a and b; ⇒ boxed (a;b) |
| 75.0 – 81.5 | وهذي النقطة مهمة، لأن الدورانية مرتبطة بمعامل التوجيه تاع المماس والمستقيم المقارب المائل. | (C_f): y = x + 1/x appears. The line, around (0;2), turns from m < 0 (0 solutions) to the tangent y = 2 at (1;2), «m = 0». Then the asymptote y = x appears dashed and the line turns parallel to it, «m = 1». A live counter «عدد الحلول» runs throughout |
| 82.4 – 90.2 | درك نختبرك: إذا كانت الدالة f_m(x) = m(x − 3) + 4، واش هي نقطة الدوران؟ | The plane dims. The quiz card: ① (−3;4) ② (4;3) ③ (3;4), «جاوب في الكومنتار 👇», then the app footer with the Google Play badge |
| 90.2 – 96.0 | (end of voice) | The quiz card holds |

The captions follow what is said in the recording, «العدد اللي مضروب في m» and «الدورانية» included. The on-screen math stays exact: the boxes say «مضروب في m», and «▢ = 0 ⇒ x» shows that it is the expression in front of m that is set to 0.

## Post texts

**Pinned comment:** اكتب رقم الجواب 1، 2 ولا 3 👇 والي يشرح كيفاش لقاها يربح احترامنا 😎 الجواب الصحيح نحطوه غدوة 🔥

**Answer reply (post after a day):** الجواب الصحيح ③ (3 ; 4) ✅ اللي مضروب في m هو (x − 3) = 0 ⇒ x = 3، واللي خارج m هو 4 ⇒ y = 4. لي جاوب ① (−3 ; 4) غلط في الإشارة، ولي جاوب ② (4 ; 3) بدّل الفاصلة بالترتيبة 😉

**Caption:** تلقى نقطة الدوران في المناقشة البيانية في ثواني ⏱ بلا ما ترسم حتى منحنى! m(x − a) + b ⇒ (a ; b) | #bac #bac2027 #الباك #رياضيات #المناقشة_البيانية #bacalgerie

## Math check

- **The rule.** For m·A(x) + B(x), the point (x₀ ; B(x₀)) with A(x₀) = 0 is on every line of the family, because there the value doesn't depend on m.
  - f_m = mx gives (0;0) ✔
  - g_m = mx + 2 gives (0;2) ✔ This is also the pivot of the hook.
  - h_m = m(x − 1) gives (1;0) ✔
  - m(x − a) + b gives (a;b) ✔
  - The quiz, m(x − 3) + 4, gives (3;4) ✔ (option ③). Checked with sympy.
- **The example curve** is y = x + 1/x, with the lines D_m : y = mx + 2.
  - x·(f(x) − (mx + 2)) = (1 − m)x² − 2x + 1, for x ≠ 0, and its discriminant is 4m.
  - m < 0: 0 solutions. m = 0: 1 solution (x = 1). 0 < m < 1: 2 solutions. m = 1: 1 solution (x = 1/2). m > 1: 2 solutions. The counter on screen computes exactly this.
- **The tangent through (0;2).** The tangent at t meets x = 0 at y = 2/t, so t = 1 is the only one: y = 2 at (1;2), m = 0 ✔
- **The oblique asymptote.** f(x) − x = 1/x → 0, so y = x, and the parallel line has m = 1 ✔
