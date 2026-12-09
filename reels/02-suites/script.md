# Reel 02: المتتاليات: 3 أسئلة غير مباشرة في الباك (103s)

The voiceover is `voice.flac` (101.4s, Darija, recorded outside this repo). The scene is timed to it. Speech segments were found with `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx from GitHub, no Hugging Face).

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 3.6 | راك تعرف تحسب الحد العام تاع المتتالية، وتحسب المجموع، | A BAC exam sheet: questions 1 and 2 get green ticks |
| 4.3 – 8.5 | بصح كي يجيك سؤال غير مباشر في الباك تتخلط وما تعرفش منين تبدأ؟ | A «سؤال غير مباشر» stamp, a red tangled scribble, question marks, and the sheet shakes |
| 9.3 – 13.3 | اليوم عندي ليك 3 أسئلة لازم تعرف كيفاش تتعامل معاهم! | 3 tiles: geometric sum, uₙ ∈ ℕ, P(n) ⇒ P(n+1) |
| 14.4 – 21.6 | السؤال الأول: إذا عطاوك مجموع حدود متتالية هندسية، كيفاش تحسبو دون ما تجمع حد بحد؟ | The «سؤال 1/3» badge; bars 1, 2, 4, 8, 16, 2ⁿ rise; «1+2+4+8+16+⋯» gets struck through |
| 22.5 – 29.1 | مثلاً: Sₙ = 1 + 2 + 4 + ⋯ + 2ⁿ | The formula builds term by term, and each bar lights up as its term is read |
| 30.3 – 36.2 | هنا لازم تتعرف بلي عندك متتالية هندسية أساسها 2، وتطبق قانون المجموع: | ×2 arcs between the bars, pills q = 2 and u₀ = 1, then the law Sₙ = u₀ × (1 − qⁿ⁺¹)/(1 − q) with «عدد الحدود = n+1» |
| 36.7 – 45.1 | Sₙ = (1 − 2ⁿ⁺¹)/(1 − 2) = 2ⁿ⁺¹ − 1 | Numerator, denominator, then the boxed result; 1, 2, 4, 8 stack next to 16 and a 1-unit gap glows: 1+2+4+8 = 15 = 16 − 1 ✓ |
| 46.4 – 53.9 | السؤال الثاني: إذا قالك أثبت أن عبارة معينة عدد طبيعي، كيفاش تتصرف؟ مثلاً: | The bars morph into dominoes, then «uₙ ∈ ℕ ?» |
| 54.4 – 57.7 | uₙ = (5ⁿ − 1)/4 | The card builds; values 0, 1, 6, 31 pop above u₀ to u₃ |
| 58.9 – 63.9 | نقدروا نستعملوا البرهان بالتراجع، نتحققوا في البداية، ومن بعد نثبتوا أن: | A cyan sweep along the dominoes; u₀ = 0 turns green ✓; a bracket appears under uₙ, uₙ₊₁ |
| 64.4 – 72.9 | uₙ₊₁ = 5uₙ + 1. وبما أن uₙ عدد طبيعي، فإن uₙ₊₁ كذلك عدد طبيعي. | The boxed card plus its derivation; domino n knocks over n+1; uₙ ∈ ℕ ⇒ uₙ₊₁ ∈ ℕ ✓ |
| 74.0 – 82.0 | السؤال الثالث: كي يقولك برهن أن خاصية صحيحة من أجل كل n، واش هي مراحل البرهان بالتراجع؟ | The dominoes stand back up, relabelled P(0) … P(n+1); «∀n ≥ n₀ : P(n) ?»; 3 step cards appear |
| 82.5 – 92.3 | أولاً نتحققوا من صحة الخاصية في البداية، ثانياً نفرضوا صحتها من أجل رتبة n، وثالثاً نثبتوا صحتها من أجل n+1. | Steps light up in turn (التحقق, الفرض, الإثبات); P(0) falls, P(n) falls, then P(n+1) |
| 92.8 – 95.3 | هكذا نكونوا أثبتنا الخاصية بالتراجع! | All the dominoes fall in a cascade; «صحيحة من أجل كل n ✓» |
| 96.3 – 103.5 | درك قولي في التعليقات: واش مراكش فاهم ايڨزاكت فالفصل الاول فالرياضيات؟ | The CTA card: ✅ فاهم / 🤏 شوية / ❌ مافهمتش, «جاوب في الكومنتار 👇», the app footer with the Google Play badge |

**Pinned comment:** لي فاهم يكتب "فاهم ✅"، ولي مازال يكتب السؤال لي حابسو 👇 الريل الجاي نشرحو عليه 🔥

**Caption:** 3 أسئلة غير مباشرة في المتتاليات لازم تعرفهم قبل الباك 📚 المجموع الهندسي، عدد طبيعي، البرهان بالتراجع | #bac #bac2027 #الباك #رياضيات #المتتاليات #bacalgerie

**Math check**
- 1 + 2 + ⋯ + 2ⁿ has n + 1 terms, with q = 2 and u₀ = 1, so Sₙ = (1 − 2ⁿ⁺¹)/(1 − 2) = 2ⁿ⁺¹ − 1. For n = 3: 1+2+4+8 = 15 = 2⁴ − 1. ✔
- uₙ = (5ⁿ − 1)/4: u₀ = 0, u₁ = 1, u₂ = 6, u₃ = 31. 5uₙ + 1 = (5ⁿ⁺¹ − 5)/4 + 4/4 = (5ⁿ⁺¹ − 1)/4 = uₙ₊₁. ✔
