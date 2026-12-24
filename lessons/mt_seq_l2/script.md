# Lesson video mt_seq_l2: رتابة المتتاليات وتحديدها (≈ 99 s)

**Status:** scene and cover ready, **waiting for the owner's voiceover**. The times below are estimates from the pace of the `mt_seq_l1` recording. A silent draft (sound effects only) can be rendered at any time, but **don't put it in `renders/lessons/`**: anything there is meant for the app.

**When the recording arrives:**
1. Save it as `lessons/mt_seq_l2/voice.flac` and run `python3 tools/align.py lessons/mt_seq_l2/voice.flac`.
2. In `index.html`, replace the times of the list `V`, and pin words with `word{#name}@12.3` where needed. Every animation hangs on a named word (`M.fall`, `M.e5`, …), so the scene follows by itself.
3. Uncomment `window.VOICE`, set `SFX_GAIN` to −3, then `VOICE_END`, `APP_END` (voice + 2.1 s) and `DUR` (+ 4 s).
4. Preview, redo the cover, render to `renders/lessons/mt_seq_l2_<len>s.mp4`, update the times in this file and the README.

**Where it plays:**
- **In the app:** the second lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`, `mt_seq_l2`, a theory lesson), before the worked example. The app's copy stops at `APP_END`, while the summary is still on screen.
- **On YouTube:** the whole file as a Short, with the 4 s app end card (`templates/quiz-footer.html`).

**What it covers (from the lesson in Supabase, read Dec 24):**
- **Hook text:** study uₙ₊₁ − uₙ against 0, or uₙ₊₁/uₙ against 1 if the terms are strictly positive; bounded means m ≤ uₙ ≤ M.
- **Formula card:** `fc_mt_seq_mono` «دراسة الرتابة والتحديد».
- **Worked example:** uₙ = 2n² − 5n, increasing from n = 1, bounded below by −3.
- **The 5 questions:**
  1. MCQ: for positive terms, compare uₙ₊₁/uₙ with 1;
  2. true or false: uₙ = 7 is bounded (true);
  3. true or false: 1/(n + 2) is strictly decreasing and bounded (true);
  4. MCQ: (−1)ⁿ n is neither monotone nor bounded;
  5. fill: from which rank is n² − 6n + 5 strictly increasing (3).

**Examples are new on purpose:** aₙ = n²(4 − n) for the trap, uₙ = (3n + 1)/(n + 1) for the difference and the bounds, vₙ = (n + 1)/3ⁿ for the ratio. None of them is in the `*_seq_*` lessons of any stream, nor in the sequence reels (02, 03, 12, 16, 20). A first idea, 4n − n², was dropped: it mirrors a question of `es_seq_l2` (n² − 4n + 3). Question 1 tests what the video shows, as in the earlier lessons.

## Idea brief

- **Topic:** monotone (difference, ratio) and bounded sequences.
- **Angle:** the BAC line «ادرس رتابة المتتالية». The tempting shortcut is to compute a few terms and answer «متزايدة». Here 0, 3, 8, 9 climb, and the next terms are 0 and −25.
- **One world that grows:** pillar n is as high as the term of index n, and a mountain goat jumps from one to the next.
  - Monotone = the jump from pillar n to pillar n + 1 always goes the same way; the riser between them **is** uₙ₊₁ − uₙ.
  - The same pillars change height for each sequence.
  - Bounded = a floor and a glass ceiling. The goat stands on the ceiling, and the pillars come up to it without ever touching it.
- **Hook, a new one:** «وتطيح!» is taken literally. The goat, sure of itself, leaps to a pillar that isn't there. While it's in the air, a pill quotes the proverb «معزة ولو طارت» (being stubborn against the facts), silent, not in the voice.
- **Callbacks:** the goat climbs out dizzy, comes back with a parachute, and uses it again when the trap is explained: this time it checks the sign (−9) before the jump.
- **Ending:** the summary in four lines. No question, no CTA.

## Voiceover (copy-ready, to record)

فالباك، ادرس رتابة المتتالية.

تحسب الحدود الأولى: صفر، ثلاثة، ثمانية، تسعة. طالعة! تقول متزايدة… وتطيح!

ارواح نشوفو الطريقة الصحيحة، فأقل من دقيقتين.

الرتابة: سؤال واحد. من كل حد للي بعدو، نطلعو ولا نهبطو؟

الطريقة الأولى: الفرق. نحسبو u تاع n زائد واحد، ناقص u تاع n. موجب: متزايدة تماماً. سالب: متناقصة تماماً.

مثال: u تاع n يساوي ثلاثة n زائد واحد، على n زائد واحد. نعوّضو n بـ n زائد واحد، نطرحو، ونوحّدو المقام. يبقى اثنين، على n زائد واحد ضرب n زائد اثنين. ديما موجب، إذن متزايدة تماماً.

الطريقة الثانية: النسبة. نقارنوها بواحد، بصح غير كي تكون الحدود موجبة تماماً.

v تاع n يساوي n زائد واحد، على ثلاثة أس n. نقسمو كل حد على لي قبلو: نلقاو n زائد اثنين، على ثلاثة n زائد ثلاثة. أصغر من واحد، إذن متناقصة تماماً.

ومحدودة؟ معناها كاين أرضية وكاين سقف. نرجعو لـ u تاع n: متزايدة، إذن الأرضية هي الحد الأول: واحد. والسقف: ثلاثة، خاطر u تاع n ناقص ثلاثة ديما سالب. تقرّب للسقف، وما توصلوش.

وعلاه طحنا فالأول؟ الفرق كان موجب، ومن بعد ولّى سالب. إذن ماشي رتيبة. أربعة حدود ما يكفيوش: لازم الإشارة لكل n.

الخلاصة: الفرق، قارنو بصفر. النسبة، قارنها بواحد، والحدود موجبة. محدودة: أرضية وسقف. وما تحكمش من الحدود الأولى.

**Recording tips:** leave a short silence after «متزايدة…» (the goat is in the air) and about a second after «وتطيح!» (it falls down the hole).

## Timed plan (estimates)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 2.0 | The goat is already in mid-air and lands on index 0; the sign «الباك · المتتاليات / ادرس **رتابة** المتتالية / aₙ = n²(4 − n)» swings | فالباك، ادرس رتابة المتتالية. |
| 2.5 – 6.9 | A «؟» over indices 1, 2, 3; the pillars **3**, **8**, **9** shoot up and the goat jumps onto each | تحسب الحدود الأولى: صفر، ثلاثة، ثمانية، تسعة. طالعة! |
| 7.6 – 9.1 | A dashed pillar «؟» above index 4; the goat leaps with its eyes closed. Pill «متزايدة! … معزة ولو طارت 🐐» | تقول متزايدة… |
| 9.1 – 10.6 | The dashed pillar bursts; the goat drops to **0** (thud), then down the hole **−25** | وتطيح! |
| 10.9 – 14.6 | It climbs out with stars around its head. Chips **الفرق · النسبة · محدودة · الفخ**, pill «⏱ أقل من دقيقتين» | ارواح نشوفو الطريقة الصحيحة، فأقل من دقيقتين. |
| 14.7 – 19.0 | Two pillars, n and n + 1; the goat parachutes onto the first. The second goes up (green riser), then down (red riser) | الرتابة: سؤال واحد. من كل حد للي بعدو، نطلعو ولا نهبطو؟ |
| 19.7 – 27.5 | Chip الفرق. Card **uₙ₊₁ − uₙ**; **> 0 ⇒ ↗** with a «+» riser, **< 0 ⇒ ↘** with a «−» riser | الطريقة الأولى: الفرق … متناقصة تماماً. |
| 28.4 – 43.2 | The pillars become 1, 2, 7/3, 5/2, 13/5, 8/3. Card **uₙ = (3n + 1)/(n + 1)**, **uₙ₊₁ = (3n + 4)/(n + 2)**; then the difference, the common denominator, **= 2/((n + 1)(n + 2)) > 0**. The goat walks up, green arrows. Chip ✓ | مثال … إذن متزايدة تماماً. |
| 43.5 – 48.5 | Chip النسبة. Card **uₙ₊₁/uₙ**: > 1 ⇒ ↗, < 1 ⇒ ↘, «غير إذا uₙ > 0». Pill «⚠️ شرط: الحدود موجبة تماماً» | الطريقة الثانية: النسبة … موجبة تماماً. |
| 48.6 – 59.0 | The pillars become 1, 2/3, 1/3, 4/27, 5/81, 2/81. Card **vₙ = (n + 1)/3ⁿ > 0**, **vₙ₊₁/vₙ = (n + 2)/(3n + 3) < 1**, silent (n + 2 < 3n + 3). The goat walks down, red arrows. Chip ✓ | v تاع n يساوي … إذن متناقصة تماماً. |
| 59.7 – 73.8 | Chip محدودة. Back to uₙ: a green floor **m** (61.3), a glass ceiling **M** (62.0) with the goat on it. **m = 1** (66.9), **M = 3** (68.3); red arrows from the ceiling to the pillars, **uₙ − 3 = −2/(n + 1) < 0**; zoom out to 19 pillars that approach 3 without touching it | ومحدودة؟ … وما توصلوش. |
| 74.7 – 83.0 | Chip الفخ, pill «علاه طحنا؟». Back to aₙ with the differences **+3 +5 +1** (green) then **−9 −25** (red); the goat goes down by parachute. «الإشارة تتبدّل ⇐ ماشي رتيبة», «لازم إشارة uₙ₊₁ − uₙ لكل n» | وعلاه طحنا فالأول؟ … لازم الإشارة لكل n. |
| 83.9 – 95.1 | The summary, the goat on top of the card, one line per phrase. Held 2.1 s after the voice | الخلاصة: … من الحدود الأولى. |
| 95.1 – 99.1 | *(YouTube only)* End card «📚 رتابة المتتاليات وتحديدها / التمارين تاع هذا الدرس فالتطبيق» with the app footer | |

Colour code: cyan = the index n and the ceiling; yellow = the terms; green = up, positive, the floor; red = down, negative, the hole.

## Post package (YouTube Short)

### When to post
Between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload, after `mt_seq_l1`. Upload as **public**.

### Title (≤ 100 characters)
ادرس رتابة المتتالية 🐐 الفرق، النسبة والمتتالية المحدودة باك رياضيات

### Description
رتابة المتتاليات وتحديدها لشعبة رياضيات وتقني رياضي 📚 كيفاش تدرس اتجاه تغير متتالية بحساب الفرق أو النسبة، كيفاش تبيّن أنها محدودة من الأعلى ومن الأسفل، والفخ: علاه الحدود الأولى ما تكفيش ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#المتتاليات #الباك #bac2027 #رياضيات #Shorts

Spell-check: «رتابة المتتاليات», «اتجاه تغير متتالية», «محدودة».

### Cover
`cover.png`: the goat in the air above the pillar that isn't there. Made with:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_seq_l2/index.html 8.95 lessons/mt_seq_l2/cover.png "رتابة المتتاليات" "طالعة… وتطيح!" --top 1290` (8.95 = just before `M.fall`; adjust it to the recording)

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
وقولولنا: شكون فيكم كتب «متزايدة» غير من الحدود الأولى؟ معزة ولو طارت 🐐😂👇

### Reply templates
- **«وقتاش نستعمل الفرق ووقتاش النسبة؟»:** «الفرق يمشي ديما. النسبة تعاونك كي يكونو أسس (كيما 3ⁿ)، بصح لازم الحدود موجبة تماماً 👌».
- **«علاه لازم الحدود موجبة؟»:** «خاطر كي نضربو فعدد سالب، المتباينة تتقلب. مثال: −1، −2، −4: النسبة 2 أكبر من 1، والمتتالية متناقصة 😉».
- **«السقف لازم يكون 3؟»:** «لا، 4 ولا 100 تاني يحدّوها من الأعلى. 3 هو أصغر واحد يخدم هنا 👌».
- **«هذي المتتالية متناقصة ابتداءً من رتبة؟»:** «إيه 👏 aₙ متناقصة تماماً ابتداءً من n = 3، بصح على ℕ كامل ماشي رتيبة».
- **«نقدر نستعمل المشتقة؟»:** «إيه، إذا uₙ = f(n) و f رتيبة على [0 ; +∞[، المتتالية عندها نفس الاتجاه».

### Next in the series
`mt_seq_l3` «المتتاليات الحسابية والهندسية: الحدّ العام والمجموع».

## Scorecards

**YouTube at 48 h:** views, average % viewed (target ≥ 50%), viewed vs swiped away (target ≥ 60%), subscribers gained, Play-link clicks.

**In the app at 2 weeks:** the share of learners who start the video and who finish it, and the first-try pass rate of watchers vs non-watchers.

## Math check

The terms, differences, ratio and bounds were also checked with exact fractions for n up to 38.

- **aₙ = n²(4 − n):** 0, 3, 8, 9, 0, −25 ✔. Differences: +3, +5, +1, −9, −25 ✔. Both signs occur, so it is not monotone on ℕ ✔. For n ≥ 3, aₙ₊₁ − aₙ = −3n² + 5n + 3 < 0 (−9 at n = 3, then smaller) ✔.
- **uₙ = (3n + 1)/(n + 1):** 1, 2, 7/3, 5/2, 13/5, 8/3 ✔. uₙ₊₁ = (3n + 4)/(n + 2) ✔. (3n + 4)(n + 1) − (3n + 1)(n + 2) = (3n² + 7n + 4) − (3n² + 7n + 2) = 2 ✔, so uₙ₊₁ − uₙ = 2/((n + 1)(n + 2)) > 0 ✔.
- **Bounds:** increasing ⇒ uₙ ≥ u₀ = 1 ✔. uₙ − 3 = (3n + 1 − 3n − 3)/(n + 1) = −2/(n + 1) < 0 ⇒ uₙ < 3 ✔. The gap 2/(n + 1) tends to 0 and is never 0: «تقرّب وما توصلوش» ✔.
- **vₙ = (n + 1)/3ⁿ:** 1, 2/3, 1/3, 4/27, 5/81, 2/81 ✔ (6/243 = 2/81). vₙ > 0 ✔. vₙ₊₁/vₙ = (n + 2)/3ⁿ⁺¹ × 3ⁿ/(n + 1) = (n + 2)/(3n + 3) ✔, below 1 because n + 2 < 3n + 3 for every n ≥ 0 ✔.
- **The ratio rule** is shown with its condition (strictly positive terms) in the voice, on the card and on the pill ✔.
- **The drawing:** pillar heights are to scale within each sequence; the hole stands for −25 and is not to scale.
