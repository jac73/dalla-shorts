# Post 01: the bac simulation (carousel, 8 images)

1080 × 1350 (4:5). Upload `01` to `08` in that order. Screens: app 1.7.0, the owner's screenshots of 28 Dec 2026 (شعبة تقني رياضي).

**Idea:** the bac has started and you're still in bed. The phone is tucked in under a blanket made of exam paper, with the exam clock running. The next slides are that paper: read, solve, mark, see where the marks went, know your expected mark. The bed comes back, made, on the last slide.

| # | Slide | What it says |
|---|---|---|
| 1 | Cover | الباك بدا… وانت مازالك في الفراش! |
| 2 | ① Exam day | Two official topics, the clock running, choose one |
| 3 | ② On paper | Solve on paper, each question with its marks, flag the doubtful ones |
| 4 | ③ Marking | The model solution drawn, and steps that earn marks even when the result is wrong |
| 5 | ④ Lost marks | Every lost mark by name |
| 6 | Save this one | What each theme is worth out of 20, for four streams |
| 7 | Expected mark | From ؟/20 to 12.25/20 |
| 8 | CTA | One full bac exercise free, «رابط», the app footer |

## When to post
Just before 18:00 Algeria time, at least 6 h after the last reel.

## Caption
الباك بدا… وانت مازالك في الفراش 😴 لو كان بصح، شحال تجيب في الرياضيات؟

محاكاة الباك في تطبيق دالة: مواضيع رسمية حتى بكالوريا 2026 بالوقت الرسمي، تحل على الورق، تصحّح ورقتك خطوة بخطوة، وتعرف وين ضاعو النقاط وعلامتك المتوقعة 🎯

احفظ الصورة 6 💾 فيها شحال تسوى الدوال والمتتاليات والاحتمالات في شعبتك.

اكتب «رابط» ونبعثلك التطبيق 📲 تنزيلو مجاني، وفيه تمرين باك كامل مجاني. باقي المواضيع مع دالة+.

#الباك #bac2027 #رياضيات #محاكاة_الباك #دالة

## Pinned comment (right after publishing)
اكتب «رابط» 👇 ونبعثلك التطبيق 📲 وقولنا: شحال راك حاب تجيب في رياضيات الباك؟ 🎯

## Replies
- **«رابط»:** بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو 📲
- **«واش كلش مجاني؟»:** التطبيق مجاني، وفيه تمرين باك كامل مجاني تجرّب بيه. باقي مواضيع الباك مع دالة+ 👌
- **«واش كاين شعبتي؟»:** كاين علوم تجريبية، رياضيات، تقني رياضي وتسيير واقتصاد ✅
- **«علاه 4سا 30د؟»:** هذا وقت رياضيات وتقني رياضي. علوم وتسيير: 3سا 30د ⏱️

## Story (within 30 minutes)
Share the post with a Google Play link sticker and a poll: «لو الباك غدوة، تجيب 10 في الرياضيات؟» إيه / مازال.

## At 48 h
Saves / reach and shares / reach, both against 3.5%; «رابط» comments; and how many people reached slide 6.

## Checks
- **Slide 3:** u₁ = 2×1 + 3×0 + 4 = 6 and u₂ = 2×6 + 3×1 + 4 = 19. The closed form on the paper, 8×2ⁿ − 3n − 7, gives 6 and 19 too ✔
- **Slide 4:** the curve fits f(x) = 1 − (x² + x − 1)e⁻ˣ: f(−1) = 1 + e, f(0) = 2, f′(0) = −2, so (T): y = −2x + 2 ✔
- **Slide 6:** average marks per theme over the official topics in the app (`exercises.points` by `theme`, live database, 28 Dec 2026), written to the quarter point as in the app. The bars use the exact averages. Technical maths matches the owner's screenshot ✔

  | Stream | Topics | الدوال | Rest |
  |---|---|---|---|
  | علوم تجريبية | 17 (2018–2026) | 7.471 | المتتاليات 4.765, الاحتمالات 3.529, المركّبة 2.588, اختيار من متعدد 1.647 |
  | رياضيات | 7 (2022–2026) | 7 | الحسابيات 4.714, المركّبة 3, الاحتمالات 2.857, المتتاليات 1.857, اختيار من متعدد 0.571 |
  | تقني رياضي | 5 (2022–2026) | 7 | الحسابيات 4.8, المتتاليات 4.2, الاحتمالات 3.2, اختيار من متعدد 0.8 |
  | تسيير واقتصاد | 7 (2022–2026) | 12.571 | المتتاليات 4, اختيار من متعدد 3.429 |

  Not every year is there: technical maths has no 2023 or 2024.
- **Slide 7:** the expected mark needs 3 exercises in 2 themes (`ExamProgress`). Only one exercise per stream is free, so the caption says the rest is with دالة+.
- The report's line «الوقت: 1د من 4سا 30د» is left out on purpose: it shows the screenshots come from a quick test.

## Rebuild
`npm ci`, then `CHROMIUM_PATH=/opt/pw-browsers/chromium node posts/01-exam-simulation/make.js` (add slide numbers to draw only those).
