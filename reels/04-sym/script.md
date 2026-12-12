# Reel 04: h(x) = f(−x), تناظر بالنسبة لمحور التراتيب (69s)

The voiceover is `voice.flac` (63.9s, Darija, supplied by the user as a WAV and converted to FLAC). The scene is timed to it. Speech segments come from `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx from GitHub, no Hugging Face), refined with a finer `silencedetect` pass (0.07s pauses) to pin the coordinates.

No header strip: only the progress bar at the top, and the captions start near the top.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 7.0 | شوف هذي النقطة A إحداثياتها (2، 3)، وراهي على المنحنى (C_f). | The axes grow, (C_f) draws in cyan, A pops at (2;3); dashed projections light up 2 and 3 on the axes; the label A(2;3); (C_f) glows |
| 7.9 – 14.0 | درك إذا عطاوني دالة جديدة: h(x) = f(−x) | The card h(x) = f(−x) builds term by term, with the minus sign in yellow |
| 14.6 – 17.3 | وين تولّي هذي النقطة على المنحنى الجديد (C_h)؟ | Rings pulse around A; the pill «A ↦ ?» |
| 18.3 – 22.9 | تولي في (2، −3)؟ ولا في (−2، 3)؟ | Candidate ① (2;−3): a dashed arrow straight down. Candidate ② (−2;3): a dashed arrow to the left. Two pills |
| 24.4 – 26.6 | الجواب هو (−2، 3)! | ① gets a red ✗ and fades; ② becomes the yellow point A′(−2;3) with a green ✓; its pill turns green |
| 27.5 – 36.0 | علاش؟ لأن الإشارة السالبة راهي داخل f، يعني تتبدّل فاصلة النقطة، أما الترتيبة تبقى نفسها. | The minus inside f(−x) glows; an arc on the x-axis goes 2 → −2 («الفاصلة: 2 → −2»); the segment A–A′ glows at height 3 («الترتيبة: 3 → 3 ✓») |
| 36.9 – 45.7 | بمعنى آخر، كل نقطة إحداثياتها (a، b) على (C_f)، تقابلها النقطة (−a، b) على (C_h). | The rule card (a;b) ∈ (C_f) ⟹ (−a;b) ∈ (C_h) builds; 4 more points on (C_f) hop horizontally to their mirror images |
| 46.7 – 54.1 | هندسيًا، هذا معناه بلي نجيبو المنحنى (C_f) ونديرولو تناظر بالنسبة لمحور التراتيب. | (C_f) glows, then a copy flips over the y-axis and lands on the mirrored points as (C_h) in yellow; the y-axis glows as a mirror; the pill «تناظر بالنسبة لمحور التراتيب» |
| 55.3 – 63.9 | درك جاوبني: إذا كانت عندنا النقطة B(4، −1) على (C_f)، واش هي إحداثيات صورتها على (C_h)؟ | A and A′ dim; B(4;−1) pops on (C_f) with its projections; the pill «صورة B على (C_h) : (? ; ?)»; (C_h) glows |
| 63.5 – 69.0 | (end of voice) | The plane shrinks to the top; the quiz card: ① (−4;1), ② (4;1), ③ (−4;−1), «جاوب في الكومنتار 👇», then the app footer with the Google Play badge |

**Pinned comment:** اكتب رقم الجواب 1 ، 2 ولا 3 👇 والي يشرح علاش يربح احترامنا 😎 الجواب الصحيح نحطوه غدوة 🔥

**Answer reply (post after a day):** الجواب الصحيح ③ (−4 ; −1) ✅ الإشارة السالبة داخل f تبدّل غير الفاصلة: 4 → −4، والترتيبة تبقى −1. لي جاوب ② (4 ; 1) راه دار تناظر بالنسبة لمحور الفواصل، وهذاك تاع −f(x) 😉

**Caption:** وين تروح النقطة كي تولي الدالة f(−x)؟ 🤔 الإشارة السالبة داخل f = تناظر بالنسبة لمحور التراتيب 🪞 | #bac #bac2027 #الباك #رياضيات #الدوال #bacalgerie

**Math check**
- (C_f) is the cubic through (−3;−1.5), (0;0.5), (2;3), (4;−1), built by Lagrange interpolation in the scene, so A(2;3) and B(4;−1) lie exactly on it. It is not even, so (C_h) is visibly different from (C_f).
- h(x) = f(−x). If (a;b) ∈ (C_f) then f(a) = b, so h(−a) = f(a) = b and (−a;b) ∈ (C_h). ✔ This is the reflection about the y-axis.
- A(2;3) → (−2;3). ✔ (2;−3) would be the reflection about the x-axis (the curve of −f).
- Quiz: B(4;−1) → (−4;−1), option ③. ✔ The distractors: (4;1) is −f(x) (x-axis), (−4;1) is −f(−x) (symmetry about the origin).
