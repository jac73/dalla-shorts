# Reel 08: دالة, the app promo (39.5s)

For Google Play, Google Ads, TikTok and Instagram Reels. The voiceover is `voice.flac` (37.9s, Darija, supplied by the app owner). The scene is timed to it. Speech segments were found with `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx from GitHub, no Hugging Face).

## The idea

**«دالة» means "function".** The whole video is one graph: **مستواك as a function of الوقت**.

- **The hook (0–3s):** a concrete pain every BAC student knows. The 3AS chapter cards (الدوال العددية، الأسية، اللوغاريتمية، المتتاليات، التكامل، الاحتمالات، المركبة، الفضاء) slam down into a messy tower, with a thud and a shake on each impact. A 😰 student stands next to it («حاصل»). On «وين تبدا؟» a 👈 hand hops from card to card and can't choose, the face turns 🤯, and the tower wobbles and collapses into the graph.
  - Frame 0 is already mid-action: four cards down, one in mid-air, a zoom punch, and captions at 84px.
- **The problem:** the curve rises in class («في القسم ✓»), then crashes when the student is alone («وحدك…»). At «يطير كلش» it shatters and the screen shakes.
- **The app:** a phone flies in carrying the real app. Every feature the voice names is shown on its own screen, with a zoom, a highlight ring or a tap, and some pieces pop out of the phone: the daily streak, the three official papers, the timer and the confetti.
- **The payoff:** the phone shrinks into a dot on the graph and the curve shoots up to a «نهار الباك» flag. The papers already practised fan out behind the real exam, which is stamped «ماشي أول مرة ✓».
- **The callback:** the same pile slams back on «ما تقولش ما عرفتش من وين نبدا…» and the hand hesitates again. On «ابدا اليوم بدرس واحد» it lands on the bottom card «الدوال العددية», which is pulled out alone while the rest fly away. An «ابدأ ←» button appears under it, and a finger taps it.
- **The end card:** the logo, «دالة», «مجاناً», and the app footer with the Google Play badge.

Retention: a new visual every 1–2.5s, captions word by word, an open loop (the crash) that pays off (the climb), and a callback to the hook at the end. The hook is the problem («كل هاد الفصول… منين نبدا؟») and the ending is the answer (one card, one lesson).

## Timed voiceover and visuals

| Time | Voiceover | On screen |
|---|---|---|
| 0.00 – 1.15 | راك حاصل مع الرياضيات | Frame 0: four chapter cards already piled, a fifth in mid-air, a 😰 student beside the pile and a zoom punch. The last cards slam in (0.05, 0.25, 0.45, 0.65 s), each with a thud and a shake |
| 1.15 – 2.43 | وما عرفتش وين تبدا؟ | A 👈 hand hops nervously across the cards, each lighting up yellow (9 hops). The face turns 🤯 and the tower starts to wobble |
| 2.43 – 3.33 | *(pause)* | The tower collapses: the cards fly off and spin out of frame |
| 3.33 – 4.13 | تفهم في القسم… | The axes «مستواك / الوقت» appear. A green curve rises: «في القسم ✓» |
| 4.51 – 6.38 | بصح كي تقعد وحدك، يطير كلش. | The curve turns red and dives: «وحدك… 😶». On «يطير» it shatters, the formulas explode off screen and the frame shakes |
| 6.55 – 7.43 | *(pause)* | A phone flies up from below, tilted, showing the دالة splash screen |
| 7.43 – 9.48 | دالة تعطيك درس صغير كل يوم، | The splash logo pulses on «دالة». **Home screen:** zoom onto the lesson card, ring and tap on «أكمل الدرس». **Lesson screen** (البرهان بالتراجع) with a shine sweep. On «كل يوم», a pop-out «🔥 كل يوم» streak fills 7 days |
| 10.01 – 10.82 | على حساب شعبتك. | **Chapters screen:** zoom onto «الشعبة: علوم تجريبية» with a ring |
| 11.42 – 11.94 | تجاوب، | **Quiz screen** (خطوات البرهان بالتراجع): a tap on answer ب |
| 12.31 – 13.68 | وتعرف وين غلطت وعلاش. | The correction panel wipes in. Pop-out «❌ هنا غلطت» on ب, then a ring on the explanation with «💡 علاش؟» |
| 14.26 – 15.46 | تكتشف نقاط ضعفك، | **Weak points screen:** zoom onto «الدوال العددية 33%», a ring on the red bar, «🎯 نقطة ضعفك» |
| 15.77 – 17.12 | وتعرف واش لازم تراجع اليوم. | The camera pans up to «خطة اليوم». Rings on both planned lessons and a tap on «ابدأ» |
| 17.87 – 21.12 | وتقدر تجوز مواضيع البكالوريا الرسمية تاع السنوات الفايتة، | **Simulations screen:** the 2024, 2023 and 2022 papers lift out of the phone one by one with a green «✓ موضوع رسمي» badge, then settle back |
| 21.94 – 23.46 | بالمدة الرسمية تاع الامتحان، | Zoom onto «3سا 30د» (ring). A pop-out timer «⏱ المدة الرسمية 03:30:00» starts counting down. Tap on «ابدأ المحاكاة» |
| 23.86 – 26.24 | وتشوف نتيجتك ووين ضيّعت النقاط. | **Result screen:** the score ring counts 0 → **16/20**, with confetti. On «ووين», the lost part of each bar turns red: **−1.25**, **−2.25**, **−0.5**, plus a ring on التمرين الثاني |
| 26.25 – 27.95 | هكذا نهار الباك، | The phone shrinks into a dot on the graph (the old crash stays as a dashed ghost). The curve climbs past 📘 ✍️ 🎯 📝 to the flag «نهار الباك 🎓» |
| 28.31 – 30.21 | ما يكونش أول مرة تعيش جوّ الامتحان. | The exam sheet «امتحان البكالوريا: الرياضيات» grows from the flag. The practised papers 2024, 2022 and 2023 fan out behind it, then a green stamp lands: «ماشي أول مرة ✓» |
| 31.29 – 32.52 | ما تقولش ما عرفتش من وين نبدا… | Callback: the chapter pile slams back, the 😰 student returns, and the hand hops again |
| 33.24 – 34.51 | ابدا اليوم بدرس واحد. | The hand lands on the bottom card «الدوال العددية». It slides out alone to the centre with a green glow while the other cards fly away. Under it come «① درس واحد، اليوم» and the button «ابدأ ←», and a finger taps it (ripple) |
| 35.37 – 35.77 | دالة، | The end card: the logo and «دالة» pop |
| 36.31 – 39.50 | حمّلها مجاناً من Google Play. | «مجاناً» pops, then the app footer: the logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك» and the pulsing «GET IT ON Google Play» badge. It holds 1.6s after the voice |

## TikTok / Instagram

**Caption:** ما تقولش ما عرفتش من وين نبدا 📚 دالة: درس صغير كل يوم على حساب شعبتك، نقاط ضعفك، ومواضيع البكالوريا الرسمية بالمدة الرسمية. حمّلها مجاناً من Google Play 👇
#bac #bac2027 #الباك #رياضيات #bacalgerie #دالة #باك_2027

**Pinned comment:** شكون فيكم جوّز موضوع باك كامل بالمدة الرسمية؟ قولولنا شحال جبتو 👇 والرابط تاع التطبيق في البيو 📲

## Google Ads (App campaign text assets)

Headlines (≤ 30 characters):
- دالة: رياضيات الباك
- درس صغير كل يوم
- اكتشف نقاط ضعفك
- مواضيع الباك الرسمية
- جوّز الباك قبل الباك
- تعرف وين غلطت وعلاش
- على حساب شعبتك
- حمّلها مجاناً

Descriptions (≤ 90 characters):
- درس صغير كل يوم على حساب شعبتك، وتعرف وين غلطت وعلاش.
- جوّز مواضيع البكالوريا الرسمية بالمدة الرسمية وشوف وين ضيّعت النقاط.
- تكتشف نقاط ضعفك وتعرف واش لازم تراجع اليوم. حمّل دالة مجاناً.
- نهار الباك ما يكونش أول مرة تعيش جو الامتحان. ابدا اليوم بدرس واحد.

## Check: numbers and claims

- **Result screen:** 2.75 + 1.75 + 4.5 + 7 = **16** ✔. Points lost: (4 − 2.75) + (4 − 1.75) + (5 − 4.5) + (7 − 7) = 1.25 + 2.25 + 0.5 + 0 = **4 = 20 − 16** ✔.
  - Each red overlay covers exactly the grey part of its bar. The bars are 497 px wide: 2.75/4 → 342 px filled, 1.75/4 → 217 px, 4.5/5 → 447 px.
  - The ring is 16/20 = 80% (288°), the same as the app's.
- **Duration:** «3سا 30د» comes from the app's simulation cards. The timer starts at 03:30:00.
- **Simulation list:** 2023's best score is 17.75, which is consistent with the 16/20 attempt shown afterwards.
- **Weak points:** 33% over 15 answers (5 correct). The app's own figures, shown unchanged.
- **Math visible on screen:**
  - The lesson proves 2ⁿ ≥ n + 1. Base case: 2⁰ = 1 ≥ 1. Inductive step: 2ᵏ⁺¹ = 2·2ᵏ ≥ 2k + 2 ≥ k + 2 ✔.
  - The quiz answer is «التهيئة ثم الانتقال» ✔.
- **Hook cards:** the chapters of the BAC 3AS math programme (علوم تجريبية). Each formula chip is a symbol from that chapter: f′(x), eˣ, ln x, uₙ₊₁, ∫ₐᵇ f, P(A∩B), i² = −1, AB⃗.
- **Claims** («مجاناً», «مواضيع رسمية», «على حساب شعبتك») are the app owner's, from the brief and the screenshots.

## Screenshot edits (`shots/`)

- Cropped the phone status bar (time, notification icons) and the Android navigation bar.
- `result.jpg`: removed the «الوقت المستعمل 00:11» card and closed the gap. A 16/20 in 11 seconds would look fake in an ad. Retake the screenshot after a real timed run to keep it unedited.
