# Reel 20: تمرين المتتاليات: الأعداد تتبدّل، السيناريو هو هو (91 s)

**Status:** rendered. Video: `renders/20-suites-fraction_91s.mp4`. Cover: `cover.png`. Voice: `voice.flac` (87.4 s; the video holds the end card for 3.6 s more). The times below come from the recording: `tools/align.py` (59 segments, Whisper small) plus a silencedetect pass (−30 dB / 0.06 s).

**One cut in the voice:** the recording says «شوف شرح بمثال … مثال:», with about 3 s of near-silence around the repeated word, right where most viewers leave. `voice.flac` drops 16.05–18.50 s of the original (2.45 s). The untouched recording is `voice-raw.flac`.

**Series:** «تمرين … مفكوك», the format of reel 10 (تمرين الدوال, the most viewed reel). It is **not** a repeat of reel 16: 16 is the geometric type (uₙ₊₁ = 5uₙ + 1, vₙ, sum), this one is the fraction type (uₙ₊₁ = (auₙ + b)/(uₙ + c)).

**Source:** a teacher's YouTube lesson given by the owner (u₀ = 3/2, uₙ₊₁ = (6uₙ − 2)/(uₙ + 3), ratio 8/9). We kept the question order and changed the numbers: u₀ = 1, uₙ₊₁ = (4uₙ + 2)/(uₙ + 3), ratio ½, so the inequality has a picture (the gap to 2 is at least halved at each step). The teacher lists BAC years (2008–2022); they are **not checked**, so the reel names no year and says «تقريباً هي هي».

**CTA keyword: «رابط»** in the voice, the pill, the end card, the pinned comment and the caption. The recording has no quiz question, so the reel has none.

## Idea brief

- **Topic:** the six questions of the uₙ₊₁ = f(uₙ) exercise: bounds by induction, variations, convergence, the inequality, the limit, the sum.
- **Hook (0–4.3 s):** the BAC sheet slides up, 😰 on «يبان صعيب؟», 😎 on «ما عندو علاش يخلعك!».
- **Core takeaway:** each answer is the tool for a later question. The closing map shows it: ① → ② → ③ and ① → ④ → ⑤ → ⑥.
- **The trap:** increasing and bounded above by 2 proves convergence, not that the limit is 2 (uₙ ≤ 5 is true too).
- **Visual:** one plane, uₙ against n. The band 1 ≤ y ≤ 2, climbing arrows, the gaps to 2 that halve, the curve 2 − (½)ⁿ that squeezes the points, then a zoom-out where the terms stack into Sₙ above the line y = 2n.

## Timed plan (real times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 4.3 | The sheet «التمرين الأول: المتتاليات العددية» slides up with its six questions. 😰 (1.95), then 😎 (3.45) | تمرين المتتاليات في الباك، يبان صعيب؟ ما عندو علاش يخلعك! |
| 4.8 – 8.0 | The formula spins like a slot machine («📅 كل موضوع»), the questions get 🔒, stamp «تقريباً نفس الأسئلة 🔒» | الأعداد تتبدّل، والأسئلة تقريباً هي هي: |
| 8.5 – 14.0 | The six chips pop one by one, the matching line glows on the sheet | الحصر، اتجاه التغير، التقارب، المتباينة، النهاية، والمجموع. |
| 15.0 – 24.0 | The slot lands on the example (15.2), the sheet folds into the card, the plane draws in. **Mini-CTA pill, 16.9–21.9 s.** The formula builds as it is read, u₁ = 6/4 = 1,5, and the points appear | شوف شرح بمثال: u صفر يساوي واحد، و u تاع n زائد واحد يساوي ربعة u n زائد زوج، على u n زائد ثلاثة. |
| 25.3 – 36.4 | ① P(n), the band between 1 and 2, u₀ ✓. 🔑: the two uₙ glow red, then uₙ₊₁ = 4 − 10/(uₙ + 3) and the four-line heredity | واحد: الحصر بالتراجع: u n بين واحد وزوج. السر؟ اكتبها ربعة ناقص، عشرة على u n زائد ثلاثة، باش u n تبقى في بلاصة وحدة. |
| 36.4 – 43.6 | ② Arrows between the points; uₙ₊₁ − uₙ = (2 − uₙ)(uₙ + 1)/(uₙ + 3) ≥ 0, each factor turns green, «متزايدة ↗» | زوج: اتجاه التغير. احسب الفرق، والحصر يعطيك الإشارة: موجب، إذن متزايدة. |
| 43.6 – 52.6 | ③ متزايدة + محدودة ⇒ متقاربة. Red trap card, «lim = 2 ?» over the ceiling | ثلاثة: التقارب. متزايدة ومحدودة من الأعلى بزوج، إذن متقاربة. بصح الفخ: هذا ما يعنيش بلي النهاية زوج! |
| 52.6 – 61.2 | ④ 2 − uₙ₊₁ ≤ ½(2 − uₙ), its proof line by line, uₙ + 3 ≥ 4 ⇒ 2/(uₙ + 3) ≤ ½ | ربعة: المتباينة اللي تخلع. توحّد المقام، تخرّج زوج عامل مشترك، والمقام أكبر من ربعة. واش معناها؟ |
| 61.9 – 65.5 | Yellow gap bars up to 2; half of each gap slides onto the next one: 1 → 0,5 → 0,22 → 0,09 | المسافة بين u n وزوج، في كل خطوة تنقص على الأقل للنص! |
| 66.3 – 72.9 | ⑤ The curve 2 − (½)ⁿ under the points, 0 ≤ 2 − uₙ ≤ (½)ⁿ → 0, lim uₙ = 2, the ceiling turns green | خمسة: النهاية. المسافة أصغر من نص أس n، ونص أس n يروح للصفر. إذن النهاية زوج. |
| 73.6 – 80.1 | ⑥ Zoom-out: the terms stack into Sₙ. 2n + (½)ⁿ ≤ Sₙ ≤ 2(n + 1), the line y = 2n, lim Sₙ = +∞ | ستة: المجموع. تجمع الحصر طرف لطرف، تلقاه أكبر من زوج n، إذن يروح لزائد ما لانهاية. |
| 80.9 – 83.3 | The map of the six questions | شفت؟ كل جواب يعاونك فاللي بعدو. |
| 83.6 – 91.0 | The end card: «رابط» typed into a comment box, the reply, the app footer | وإذا حاب تتهنى من الرياضيات فالباك، اكتب «رابط» ونبعثلك التطبيق. |

## Post package

### When to post
Between 17:00 and 20:00 Algeria time, at least 6 h after the previous reel, and never as the third post of a day. Leave reel 16 up.

### Caption
تمرين المتتاليات في الباك 📚 الأعداد تتبدّل، والأسئلة تقريباً هي هي: الحصر بالتراجع، اتجاه التغير، التقارب، المتباينة، النهاية والمجموع ✅ 6 أسئلة على مثال واحد، والفخ تاع النهاية ⚠️ احفظ الفيديو للمراجعة، واكتب «رابط» ونبعثلك تطبيق دالة مجاناً 📲

#المتتاليات #البرهان_بالتراجع #الباك #bac2027 #دالة

Post this full caption, not hashtags only. Spell-check «المتتاليات», «البرهان بالتراجع».

### Cover
`node tools/cover.js reels/20-suites-fraction/index.html 1.8 reels/20-suites-fraction/cover.png "تمرين المتتاليات" "6 أسئلة… نفس السيناريو" --top 1270`

### Pinned comment
اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲 فيه تمارين بعد كل درس ومواضيع الباك اللي فاتت 🎯 وقولنا: واش من سؤال يحبسك، من 1 حتى 6؟ 🔥

### Reply templates (reply to everything in the first 1–2 hours)
- **«رابط», if the DM didn't go out:** «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲».
- **A question number:** «سجّلناها ✍️ السؤال لي يتعاود بزاف نديرولو ريل وحدو 🔥».
- **Confusion:** «قولي وين حبست: الحصر، المتباينة ولا المجموع؟ 👇».
- **«كيفاش جات 4 − 10/(uₙ + 3)؟»:** «4uₙ + 2 = 4(uₙ + 3) − 10، تقسم على uₙ + 3 وتلقاها ✅».

### After 24 h (a comment, pinned next to the CTA)
There is no quiz in this reel, so post the trap as the follow-up: سؤال ليكم 🔥 متتالية متزايدة ومحدودة من الأعلى بـ 5. نهايتها: أ) تساوي 5 · ب) أصغر من أو تساوي 5 · ج) +∞؟
Answer it the next day: الجواب ب ✅ متزايدة ومحدودة معناها متقاربة ونهايتها ≤ 5، بصح ما نقدروش نقولو تساوي 5 بلا برهان.

### Story (within 30 minutes)
Share the reel with a Google Play **link sticker** and a **quiz sticker** with the same question (أ / ب / ج). Add it to the «التطبيق» highlight.

## 48-hour scorecard

Send «check reel 20» about 48 h after posting.

| Metric | Reel 10 (winner, Dec 17) | Reel 16 (at 14 h) | Target |
|---|---|---|---|
| Reach | 88,111 | 11,249 | above 10k |
| Saves / reach | 4.5% | 4.2% | ≥ 3.5% |
| Shares / reach | 4.1% | 3.6% | ≥ 3.5% |
| Average watch | 11.2 s | 9.1 s | ≥ 12 s |
| Skipped in the first 3 s | 64% | 68% | ≤ 60% |
| «رابط» comments | ≈ 6 per 10k reach | – | ≥ 3 per 10k reach |

**What it tests:** the «مفكوك» format on a second sequences exercise, with a full six-question scenario and a map to save.

## Math check

- **The sequence:** u₀ = 1, uₙ₊₁ = (4uₙ + 2)/(uₙ + 3): 1 ; 3/2 ; 16/9 ≈ 1,78 ; 82/43 ≈ 1,91 ; 414/211 ≈ 1,96 ; ≈ 1,98 ; ≈ 1,99. ✔
- **① Bounds:** 4uₙ + 2 = 4(uₙ + 3) − 10, so uₙ₊₁ = 4 − 10/(uₙ + 3). If 1 ≤ uₙ ≤ 2: 4 ≤ uₙ + 3 ≤ 5, then 2 ≤ 10/(uₙ + 3) ≤ 5/2, then 3/2 ≤ uₙ₊₁ ≤ 2. ✔
- **② Variations:** uₙ₊₁ − uₙ = (−uₙ² + uₙ + 2)/(uₙ + 3) = (2 − uₙ)(uₙ + 1)/(uₙ + 3) ≥ 0. ✔
- **③ Convergence:** increasing and bounded above ⇒ convergent, with a limit ≤ 2. It doesn't give the value: uₙ ≤ 5 holds too, and the limit is not 5. ✔
- **④ The inequality:** 2 − uₙ₊₁ = (4 − 2uₙ)/(uₙ + 3) = 2/(uₙ + 3) × (2 − uₙ), and uₙ + 3 ≥ 4 gives 2/(uₙ + 3) ≤ ½, with 2 − uₙ ≥ 0. The voice says «أكبر من ربعة»; the screen has the exact «≥». Gaps: 1 ; 0,5 ; 0,22 ; 0,09. ✔
- **⑤ The limit:** 0 ≤ 2 − uₙ ≤ (½)ⁿ(2 − u₀) = (½)ⁿ → 0, so lim uₙ = 2. ✔
- **⑥ The sum:** Σ(½)ᵏ for k = 0…n is 2 − (½)ⁿ, so 2(n + 1) − 2 + (½)ⁿ = 2n + (½)ⁿ ≤ Sₙ ≤ 2(n + 1). Hence Sₙ > 2n and lim Sₙ = +∞. Checked with exact fractions for n = 0…11. ✔
- **The slot-machine formulas** are made-up examples of the same family, all increasing and convergent (checked numerically). No year is tied to them.

## Checks before rendering (done)

- The footer and header grep from `CLAUDE.md` finds nothing in this folder.
- App footer from `templates/quiz-footer.html`, no header strip, no overlapping cards (checked every 0.1 s).
