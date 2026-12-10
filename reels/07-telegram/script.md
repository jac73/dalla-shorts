# Reel 07: القسم لي ما يكملش: قناة التلغرام (39s)

A promo reel for the Telegram channel. It isn't a lesson, so it takes a different vibe from reels 01–06 while keeping the brand (navy, cyan, yellow, Cairo, KaTeX, logo, app footer):
- a **night sky** with twinkling stars and soft brand-blue glows, in place of the grid;
- **chalk line-art** that draws itself;
- **one world that grows** with no hard cuts: the blackboard morphs into a phone, the phone becomes a channel, and the channel leads into a journey to the BAC.

The voiceover is `voice.wav` (35.25s, Darija). Speech segments come from `tools/align.py` (ffmpeg pauses + Whisper via sherpa-onnx, no Hugging Face); there are 18 segments, which fill the `V` list.

| Time | Voiceover | On screen |
|---|---|---|
| 0.0 – 1.7 | تخيل معايا قسم، | A chalk classroom draws itself on the night sky: a blackboard («الحصة: رياضيات», f(x) = eˣ, lim eˣ = +∞), a wall clock, a bell, desks |
| 2.3 – 4.4 | بصح ما فيهش جرس يخرجك، | The bell rings (bell SFX), then a red 🚫 is drawn over it |
| 4.9 – 7.1 | وما فيهش أستاذ يقولك الحصة كملت! | A chalk teacher appears and says «الحصة كملت!»; the bubble is struck out in red and the teacher fades; the clock spins faster and faster and turns into **∞** |
| 7.2 – 8.5 | | The classroom shrinks away and the blackboard morphs into a phone |
| 8.1 – 10.3 | كل يوم تلقى فيه حاجة جديدة: | A tear-off calendar flips through the days (السبت … الجمعة); the badge «🔔 حاجة جديدة» pops up |
| 11.2 – 12.0 | درس تفهمو، | Post «📘 درس: الدالة الأسية»: the curve of eˣ draws itself, «💡 فهمت!» |
| 12.5 – 14.3 | حل فكرة كانت متعباتك، | Post «✍️ حل»: lim (ln x)/x as x→+∞ with a shaking red «؟», which becomes «= 0 ✓» |
| 15.0 – 16.6 | امتحان تاستي بيه روحك، | Post «🧪 امتحان تجريبي» with a running timer: (e²ˣ)′ = ?; option ② 2e²ˣ turns green |
| 17.3 – 19.0 | تحديات تشوف بيها مستواك، | Post «🏆 تحدي اليوم»: the bar fills, the stars light up, Lv 2 → **Lv 3** |
| 19.6 – 22.5 | وحتى ڨسرة مع ناس عندهم نفس هدف تاعك! | 8 classmate avatars pop up around the phone; dashed lines link them all to «🎯 نفس الهدف: الباك» |
| 23.1 – 24.2 | وين تقدر تسقسي، | Group message (سارة): «كيفاش نحسب هاد النهاية؟ 🤔» lim (eˣ − 1)/x as x→0 |
| 24.5 – 25.1 | تناقش، | Reply (مهدي): «بالعدد المشتق 💡 = (eˣ)′(0) = e⁰ = 1» |
| 25.4 – 26.8 | وتتعلم مع ڨروب كاملة. | Reply (أمين): «فهمتها! يعطيكم الصحة» with 👏🔥❤️ reactions; «يكتب…» dots; yellow dots flow along the lines; the avatars pulse |
| 27.5 – 29.5 | هذا كامل راه في قناة التلغرام تاعنا! | A paper plane loops around the phone and lands on the logo; the header becomes «قناة التلغرام ✈️» with an «انضم» button; a burst of maths symbols; the pill «✈️ قناة التلغرام تاعنا» |
| 30.4 – 32.4 | ما تخليش رحلتك للباك تكون وحدك… | The phone flies off; a growth curve draws from «اليوم» to a 🎓 «الباك» flag; one yellow dot («انت») walks alone and gets a «وحدك؟» tag |
| 32.4 – 33.0 | | 12 coloured dots fly in and join it: «مع الڨروب 🤝» |
| 33.2 – 39.0 | رابط القناة فاول تعليق | The journey shrinks to the top; CTA card «🔗 رابط القناة», a mock pinned comment («دالة 📌 أول تعليق: انضم لقناة التلغرام ✈️»), «شوف أول تعليق 👇», then the app footer with the Google Play badge |

**Pinned comment (first comment, post it right after publishing):** 🔗 رابط قناة التلغرام: [ضع الرابط هنا] ✈️ دروس، حلول، امتحانات تجريبية وتحديات كل يوم… ورحلة الباك مع ڨروب كاملة 🎯

**Caption:** قسم ما فيهش جرس، وما يكملش ∞ دروس، حلول، امتحانات وتحديات كل يوم في قناة التلغرام تاعنا ✈️ الرابط فاول تعليق 👇 | #bac #bac2027 #الباك #رياضيات #telegram #تلغرام #bacalgerie

**Math check**
- On the blackboard: lim eˣ = +∞ as x → +∞. ✔
- In the «حل» post: lim (ln x)/x = 0 as x → +∞ (compared growth). ✔
- In the mock exam: (e²ˣ)′ = 2e²ˣ (chain rule), so ② is right; e²ˣ and 2x·e²ˣ are wrong. ✔
- In the group chat: lim (eˣ − 1)/x as x → 0 = lim (eˣ − e⁰)/(x − 0) = (eˣ)′(0) = e⁰ = 1, which is the definition of the derivative of eˣ at 0. ✔
- The curve in the lesson post is y = eˣ for x ∈ [−5.3 ; 2], at 62 px per unit on x and 19.5 px per unit on y. Its top at x = 2 is e² ≈ 7.39, i.e. 144 px above the axis, inside the 170 px graphic. ✔
- No member counts or other figures about the channel are shown on screen, so nothing can go out of date.
