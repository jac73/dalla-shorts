# Reel 23: ڨع المنحنيات يفوتو من نقطة وحدة (32 s)

**The message the student sends:** «شوف هاذي، طلعت ساهلة 😂»

**Status:** rendered. Video: `renders/23-curve-nail_32s.mp4`. Cover: `cover.png`. Voice: `voice.flac` (30.6 s), the owner's recording played **1.2 times faster**, same pitch, as they asked for on reel 22 (`ffmpeg -af atempo=1.2`). The untouched recording is `voice-raw.flac` (36.8 s). The times below are times in `voice.flac`: silencedetect (−32 dB / 0.1 s, then −30 dB / 0.05 s) for the edges, Whisper small for every phrase and turbo for the line the owner changed.

**Two things to know about the recording**
- **It says «a», not «m»,** all seven times (Whisper writes "A", and the spectrum is an open vowel at about 900 Hz with no nasal murmur after it). On reel 05 the voice said «a» while the screen showed m, and viewers got lost: «خلطتني m تقوليها a». So here **the parameter is a everywhere**: screen, captions, post. The math is the same. To go back to m, change `const P = 'a'` in `index.html` (with a recording that says «èm»).
- **The owner changed the ask:** «لصاحبك لي يخاف من m» became «لصاحبك لي راها تالفة لو فالرياضيات», followed by one short word at 8.95 s that the models hear as «جيفة» or «تجيفا». It isn't certain, so **the caption leaves it out**. If the owner confirms it, add it to the ask line of `V`.

**Series:** shareable reels (`docs/shareable-reels.md`), idea `curve-nail`, the sequel to reel 05 (pivot point of a line, 5.87 shares per 100 reached). One thing: the trick on **one** family of curves. No discussion of m, no variations, no second example.

**The one request: the send.** No app keyword in the voice, the pill or the caption. «رابط» is in the pinned comment only.

## Idea brief

- **Topic:** the fixed point of a family of curves (Cₘ).
- **Hook (0–4.5 s), a new one:** a big iron nail hammered into a dark wooden wall. Parabolas like steel wires whip around it, all held by that one nail. Frame 0 is mid-action: the hammer is just bouncing off the nail, sparks are flying, and the wires are already swinging. A wooden sign swings from a second hook: «تحضير الباك · الدوال العددية / كل المنحنيات (Cₐ) تمرّ من نقطة ثابتة». It echoes 05 on purpose, but with a real nail and curves instead of a glowing dot and a line. No earlier reel or lesson has a nail or a hammer.
- **The trick (4.8–6.4 s):** what is multiplied by a, set it to 0.
- **The ask (7.3 s):** «ابعثها لصاحبك لي راها تالفة لو فالرياضيات», in the voice and on the pill. The friend who is lost hangs from the nail, tangled in the wires; at the end he is out of them and jumping.
- **Payoff:** fₐ(x) = x² + ax − a = x² + a(x − 1). Put x = 1 and a disappears: the point is **(1 ; 1)**.
- **One world:** the wall. Axes light up on it for the example, and the «؟» on the nail becomes (1 ; 1).

## What the reel may claim

Checked on 30 Dec 2026 in Supabase, over the 37 papers in the app (all streams, 2018–2026):

- **No question in them asks for the fixed point of a family (Cₘ).** The nearest is رياضيات 2022, first subject, exercise 4: the line y = mx − 1, which turns around (0 ; −1). The wording «بيّن أن كل المنحنيات (Cₘ) تشمل نقطة ثابتة» is in Algerian practice exercises found by web search, but no official paper was confirmed.
- So the reel **never says that it comes in the BAC, or every year.** «فالباك، كيفاش تلقى…» asks how to do it, and nothing more. The caption and the replies keep to that.
- The trick needs the parameter **to the power 1 only**: fₐ(x) = a × A(x) + B(x). The card on screen shows this form, so the claim is exact without a word in the voice.
- The sign says «تحضير الباك», not «الباك», for the same reason.
- From the comments on 05 («لازم ترسم»): nothing promises «بلا ما ترسم».

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.00 – 0.43 | Frame 0: the hammer is on the nail (clang, sparks) and 7 parabola wires whip around it, a from −5 to 1. The sign swings | فالباك، |
| 0.86 – 3.39 | The nail glows and its tag **(؟ ; ؟)** pops on «النقطة» (1.45). On «ڨع المنحنيات» (2.62) the wires flash one after the other | كيفاش تلقى النقطة لي يفوتو منها ڨع المنحنيات؟ |
| 3.92 – 6.43 | The card **fₐ(x) = a × ▢ + ▢**. The cyan box lights up on «مضروب» (4.92), then **▢ = 0** (5.95) | ساهلة: لي مضروب في a، ساويه بالصفر. |
| 7.26 – 9.29 | The wall dims. The friend hangs from the nail, tangled in the wires, spirals in his eyes, «؟» turning around his head. **Pill «📤 ابعثها لصاحبك لي تالفة لو فالرياضيات»** (7.4–10.0) | ابعثها لصاحبك لي راها تالفة لو فالرياضيات […] |
| 10.19 – 13.65 | The axes light up on the wall, with one white curve that the slider «a = …» moves. **fₐ(x) = x² + ax − a**, each term as it is read | مثال: x مربع، زائد a x، ناقص a. |
| 14.44 – 18.21 | The two a's turn cyan (14.76), then **= x² + a × (x − 1)**, each piece as it is read; (x − 1) is in the cyan box | خرّج a عامل مشترك: a، ضرب، x ناقص واحد. |
| 18.95 – 20.79 | The box turns yellow: **x − 1 = 0 ⇒ x = 1**; a dashed line from 1 on the x-axis up to the nail (20.45) | ساويه بالصفر: x يساوي واحد. |
| 21.52 – 22.54 | (x − 1) becomes 0 and the term shakes; on «راحت» (22.28) **+ a × 0** falls off the plate | و a؟ راحت! |
| 23.12 – 24.82 | **y = x² = 1² = 1**; a dashed line from the nail to 1 on the y-axis (24.55) | يبقى x مربع، يعني واحد. |
| 25.30 – 27.39 | The tag fills: **(1 ; ؟)** (26.39), then **(1 ; 1)** in green with a hammer blow (27.13) | النقطة هي: واحد، واحد. |
| 28.03 – 30.64 | The recap plate «لي مضروب في a، ساويه بالصفر / x = 1 ⇒ (1 ; 1)». The slider runs, the curve swings, the nail doesn't move. The friend is back, out of the wires; the 7 wires return on «ڨع المنحنيات» (29.31) and he jumps | بدّل a كيما تحب، ڨع المنحنيات يفوتو منها! |
| 30.7 – 32.5 | *(end of voice)* The end card, held 1.4 s: the ask again and the app footer. Behind it the axes fade and the sign is back; the hammer comes down and the last frame runs into frame 0 | |

Colour code: cyan = the parameter and what it multiplies, yellow = «= 0» and x = 1, green = y = 1 and the point.

## Voiceover (as recorded)

فالباك، كيفاش تلقى النقطة لي يفوتو منها ڨع المنحنيات؟
ساهلة: لي مضروب في a، ساويه بالصفر.
ابعثها لصاحبك لي راها تالفة لو فالرياضيات […]
مثال: x مربع، زائد a x، ناقص a.
خرّج a عامل مشترك: a، ضرب، x ناقص واحد.
ساويه بالصفر: x يساوي واحد. و a؟ راحت!
يبقى x مربع، يعني واحد. النقطة هي: واحد، واحد.
بدّل a كيما تحب، ڨع المنحنيات يفوتو منها!

## Post package

### When to post
**Monday 4 January 2027, 18:30 Algeria time.** At least 6 h from any other post.

### Caption
كيفاش تلقى النقطة الثابتة لي يفوتو منها ڨع المنحنيات؟ 📌 لي مضروب في الوسيط (a ولا m)، ساويه بالصفر ✅ ابعثها لصاحبك لي تالفة لو فالرياضيات 😵‍💫

#الدوال_العددية #نقطة_ثابتة #الباك #bac2027 #دالة

### Cover
`cover.png`: the hook at 2.3 s (the wires around the nail, the tag «؟ ; ؟»), with the title «ڨع المنحنيات / يفوتو من نقطة وحدة»:
`node tools/cover.js reels/23-curve-nail/index.html 2.3 reels/23-curve-nail/cover.png "ڨع المنحنيات" "يفوتو من نقطة وحدة" --top 1230`

### Pinned comment
اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲 وجرّب هاذي: x² + ax + 2a، شحال الفاصلة تاع النقطة لي يفوتو منها ڨع المنحنيات؟ أ) 2 · ب) ناقص 2 · ج) 0 🔥

(«ناقص 2» is in words on purpose: in a right-to-left comment the minus sign can jump to the other side of the 2.)

### Reply templates (reply to everything in the first 1–2 hours)
- **«رابط», if the DM didn't go out:** «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲».
- **«علاه نساويوه بالصفر؟»:** «خاطر كي يكون لي مضروب في a يساوي صفر، a ما تبدّل والو: أي قيمة تعطيها، نفس النتيجة ✅».
- **«جات فالباك؟» or «فأي عام؟»:** «ما لقيناهاش بهاذ الشكل فالمواضيع لي عندنا فالتطبيق، بصح تلقاها فالتمارين. ونفس الفكرة تعاونك فالمناقشة البيانية 📌».
- **«حنا عندنا m ماشي a»:** «نفس الشيء 👌 a ولا m، هو الوسيط: لي مضروب فيه، ساويه بالصفر».
- **«تمشي ديما؟» or a family with a²:** «تمشي كي تكون a بلا مربع. إذا كاين a²، لازم لي مضروب فيه ولي مضروب في a يولّو صفر فنفس x».
- **An answer to the pinned question, before the reveal:** «الجواب غدوة 👀🔥».
- **Confusion:** «قولي وين حبست بالضبط: العامل المشترك، ولا علاه a راحت؟ 👇».

### The answer to the pinned question (after 24 h, pinned next to the CTA)
الجواب ب) ناقص 2 ✅ نخرجو a عامل مشترك: x² + a(x + 2). نساويو x + 2 بالصفر: x يساوي ناقص 2، ويبقى x² يعني 4. يعني الفاصلة ناقص 2 والترتيبة 4. ⚠️ لي قال 2 غلط فالإشارة، ولي قال 0 نحّا x فبلاصة لي مضروب في a 😉

### Story (within 30 minutes)
Share the reel with a **poll sticker** «تعرف تلقى النقطة الثابتة؟» (ساهلة 😎 / تالفة ليا 😵‍💫) and the line «ابعثها لصاحبك لي تالفة لو فالرياضيات». A Google Play link sticker goes on a second story, not on this one.

## 48-hour scorecard

Write «check the last reel» about 48 h after posting. Judge it once it has reached 1,500 people.

| Metric | Reel 05 | Reel 10 | Reel 16 | Target |
|---|---|---|---|---|
| Shares / reach | 5.87% | 4.72% | 4.28% | **≥ 4%** a hit · 2.5–4% remake the first 3 s · under 2.5% drop |
| Shares against saves | more shares | more shares | more shares | more shares than saves |

**What it tests:** does the trick of reel 05 repeat on curves, in a third of the length and with the ask at 7 s?

## Math check

- **The factoring:** x² + ax − a = x² + a(x − 1) ✔.
- **The point:** fₐ(1) = 1 + a − a = 1 for every a (checked for a from −50 to 50) → **(1 ; 1)** ✔.
- **It is the only one:** if (x ; y) is on every curve, then f₀(x) = f₁(x), so x − 1 = 0 ✔.
- **«a راحت»:** at x = 1, a is multiplied by 0, so its value doesn't matter. The plate shows a × 0 before it falls ✔.
- **«y = x² = 1² = 1»** is written with x = 1 on the line below it ✔.
- **The curves:** every wire is drawn from the real function f(a, x) = x² + ax − a, with the same scale on both axes (180 px per unit), and the nail's point is (1 ; 1) in that plane ✔. The slider shows the value of a that is drawn ✔.
- **The pinned question:** x² + ax + 2a = x² + a(x + 2) → x = −2, y = 4 → **ب** ✔. أ is the sign mistake: at x = 2 the value is 4 + 4a, which changes with a ✔. ج sets x itself to 0: the value there is 2a, which also changes with a ✔.

## Checks before posting (done)

- `grep` from `CLAUDE.md` for the old footer and the header strip on `reels/23-curve-nail/` finds nothing in the scene. The end card uses `templates/quiz-footer.html`.
- No «رابط» in the voice, the pill or the caption. One request, asked at 7.3 s.
- The video: 1080×1920, 30 fps, 32.5 s, −14.8 LUFS, peak −1.8 dBFS. The voice is 8–15 dB above the effects and within 5 ms of its place in the plan. Frames from every part of the MP4 were looked at, and the last frame runs into frame 0.
- **Open:** the last word of the ask (8.95–9.29 s) isn't in the caption. The owner has to say what it is.
