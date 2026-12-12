# Reel 09: المعادلات التفاضلية: y′ = ay (104s)

The voiceover is `voice.flac` (99.6s, Darija, recorded outside this repo). The scene is timed to it. Speech segments come from `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx, model from the GitHub releases, no Hugging Face). Whisper small was too rough on the formulas, so the same segments were transcribed again with Whisper large-v3, also from the sherpa-onnx GitHub releases. Shorter pauses inside the formula segments (`silencedetect` at −30 dB, 0.08s) place each piece of math on the word that says it.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 2.3 | تخيّل معايا بلي عندك بكتيريا في مخبر | A Petri dish with a single bacterium; «🦠 العدد: 1» |
| 3.0 – 4.5 | وكل دقيقة يتضاعف عددها | A «⏱ الدقيقة n» counter. Each minute every bacterium splits: 1, 2, 4, 8 … 128 |
| 5.4 – 8.3 | مع العلم أن سرعة تكاثر البكتيريا مرتبطة بعددها الحالي | «سرعة النمو: n في الدقيقة» next to «العدد: n»; a cyan «+4», «+8», «+16» … rises each minute |
| 8.6 – 10.8 | يعني كلما يزيد العدد تزيد سرعة النمو | Green ⬆ arrows on both pills |
| 12.2 – 17.6 | السؤال: كيفاش نقدروا نتوقعوا شحال يولي عددها بعد ساعة؟ ولا حتى بعد يوم؟ | «⏱ بعد ساعة: ؟» and «📅 بعد يوم: ؟»; question marks around the full dish |
| 18.9 – 25.2 | وهنا نقدروا نمثلوا هذي العلاقة بمعادلة رياضية: y′ = ay | The dish shrinks. y′ (سرعة النمو), =, a (عدد ثابت) and y (العدد) appear one by one, each on its spoken word |
| 26.0 – 27.9 | وهذي نسميوها معادلة تفاضلية | A «معادلة تفاضلية» stamp |
| 29.0 – 32.3 | بصح واش هي الدالة اللي مشتقتها تساوي نفسها مضروبة في عدد ثابت؟ | The plane. The colony's counts become points (0;1), (1;2), (2;4), (3;8); «f′(x) = a·f(x) ؟» and a big ؟ |
| 33.7 – 38.9 | جرّب معايا الدالة الأسية: f(x) = Ce^{ax} | The curve y = Ce^{ax} draws through the four points (here C = 1, a = ln 2), and each point flashes as it is reached |
| 39.9 – 47.5 | كي نشتقوها نلقاو: f′(x) = aCe^{ax} = a f(x) | The card builds term by term. A point slides along the curve with its height f (yellow) and its tangent f′ (cyan): the steeper the slope, the taller the point |
| 48.3 – 50.2 | يعني لقينا الدالة اللي تحقق المعادلة | «✓ تحقق المعادلة y′ = ay» |
| 51.4 – 61.7 | إذن حلول المعادلة التفاضلية y′ = ay هي الدوال من الشكل: f(x) = Ce^{ax} | The family y = Ce^{ax} fans out (C = 3, 2, 1, ½, −½, −1.5, −3) and the boxed formula lights up: «f(x) = C» then «e^{ax}» |
| 62.4 – 66.5 | وين C عدد حقيقي ثابت، و a عدد حقيقي غير معدوم | «C ∈ ℝ ثابت» and «a ∈ ℝ* غير معدوم». The intercepts (0; C) glow on the y-axis, labelled C |
| 67.7 – 73.2 | بصح في تمارين الباك ما يطلبوش منك غير الحل العام، ممكن يعطيوك شرط إضافي باش تحدد قيمة C | «⚠️ في الباك: ماشي غير الحل العام», then «شرط إضافي ⇒ نحددو C» |
| 74.3 – 79.7 | مثلاً إذا عطاوك: f′ = f و f(0) = −3 | The plane slides up. The card «f′ = f (a = 1) ; f(0) = −3» builds; the family turns into Ce^{x}; the point (0; −3) pulses |
| 80.8 – 86.5 | نعوضوا في الحل العام ونلقاو: f(x) = −3eˣ | «f(0) = Ce⁰ = C = −3»; one curve slides from C = 1 down to C = −3 and lands on the point, which turns green; the other curves fade; boxed «f(x) = −3eˣ» |
| 87.5 – 90.5 | وهكذا نكونوا لقينا الحل اللي يحقق المعادلة والشرط مع بعض | «✓ يحقق المعادلة والشرط مع بعض» |
| 91.7 – 103.5 | درك نختبر فهمك: إذا كانت f′ = 2f و f(0) = 3، واش هي عبارة الدالة؟ | The quiz card: ① 2e^{3x} ② 3e^{2x} ③ e^{2x} + 3, «جاوب في الكومنتار 👇», then the app footer with the Google Play badge |

**Quiz answer** (for the reply to comments): ② f(x) = 3e^{2x}. Here a = 2 and C = f(0) = 3.

**Pinned comment:** الجواب الصحيح هو 1، 2 ولا 3؟ 🤔 اكتب رقمك وقولنا كيفاش لقيت C 👇 ولي عندو سؤال في المعادلات التفاضلية يكتبو هنا 🔥

**Caption:** المعادلات التفاضلية y′ = ay في دقيقة ونص 🦠📈 من البكتيريا للحل العام Ce^{ax} وكيفاش تحدد C بالشرط تاع الباك | #bac #bac2027 #الباك #رياضيات #المعادلات_التفاضلية #الدالة_الأسية #bacalgerie

**Math check**
- Doubling every minute: N(t) = 2ᵗ = e^{(ln 2)t}, so N′(t) = (ln 2)·N(t). That is y′ = ay with a = ln 2 ≈ 0.693, and the growth speed is proportional to the number. ✔
- The increase during minute k is 2ᵏ − 2ᵏ⁻¹ = 2ᵏ⁻¹, the number at the start of that minute. That is why «+4» rises when the count goes from 4 to 8, and why the speed pill shows the current count. ✔
- The points (0;1), (1;2), (2;4), (3;8) lie on y = e^{(ln 2)x} = 2ˣ, the curve drawn (C = 1). ✔
- f(x) = Ce^{ax} ⇒ f′(x) = aCe^{ax} = a·f(x). ✔ On screen, the tangent's slope is always a × the height.
- The general solution of y′ = ay (a ∈ ℝ*) is y = Ce^{ax}, C ∈ ℝ, and C = f(0) because e⁰ = 1. ✔
- Example: f′ = f gives a = 1; f(0) = Ce⁰ = C = −3, so f(x) = −3eˣ. Check: f′(x) = −3eˣ = f(x) and f(0) = −3. ✔
- Quiz: f′ = 2f gives a = 2; f(0) = 3 gives C = 3, so f(x) = 3e^{2x}. Check: f′(x) = 6e^{2x} = 2f(x) and f(0) = 3. ✔ The distractors fail: 2e^{3x} has f′ = 3f and f(0) = 2; for e^{2x} + 3, f′ = 2e^{2x} ≠ 2f and f(0) = 4.
