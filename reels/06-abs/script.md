# Reel 06: منحنى |f(x)|: الحيلة تاع القيمة المطلقة (81.5s)

The voiceover is `voice.flac` (77.3s, Darija, supplied by the user as a WAV and converted to FLAC). The scene is timed to it. Speech segments come from `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx from GitHub, no Hugging Face).

No header strip: only the progress bar at the top, and the captions start near the top.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 2.0 | تخيل عندك منحنى دالة، | The axes grow and (C_f) draws in cyan |
| 2.5 – 5.3 | والأستاذ قالك ارسم منحنى القيمة المطلقة تاعها! | The card y = \|f(x)\| |
| 6.7 – 9.1 | هل لازم تعاود ترسم المنحنى كامل من الصفر؟ | White points of \|f\| get plotted one by one; the pill «نعاود نرسمو من الصفر؟ 😩» |
| 10.1 – 10.3 | لا! | The pill is struck through in red with «لا!»; the points turn red and vanish |
| 10.9 – 14.1 | عندك حيلة بسيطة تخليك ترسمه في ثواني. | The pill «💡 حيلة بسيطة · ⏱ في ثواني» |
| 15.0 – 17.5 | أول حاجة، نرسمو المنحنى الأصلي (C_f). | 3 step cards appear; step 1 «نرسمو (C_f)» lights up; (C_f) glows |
| 18.2 – 20.4 | درك نركزو على محور الفواصل x. | The x-axis glows |
| 21.3 – 24.9 | أي جزء من المنحنى راه فوق محور الفواصل، نخلوه كيما راه. | The half-plane above the axis tints green; the parts above glow, then turn yellow (they belong to (C_\|f\|)); step 2 ✓ |
| 25.7 – 28.4 | أما الجزء اللي راه تحت المحور، نقلبوه للفوق، | The half-plane below tints red; the parts below turn red, then flip up over the x-axis and turn yellow; step 3 ✓ |
| 28.9 – 31.3 | كيما لوكان عندك مرآة على محور الفواصل! | The x-axis glows yellow as a mirror («🪞 مرآة: محور الفواصل»); dashed arrows go from (x ; f(x)) to (x ; −f(x)); the old parts stay as a dashed ghost; label (C_\|f\|) |
| 32.0 – 35.7 | علاش؟ لأن القيمة المطلقة ديما موجبة أو تساوي صفر. | The card \|f(x)\| ≥ 0, the «≥ 0» lights up on «أو تساوي صفر» |
| 36.6 – 43.1 | يعني رياضياً: إذا كان f(x) ≥ 0، فإن \|f(x)\| = f(x) | The cases card builds its first line; B(−1 ; 4) pulses on the curve, it stays: f(−1) = 4 ⇒ \|f(−1)\| = 4 |
| 43.9 – 49.8 | وإذا كان f(x) < 0، فإن \|f(x)\| = −f(x) | Second line, with −f(x) in yellow; A(2 ; −2) on (C_f) jumps up to A′(2 ; 2): f(2) = −2 ⇒ \|f(2)\| = 2 |
| 50.4 – 54.5 | وبالتالي، باش ترسم منحنى: y = \|f(x)\| | The card y = \|f(x)\| again; the whole (C_\|f\|) glows |
| 54.8 – 58.3 | تخلي الجزء الموجب كما هو، وتقلب الجزء السالب للأعلى. | Steps 2 and 3 come back; the flip is replayed (red → yellow) |
| 58.9 – 61.5 | بصح انتبه! هذي قاعدة مهمة بزاف في الباك. | The red pill «⚠️ قاعدة مهمة بزاف في الباك» |
| 62.2 – 67.9 | إذا عطاوك منحنى (C_f)، تقدر تستنتج منه مباشرة منحنى (C_\|f\|). | The card (C_f) ⟹ (C_\|f\|) builds; (C_\|f\|) glows |
| 68.7 – 73.2 | درك سؤال ليك: إذا كانت الدالة f سالبة تماماً على مجال معين، | Back to (C_f) alone; the interval I = ]1 ; 4[ glows red on the x-axis and the arc under it is shaded; the pill «f(x) < 0 على I» |
| 73.8 – 77.3 | كيفاش تكون الدالة \|f\| على نفس المجال؟ | A yellow «؟» above I; the plane shrinks to the top; the quiz card: ① \|f\| = f سالبة تماماً, ② \|f\| = −f موجبة تماماً, ③ \|f\| = 0 معدومة, «جاوب في الكومنتار 👇», then the app footer with the Google Play badge |
| 77.3 – 81.5 | (end of voice) | The quiz card holds |

**Pinned comment:** اكتب رقم الجواب 1 ، 2 ولا 3 👇 ولي يشرح علاش يربح احترامنا 😎 الجواب الصحيح نحطوه غدوة 🔥

**Answer reply (post after a day):** الجواب الصحيح ② ✅ على المجال I لي فيه f(x) < 0 عندنا |f(x)| = −f(x) > 0، يعني |f| موجبة تماماً، و (C_|f|) هو نظير (C_f) بالنسبة لمحور الفواصل على هذاك المجال 🪞 ① غالطة لأن القيمة المطلقة عمرها ما تكون سالبة، و ③ غالطة لأن f ما تنعدمش على I.

**Caption:** كيفاش ترسم منحنى |f(x)| في ثواني؟ 🪞 الجزء لي فوق محور الفواصل يبقى، والجزء لي تحتو نقلبوه للفوق | #bac #bac2027 #الباك #رياضيات #الدوال #القيمة_المطلقة #bacalgerie

**Math check**
- (C_f) is f(x) = 0.2(x + 3)(x − 1)(x − 4). Its roots are −3, 1, 4, so f ≥ 0 on [−3 ; 1] ∪ [4 ; +∞[ and f < 0 on ]−∞ ; −3[ ∪ ]1 ; 4[. On screen it is drawn for x ∈ [−3.55 ; 4.75] (f(−3.55) ≈ −3.78, f(4.75) ≈ 4.36), so both negative parts are visible.
- B: f(−1) = 0.2 × 2 × (−2) × (−5) = 4 ≥ 0, so |f(−1)| = 4 and B(−1 ; 4) stays on (C_|f|). ✔
- A: f(2) = 0.2 × 5 × 1 × (−2) = −2 < 0, so |f(2)| = −f(2) = 2 and A(2 ; −2) goes to A′(2 ; 2). ✔
- The flip draws y = f(x)·cos(πp) on the negative parts; at p = 1 this is −f(x) = |f(x)|, the reflection over the x-axis. ✔
- |f(x)| = f(x) if f(x) ≥ 0, and −f(x) if f(x) < 0; |f(x)| ≥ 0 always. ✔
- Quiz: if f(x) < 0 for every x in I, then |f(x)| = −f(x) > 0 on I: |f| is strictly positive there, and (C_|f|) is the reflection of (C_f) over the x-axis on I. Answer ②. ✔ In the example I = ]1 ; 4[ (the minimum of f there is about −2.52 at x ≈ 2.69).
