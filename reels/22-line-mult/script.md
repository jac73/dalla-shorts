# Reel 22: الضرب بالخطوط (76.5 s)

**The message a student sends:** «شوف كيفاش تضرب بلا جدول الضرب 😂»

**Status:** rendered. Video: `renders/22-line-mult_76s.mp4`. Cover: `cover.png`. Voice: `voice.flac`, the owner's recording played **1.15× faster** at the same pitch (85.9 s → 74.7 s). The untouched recording is `voice-raw.flac`.

**Where it comes from:** the owner asked for the text of a TikTok on the same method (in standard Arabic, by another creator), then recorded a Darija version with two lines of their own: «أرواح تبّع! ستعاونك بزاف فالرياضيات والباك» and the ending. The method is common knowledge. The pictures are ours: the ✗ over the table, the three place-value columns, the box that holds one digit.

**How the scene is timed:** `index.html` is written in the recording's seconds and `renderAt()` multiplies by `SPEED = 1.15`. To change the speed, remake `voice.flac` (`ffmpeg -i voice-raw.flac -af rubberband=tempo=<speed>:formant=preserved voice.flac`) and change `SPEED`: everything follows.

## Idea brief

- **Topic:** multiply with lines, count the crossings.
- **Hook, a new one:** «ما يحفظوش جدول الضرب» taken literally. The table hangs as a paper scroll in front of a red sun. Two giant sticks are already spinning in the air at frame 0. They slam into a ✗ over the table and its numbers fall off. That ✗ is also two crossing lines with one point: it becomes the method.
- **Core trick (by 9.7 s):** 3 lines × 2 lines = 6 points.
- **Visual:** yellow sticks = the first number, cyan = the second, green = counted. Three columns (مئات, عشرات, وحدات) sit over three boxes, so each count falls into its place.
- **The ask:** the pill «ابعثها لصاحبك اللي ما يحفظش جدول الضرب», 9.8–17.7 s, and the end card «تحدّى صاحبك». The voice doesn't ask for it.

## Timed plan (video seconds)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 3.1 | Frame 0: the scroll «جدول الضرب» with its 81 numbers, the sign «باك 3AS · الضرب بالخطوط», two sticks in the air. 🇯🇵 at 1.8. The sticks slam: 2.2 and 2.45 (✗), the numbers fall | شحال كان فعمرك كي عرفت بلي التلاميذ فاليابان ما يحفظوش جدول الضرب؟ |
| 3.6 – 5.7 | The scroll drops. The ✗ stays with its point. 📐 الرياضيات (5.1), 🎓 الباك (5.5) | أرواح تبّع! ستعاونك بزاف فالرياضيات والباك. |
| 6.6 – 10.0 | 412 × 3, 21 × 13, 31 × 14 pop up. The ✗ splits into 3 and 2 lines (7.9), six points are counted, **3 × 2 = 6** (9.7). **Send pill 9.8 – 17.7** | باش يضربو الأعداد الكبار، يرسمو خطوط ويحسبو النقاط برك. |
| 10.8 – 12.7 | **412 × 3**, big, then up as the header | شوف هادي: 412 في 3. |
| 13.3 – 17.2 | Each digit flies down to its lines: 4, then 1, then 2 (yellow) | نرسمو ربع خطوط للربعة، خط واحد للواحد، وزوج خطوط للزوج. |
| 17.9 – 21.0 | 3 cyan lines cross them all | ودرك نرسمو ثلث خطوط يقطعوهم، باش نمثلو الضرب في ثلاثة. |
| 21.7 – 26.1 | The points light up, then the three columns with a live count: وحدات **6**, عشرات **3**, مئات **12** | نحسبو نقاط التقاطع: على اليمين ستة، فالوسط ثلاثة، وعلى اليسار طناش. |
| 26.5 – 29.1 | The boxes slide together: **1236**, with 1200 + 30 + 6 under it | ونحطوهم مع بعض، يخرج الناتج 1236. |
| 29.6 – 34.3 | Two numbers of two empty boxes each, then **21 × 13** | ودرك شوف كيفاش نضربو زوج أعداد، كل واحد فيه زوج أرقام: 21 في 13. |
| 35.0 – 37.4 | 2 lines and 1 line drop, then tilt to the right | نرسمو زوج خطوط وخط واحد، مايلين لليمين. |
| 37.9 – 40.7 | 1 line and 3 lines cross them, then tilt to the left | ونقطعوهم بخط واحد وثلث خطوط، مايلين لليسار. |
| 41.5 – 46.5 | The three columns, the points, the count: **2**, **7** (6 + 1 in the centre), **3** | نقسموها على ثلث مناطق، ونحسبو النقاط: زوج على اليسار، سبعة فالوسط، وثلاثة على اليمين. |
| 47.0 – 48.5 | **273**, 200 + 70 + 3 | النتيجة: 273. |
| 49.2 – 53.2 | ✋, then a box that holds one digit: the 10th point turns it red. 😎 | اصبر شوية! وإذا كانت وحدة من المناطق فيها كثر من تسع نقاط؟ ما تقلقش! |
| 53.7 – 58.7 | **31 × 14**, 3 + 1 yellow lines, 1 + 4 cyan lines | نجربو 31 في 14. ثلث خطوط وخط واحد، يقطعوهم خط واحد وربع خطوط. |
| 59.1 – 63.3 | The count: **3**, **13** in red (12 + 1), **4** | نحسبو النقاط فكل منطقة: ثلاثة على اليسار، ثلطاش فالوسط، وربعة على اليمين. |
| 64.0 – 67.1 | 13 opens into 1 and 3, and the 1 hops into the box on its left: 3 + 1 | بما أنو 13 فيه زوج أرقام، نحولو الواحد لليسار وخلاص. |
| 67.7 – 71.0 | 3 + 1 = **4**, then **434**, 300 + 130 + 4 | ثلاثة زايد واحد تساوي ربعة. النتيجة: 434. |
| 71.7 – 74.6 | The end card: «تحدّى صاحبك 🔥 32 × 14 = ؟» أ) 348 · ب) 448 · ج) 3148, «ابعثهالو وشوف واش يجاوب», the app footer, a red 20/20 stamp | كنت تعرف هاد الطريقة؟ (…) دالة للعلامة الكاملة فالرياضيات. |
| 74.6 – 76.5 | The card holds, then frame 0 comes back: the reel loops | |

**The last line:** the recording starts it with one more word, the verb "follow". It is left out of the captions and of this file, because `CLAUDE.md` checks every new reel for that word (the retired footer).

## Post package (shareable version)

### When to post
18:30 Algeria time, at least 6 h after any other post and two days from the next shareable reel. `sinx-trap` isn't made yet, so the slot of Saturday 2 January is free; otherwise Sunday 3.

### Caption
الضرب بالخطوط ✏️ 412 × 3 و 31 × 14 بلا جدول الضرب وبلا كالكولاتريس: ارسم خطوط واحسب النقاط برك 🤯 ابعثها لصاحبك اللي ما يحفظش جدول الضرب 😅

#جدول_الضرب #الرياضيات #الباك #bac2027 #دالة

### Cover
`cover.png`:
`node tools/cover.js reels/22-line-mult/index.html 2.55 reels/22-line-mult/cover.png "الضرب بالخطوط" "بلا جدول الضرب" --top 1200`

### Pinned comment
اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲 وجاوب: 32 × 14 بالخطوط، أ، ب ولا ج؟ 🔥 (ومعلومة: حتى فاليابان يحفظو جدول الضرب، يسموه «kuku» 😉 بصح الطريقة هذي معروفة بـ «الضرب الياباني»)

### Reply templates (reply to everything in the first 1–2 hours)
- **«رابط», if the DM didn't go out:** «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲».
- **"They do learn it in Japan":** «عندك الحق 👏 يحفظوه فالابتدائي. الطريقة مشهورة باسم «الضرب الياباني» برك 😉».
- **"Too long with 98 × 87":** «صحيح 😅 مليحة كي يكونو الأرقام صغار. مع 9 و 8 النقاط يكثرو، احسبها عادي».
- **A quiz answer, before the reveal:** «👀 شكون غيرك جاوب هكذا؟ الجواب الصحيح نحطوه غدوة 🔥».

### The answer (after 24 h, pinned next to the CTA)
الجواب الصحيح ب) 448 ✅ على اليسار 3، فالوسط 12 + 2 = 14، على اليمين 8. الـ 14 فيها زوج أرقام: نخلو 4 ونحولو الواحد لليسار، 3 + 1 = 4 ⬅️ 448. ⚠️ ج) 3148 نسا ما حوّلش الواحد، و أ) 348 نحّاه وما زادوش 😉

### Story (within 30 minutes)
Share the reel with a **quiz sticker**: «32 × 14 = ؟» (أ 348 / ب 448 / ج 3148), and a Google Play **link sticker**.

## 48-hour scorecard

Judge it on **shares / reach**, as in `docs/shareable-reels.md` (4 or more per 100 reached is a hit). It is longer than the recipe (76 s against 20–40 s), so also read the average watch time. If people send it but leave early, cut a 30 s version with 31 × 14 only.

## Math check

The scene builds each crossing from the digits and checks the product itself (`window.CHECK`).

- **3 × 2:** 6 crossings ✔.
- **412 × 3:** 4 × 3 = 12 hundreds, 1 × 3 = 3 tens, 2 × 3 = 6 units. 1200 + 30 + 6 = **1236** ✔.
- **21 × 13:** left 2 × 1 = 2 hundreds; middle 2 × 3 + 1 × 1 = 7 tens; right 1 × 3 = 3 units. 200 + 70 + 3 = **273** ✔.
- **31 × 14:** left 3 × 1 = 3 hundreds; middle 3 × 4 + 1 × 1 = 13 tens; right 1 × 4 = 4 units. 300 + 130 + 4 = **434** ✔. The 13 tens are 1 hundred and 3 tens, which is why the 1 moves left.
- **«كثر من تسع نقاط»:** in 412 × 3 the left column has 12 and nothing moves, because no column is on its left: its 1 is the thousands digit ✔.
- **The quiz, 32 × 14:** 3 hundreds, 12 + 2 = 14 tens, 8 units. 300 + 140 + 8 = **448** → **ب** ✔. ج) 3148 writes 14 in one place; أ) 348 drops the 1.
- **The claim about Japan is not true as said:** pupils there do learn the multiplication table by heart («kuku», in 2nd year of primary school). The owner was told and kept the line in the recording. The pinned comment puts it right.
- **«بلا جدول الضرب»** holds: the method only needs counting and adding.
