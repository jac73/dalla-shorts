# Reel 17: إشارة 1 − ln x فثواني، بلا مشتقة (62 s)

**Status:** rendered. Video: `renders/17-ln-sign_62s.mp4`. Cover: `cover.png`. Voice: `voice.flac` (59.0 s, the owner's recording; the video holds the end card for 3 s more). The times below come from the recording (`tools/align.py` with Whisper small, Whisper medium on the hook, the quiz and the CTA, and a finer silencedetect pass at −30 dB / 0.06 s for word pins).

**Series:** «… فثواني» (one exam move, fast), like reel 05.

**CTA keyword: «دالة».** The voice says «اكتب «دالة» ونبعثلك تطبيق دالة», so the mini pill, the end card, the pinned comment and the caption all use «دالة». The DM automation listens for «دالة», «رابط», «link» and «lien».

## Idea brief

- **Topic:** the sign of 1 − ln x, a step in almost every ln function exercise (here it is f′(x) for f(x) = x(2 − ln x)).
- **Angle:** the exam move that earns the point. Domain first, solve = 0, then the inequality with «ln متزايدة», and two test values only as a check.
- **Hook (0–6 s):** frame 0 is mid-action: the BAC sheet «التمرين الثالث: الدالة اللوغاريتمية» slides up, 😰 pops, «إشارة 1 − ln x» lights up yellow on question 2. Then ⏱️ and a red stamp «بلا مشتقة (1 − ln x)′».
- **Core takeaway:** 1 − ln x > 0 ⇔ ln x < 1 ⇔ x < e, because ln is increasing. The table starts at 0 (with ‖), not at −∞.
- **Visual reason:** one plane with y = ln x and the line y = 1. The expression is positive exactly where the curve is under the line, and they meet at x = e.

## Rules applied

- **By 3 s:** the BAC sheet and «إشارة 1 − ln x في الباك؟» are on screen and in the voice.
- **By about 12 s:** the 4-step checklist (① التعريف ② تنعدم ③ الإشارة ④ الجدول) pops at 6.2–6.9 s, and step 1 is done by 13.7 s.
- **CTA:** mini pill «📲 حاب التطبيق؟ اكتب «دالة» 👇» at 15.6–20.1 s, the pinned comment, the caption, and the end card (typed comment + reply + app footer).
- **Quiz options use letters** (أ / ب / ج) and the card alone states the question.
- **No header strip**, only the progress bar. App footer from `templates/quiz-footer.html`. `grep -rnE "تابع|id=\"hdr\"" reels/17-ln-sign/` finds nothing.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 3.2 | The BAC sheet slides up: f(x) = x(2 − ln x) on ]0 ; +∞[, three questions. 😰 at 0.9. «إشارة 1 − ln x» (question 2) lights up yellow at 2.1 | كي يطلبو منك إشارة واحد ناقص ln x في الباك؟ |
| 3.6 – 6.4 | ⏱️ (4.75), the red stamp «بلا مشتقة (1 − ln x)′» slams in (5.4), the sheet shakes, then shrinks away | أرواح تدّي نقطتها فثواني، بلا مشتقة. |
| 6.2 – 7.4 | The 4 chips pop: ① التعريف ② تنعدم ③ الإشارة ④ الجدول. The plane draws itself | |
| 7.1 – 13.7 | ① lights up. Pill «مجموعة التعريف: x > 0 · D = ]0 ; +∞[» (8.6). The half-plane x ≤ 0 is hatched red «✗ غير معرفة», the positive x-axis glows green (9.3). The sign table appears (11.4): «0» in yellow, then a red «−∞» struck out (13.0) | أول حاجة: مجموعة التعريف: x أكبر من صفر. يعني الجدول يبدا من صفر، ماشي من ناقص ما لا نهاية. |
| 14.6 – 21.4 | ① ✓, ② lights up. Card «1 − ln x = 0», the curve y = ln x draws (18.3), the dashed line y = 1 (19.1), «⇔ ln x = 1», then «⇔ x = e» boxed (20.8): the meeting point drops to e on the axis, «ln e = 1». The table gets the e column and its 0. **Mini CTA pill 15.6–20.1** | نحلّو: واحد ناقص ln x يساوي صفر، يعني ln x يساوي واحد، يعني x يساوي e. |
| 22.3 – 24.3 | ② ✓, ③ lights up. Two pulsing «?» in the table, on each side of e | بصح وين موجبة؟ ووين سالبة؟ |
| 25.4 – 33.0 | Card «1 − ln x > 0», then «⇔ ln x < 1» (28.95): the part of the curve under y = 1 turns green. «لأن ln متزايدة على ]0 ; +∞[» and a green arrow rides up the curve (30.3–30.6). «⇔ x < e» boxed (31.9) and the segment ]0 ; e[ glows on the axis | واحد ناقص ln x أكبر من صفر، يعني ln x أصغر من واحد، و ln متزايدة، يعني x أصغر من e. |
| 33.9 – 42.5 | Test points on the plane. x = 1 (green, on the axis where ln 1 = 0): pill «x = 1: 1 − ln 1 = 1 موجبة ✓», the left «?» becomes «+» (36.8). x = e² (red, the curve is above y = 1 there): pill «x = e²: 1 − ln e² = 1 − 2 = −1 سالبة ✓», the right «?» becomes «−» (42.05) | نتأكدو: x يساوي واحد تعطي واحد، موجبة. x يساوي e مربع تعطي واحد ناقص زوج يساوي ناقص واحد، سالبة. |
| 43.2 – 46.6 | ③ ✓, ④ lights up. The table glows yellow; the plane is tinted green on ]0 ; e[ with a big «+», red on ]e ; +∞[ with a big «−». Pill «+ قبل e · − بعد e» | هذا هو الجدول: زائد قبل e، ناقص بعدها. |
| 46.65 – 53.8 | ④ ✓. The quiz card «جرّب 🔥 وين تنعدم 2 − ln x؟», options pop on each letter: أ) x = 2 · ب) x = e · ج) x = e², then «جاوب فالكومنتار 👇» | درك جرّب: وين تنعدم زوج ناقص ln x؟ أ) زوج، ب) e، ج) e مربع. |
| 54.6 – 59.0 | A comment box types «دالة» (54.9–55.5), sent; a reply from the logo «نبعثلك التطبيق 📲» (55.85). The app footer (56.3) | اكتب «دالة» ونبعثلك تطبيق دالة، فيها قاع واش تحتاج في الرياضيات فالباك. |
| 59.0 – 62.0 | *(end of voice)* The end card holds | |

Captions: word by word, `[k]` yellow for the key words (إشارة, صفر, موجبة / سالبة, x < e…), `[c]` cyan for the formulas' key words. Colour code on the plane: cyan = ln x, yellow = the line y = 1 and e, green = positive / where x < e, red = negative / not defined.

## Voiceover (as recorded)

كي يطلبو منك إشارة واحد ناقص ln x في الباك؟ أرواح تدّي نقطتها فثواني، بلا مشتقة.
أول حاجة: مجموعة التعريف: x أكبر من صفر. يعني الجدول يبدا من صفر، ماشي من ناقص ما لا نهاية.
نحلّو: واحد ناقص ln x يساوي صفر، يعني ln x يساوي واحد، يعني x يساوي e.
بصح وين موجبة؟ ووين سالبة؟
واحد ناقص ln x أكبر من صفر، يعني ln x أصغر من واحد، و ln متزايدة، يعني x أصغر من e.
نتأكدو: x يساوي واحد تعطي واحد، موجبة. x يساوي e مربع تعطي واحد ناقص زوج يساوي ناقص واحد، سالبة.
هذا هو الجدول: زائد قبل e، ناقص بعدها.
درك جرّب: وين تنعدم زوج ناقص ln x؟ أ) زوج، ب) e، ج) e مربع.
اكتب «دالة» ونبعثلك تطبيق دالة، فيها قاع واش تحتاج في الرياضيات فالباك.

## Post package

### When to post
- **Time:** between 17:00 and 20:00 Algeria time (16:00–19:00 UTC), the slot under test.
- **Spacing:** not the same day as reel 16, and at least 6 h after the previous reel.

### Caption
إشارة 1 − ln x في تمرين الدالة اللوغاريتمية 📚 بلا مشتقة: مجموعة التعريف، نحلّو = 0، ومن بعد ln متزايدة ✅ والجدول يبدا من 0 ماشي من −∞ ⚠️ اكتب «دالة» ونبعثلك التطبيق مجاناً 📲

#الدالة_اللوغاريتمية #الباك #bac2027 #رياضيات #دالة

Spell-check before posting: «الدالة اللوغاريتمية», «جدول الإشارة», «مجموعة التعريف».

### Cover
`cover.png`: the BAC sheet at 2.6 s with «إشارة 1 − ln x» lit on question 2, and the title «إشارة 1 − ln x / فثواني… بلا مشتقة». Made with `node tools/cover.js reels/17-ln-sign/index.html 2.6 reels/17-ln-sign/cover.png "إشارة ⁦1 − ln x⁩" "فثواني… بلا مشتقة"` (the math is wrapped in U+2066…U+2069 so it isn't flipped by the right-to-left title).

### Pinned comment (post it and pin it right after publishing)
اكتب «دالة» 👇 ونبعثلك التطبيق مجاناً 📲 فيه تمارين بعد كل درس ومواضيع الباك اللي فاتت 🎯 وجاوب على السؤال اللي فالأخير: أ، ب ولا ج؟ 🔥

### Reply templates (reply to every comment in the first 1–2 hours)
- **«دالة» (a link request), until the DM automation is on:** «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲».
- **A quiz answer, before the reveal:** «👀 شكون غيرك جاوب هكذا؟ الجواب الصحيح نحطوه غدوة 🔥».
- **«علاه ما نعوضش غير قيمة؟»:** «التعويض برك ماشي برهان 😉 فالورقة اكتب: 1 − ln x > 0 ⇔ ln x < 1 ⇔ x < e لأن ln متزايدة. القيم تاع التعويض غير باش تتأكد».
- **Confusion («مافهمتش»):** «قولي وين حبست بالضبط: مجموعة التعريف، x = e ولا الإشارة؟ 👇».
- **A topic request:** «سجّلناها ✍️ إن شاء الله تكون فالريلز الجايين 🔥».

### The answer (after 24 h: post it as a comment and pin it next to the CTA)
الجواب الصحيح ج) x = e² ✅ 2 − ln x = 0 ⇔ ln x = 2 ⇔ x = e². لي جاوب أ) خلط مع 2 − x 😉 ولي جاوب ب) نقل الجواب تاع الريل: e تعطي 2 − 1 = 1 ماشي 0. وزيد: 2 − ln x موجبة قبل e² وسالبة بعدها.

After posting it, reply under the wrong answers: «قريب! 😉 شوف التصحيح فالتعليق المثبّت».

### Story (within 30 minutes of posting)
Share the reel with a **link sticker** to Google Play and a **quiz sticker** with the same question (أ / ب / ج).

## 48-hour scorecard

| Metric | Winners (05 / 10) | Target for reel 17 |
|---|---|---|
| Reach | 30,547 / 79,899 | above the non-viral median of about 1,400 |
| Saves / reach | 3.9% / 4.5% | ≥ 3.5% |
| Shares / reach | 5.3% / 3.9% | ≥ 3.5% |
| Average watch | 15.1 s / 11.0 s | ≥ 14 s (on a 62 s reel) |
| Skipped in the first 3 s | 51% / 64% | ≤ 55% |
| Keyword comments («دالة») | 44 «رابط» on reel 10 | ≥ 20 |

What this reel tests: a short (62 s) «فثواني» reel on one exam step, against the long exercise reels (10, 16). Log the result in `docs/instagram-insights-2026-12.md`.

## Math check

- **The sheet:** f(x) = x(2 − ln x) = 2x − x ln x on ]0 ; +∞[. f′(x) = 2 − (ln x + x · 1/x) = 1 − ln x. ✔ (So the sign of 1 − ln x gives the variations of f: increasing on ]0 ; e], decreasing on [e ; +∞[, maximum f(e) = e(2 − 1) = e.) Question 3 (tangent at x = 1): f(1) = 2, f′(1) = 1, so (T): y = x + 1. ✔
- **Domain:** ln x needs x > 0, so D = ]0 ; +∞[. In the table, 1 − ln x is not defined at 0: the double bar ‖ under 0. ✔
- **Zero:** 1 − ln x = 0 ⇔ ln x = 1 ⇔ x = e ≈ 2.718. ✔
- **Sign:** ln is strictly increasing on ]0 ; +∞[ and ln e = 1, so ln x < 1 ⇔ x < e. Hence 1 − ln x > 0 on ]0 ; e[ and < 0 on ]e ; +∞[. ✔
- **Checks:** x = 1: 1 − ln 1 = 1 − 0 = 1 > 0. x = e² ≈ 7.389: 1 − ln e² = 1 − 2 = −1 < 0. ✔ (The test values only confirm; the inequality is the proof. 1 − ln 3 ≈ −0.099 was dropped from the first draft because it is too close to 0 to be convincing.)
- **The plane:** x from −0.8 to 8.4 and y from −2.4 to 2.5, so e and e² (7.39) are both visible, and ln(e²) = 2 is under the top edge. The curve is drawn from x = e^(−2.7) ≈ 0.067. ✔
- **Quiz:** 2 − ln x = 0 ⇔ ln x = 2 ⇔ x = e² → **ج**. أ) x = 2 gives 2 − ln 2 ≈ 1.31 ≠ 0. ب) x = e gives 2 − 1 = 1 ≠ 0. ✔
