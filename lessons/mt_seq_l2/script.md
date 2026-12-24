# Lesson video mt_seq_l2: رتابة المتتاليات وتحديدها (135 s)

**Status:** rendered with the owner's voiceover (Dec 24): `renders/lessons/mt_seq_l2_135s.mp4`, `cover.png`.

**The voice:** the owner's 130.18 s recording. 1.7 s of silence was added at 116.27 s, between the summary and the CTA, so the app's copy can stop cleanly. Nothing else was cut.

**Where it plays:**
- **In the app:** the second lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`, `mt_seq_l2`, a theory lesson), before the worked example. The app's copy stops at `APP_END` = 117.6 s, while the summary is still on screen, so it has no CTA.
- **On YouTube:** the whole file as a Short, with the app tour and the «رابط» CTA (117.8 – 135 s), then the app footer (`templates/quiz-footer.html`).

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
- **One world that grows:** a roller coaster. Tower n is as high as the term of index n, and the rail runs over the towers.
  - Monotone = the rail from tower n to tower n + 1 always goes the same way; the riser between them **is** uₙ₊₁ − uₙ.
  - The same towers change height for each sequence; the rail lights up green (increasing) or red (decreasing).
  - Bounded = a floor and a ceiling. A point runs along the rail towards the ceiling and never touches it.
- **Hook, a new one (the owner asked to replace the goat):** «طالعة!… غالط!» as a ride. After the 4th term everything is fog, and the rail seems to go on up. On «غالط!» the fog clears, the rail drops, and the cart dives to 0, then to −25 under the ground.
- **Callback:** «وعلاه طحنا فالأول؟» plays the same drop again, this time with the differences on it.
- **Ending:** the summary in four lines. Then, on YouTube only, the app tour (the owner's request, modelled on reel 10) and the keyword «رابط».

## Voiceover (as recorded)

فالباك، يقلك ادرس رتابة المتتالية.

تحسب الحدود الأولى: صفر، ثلاثة، ثمانية، تسعة. طالعة! تقول متزايدة… غالط!

ارواح نشوفو الطريقة الصحيحة، فأقل من دقيقتين.

الرتابة: سؤال واحد. من كل حد للي بعدو، نطلعو ولا نهبطو؟

الطريقة الأولى: الفرق. نحسبو u تاع n زائد واحد، ناقص u تاع n. موجب: متزايدة تماماً. سالب: متناقصة تماماً.

مثال: u تاع n يساوي ثلاثة n زائد واحد، على n زائد واحد. نعوّضو n بـ n زائد واحد، نطرحو، ونوحّدو المقام. يبقى اثنين، على n زائد واحد ضرب n زائد اثنين. ديما موجب، إذن متزايدة تماماً.

الطريقة الثانية: النسبة. نقارنوها بواحد، بصح غير كي تكون الحدود موجبة تماماً.

v تاع n يساوي n زائد واحد، على ثلاثة أس n. نقسمو كل حد على لي قبلو: نلقاو n زائد اثنين، على ثلاثة n زائد ثلاثة. أصغر من واحد، إذن متناقصة تماماً.

ومحدودة؟ معناها كاين أرضية وكاين سقف. نرجعو لـ u تاع n: متزايدة، إذن الأرضية هي الحد الأول: واحد. والسقف: ثلاثة، خاطر u تاع n ناقص ثلاثة ديما سالب. تقرّب للسقف، وما توصلوش.

وعلاه طحنا فالأول؟ الفرق كان موجب، ومن بعد ولّى سالب. إذن ماشي رتيبة. أربعة حدود ما يكفيوش: لازم الإشارة لكل n.

الخلاصة: الفرق، قارنو بصفر. النسبة، قارنها بواحد، والحدود موجبة. محدودة: أرضية وسقف. وما تحكمش من الحدود الأولى.

*(YouTube only)* واذا حاب تشوف هاذ الدروس، وجميع دروس مادة الرياضيات بطريقة منظمة، وتمارين بعد كل درس، وباكلوريات سابقة، وتحديات مع الآخرين، اكتب «رابط» ونبعثلك تطبيق دالة.

## Timed plan (real times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 2.6 | The cart is already racing past the flags; the sign «الباك · المتتاليات / ادرس **رتابة** المتتالية / aₙ = n²(4 − n)» swings | فالباك، يقلك ادرس رتابة المتتالية. |
| 3.2 – 8.6 | Wide shot: indices 0 to 5, «؟» over 1, 2, 3, fog from 4 on. The towers **3**, **8**, **9** rise and the cart climbs | تحسب الحدود الأولى: صفر، ثلاثة، ثمانية، تسعة. طالعة! |
| 9.4 – 10.9 | The rail goes on up into the fog. Bubble «متزايدة! ✓» | تقول متزايدة… |
| 11.0 – 12.3 | The bubble is struck out, the fog clears, the rail drops; the cart falls to **0**, then to **−25** at the bottom of the chasm | غالط! |
| 12.4 – 15.0 | The ride is played backwards. Chips **الفرق · النسبة · محدودة · الفخ**, pill «⏱ أقل من دقيقتين» | ارواح نشوفو الطريقة الصحيحة، فأقل من دقيقتين. |
| 16.0 – 21.1 | Two towers, n and n + 1: the cart goes up (green riser), then the tower sinks (red riser) | الرتابة: سؤال واحد. من كل حد للي بعدو، نطلعو ولا نهبطو؟ |
| 22.0 – 33.2 | Chip الفرق. Card **uₙ₊₁ − uₙ**; **> 0 ⇒ ↗**, **< 0 ⇒ ↘** | الطريقة الأولى: الفرق … متناقصة تماماً. |
| 34.0 – 52.2 | The towers become 1, 2, 7/3, 5/2, 13/5, 8/3. Card **uₙ = (3n + 1)/(n + 1)**, uₙ₊₁, the difference, the common denominator, **= 2/((n + 1)(n + 2)) > 0**. The cart climbs, the rail turns green | مثال … إذن متزايدة تماماً. |
| 53.1 – 58.8 | Chip النسبة. Card **uₙ₊₁/uₙ**: > 1 ⇒ ↗, < 1 ⇒ ↘, «غير إذا uₙ > 0». Pill «⚠️ شرط: الحدود موجبة تماماً» | الطريقة الثانية: النسبة … موجبة تماماً. |
| 59.8 – 74.5 | The towers become 1, 2/3, 1/3, 4/27, 5/81, 2/81. Card **vₙ = (n + 1)/3ⁿ > 0**, **vₙ₊₁/vₙ = (n + 2)/(3n + 3) < 1**. The cart goes down, the rail turns red | v تاع n يساوي … إذن متناقصة تماماً. |
| 75.5 – 93.4 | Chip محدودة. Floor **m** and ceiling **M**, then **1** and **3**; red arrows for the gap, **uₙ − 3 = −2/(n + 1) < 0**; zoom out to 19 towers, a point runs towards 3 | ومحدودة؟ … وما توصلوش. |
| 94.4 – 104.0 | Chip الفخ, pill «علاه طحنا؟». Back to aₙ: **+3 +5 +1**, then **−9 −25**; the cart drops to 0. «الإشارة تتبدّل ⇐ ماشي رتيبة», «لازم إشارة uₙ₊₁ − uₙ لكل n» | وعلاه طحنا فالأول؟ … لازم الإشارة لكل n. |
| 105.2 – 117.6 | The summary, the cart on top of the card. **The app's copy stops at 117.6** | الخلاصة: … من الحدود الأولى. |
| 117.8 – 123.1 | The phone: the chapters screen, with «رتابة المتتاليات» ringed («هذا الدرس»); then the lesson screen | واذا حاب تشوف هاذ الدروس، وجميع دروس مادة الرياضيات بطريقة منظمة |
| 123.6 – 125.2 | An exercise and its correction | وتمارين بعد كل درس |
| 125.4 – 126.8 | The BAC papers 2022 – 2024 | وباكلوريات سابقة |
| 127.1 – 128.7 | The leaderboard: «أنت» climbs from 6th to 4th | وتحديات مع الآخرين |
| 129.1 – 135.0 | «رابط» is typed as a comment, the reply «نبعثلك التطبيق», then the app footer | اكتب «رابط»، ونبعثلك تطبيق دالة. |

**App screens, no new screenshots needed:** `reels/08-promo/shots/` (chapters, lesson, mcq, sims) and `assets/app-screens/leaderboard-1.jpg` and `-2.jpg` (taken from the leaderboard rebuilt in reel 19; the names and points in it are examples).

Colour code: cyan = the index n and the ceiling; yellow = the terms; green = up, positive, the floor; red = down, negative, the chasm.

## Post package (YouTube Short)

### When to post
Between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload, after `mt_seq_l1`. Upload as **public**.

### Title (≤ 100 characters)
ادرس رتابة المتتالية 🎢 الفرق، النسبة والمتتالية المحدودة باك رياضيات

### Description
رتابة المتتاليات وتحديدها لشعبة رياضيات وتقني رياضي 📚 كيفاش تدرس اتجاه تغير متتالية بحساب الفرق أو النسبة، كيفاش تبيّن أنها محدودة من الأعلى ومن الأسفل، والفخ: علاه الحدود الأولى ما تكفيش ✅
اكتب «رابط» في التعليقات ونبعثلك تطبيق دالة 📲 [Google Play link]
#المتتاليات #الباك #bac2027 #رياضيات #Shorts

Spell-check: «رتابة المتتاليات», «اتجاه تغير متتالية», «محدودة».

### Cover
`cover.png`: «متزايدة!» struck out and the cart going over the top. Made with:
`CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_seq_l2/index.html 11.2 lessons/mt_seq_l2/cover.png "رتابة المتتاليات" "طالعة؟ غالط!" --top 1290`

### Pinned comment
📲 حاب التطبيق؟ اكتب «رابط» ونبعثهولك: كامل دروس الرياضيات، تمارين بعد كل درس وباكالوريات سابقة. [Google Play link]
وقولولنا: شكون فيكم كتب «متزايدة» غير من الحدود الأولى؟ 🎢😂👇

### Reply templates
- **«رابط»:** «تفضل 📲 تطبيق دالة: [Google Play link]. درس الرتابة تلقاه في وحدة المتتاليات العددية 👌».
- **«وقتاش نستعمل الفرق ووقتاش النسبة؟»:** «الفرق يمشي ديما. النسبة تعاونك كي يكونو أسس (كيما 3ⁿ)، بصح لازم الحدود موجبة تماماً 👌».
- **«علاه لازم الحدود موجبة؟»:** «خاطر كي نضربو فعدد سالب، المتباينة تتقلب. مثال: −1، −2، −4: النسبة 2 أكبر من 1، والمتتالية متناقصة 😉».
- **«السقف لازم يكون 3؟»:** «لا، 4 ولا 100 تاني يحدّوها من الأعلى. 3 هو أصغر واحد يخدم هنا 👌».
- **«هذي المتتالية متناقصة ابتداءً من رتبة؟»:** «إيه 👏 aₙ متناقصة تماماً ابتداءً من n = 3، بصح على ℕ كامل ماشي رتيبة».
- **«نقدر نستعمل المشتقة؟»:** «إيه، إذا uₙ = f(n) و f رتيبة على [0 ; +∞[، المتتالية عندها نفس الاتجاه».

### Next in the series
`mt_seq_l3` «المتتاليات الحسابية والهندسية: الحدّ العام والمجموع».

## Scorecards

**YouTube at 48 h:** views, average % viewed (target ≥ 50%), viewed vs swiped away (target ≥ 60%), subscribers gained, Play-link clicks, «رابط» comments.

**In the app at 2 weeks:** the share of learners who start the video and who finish it, and the first-try pass rate of watchers vs non-watchers.

## Math check

The terms, differences, ratio and bounds were also checked with exact fractions for n up to 38.

- **aₙ = n²(4 − n):** 0, 3, 8, 9, 0, −25 ✔. Differences: +3, +5, +1, −9, −25 ✔. Both signs occur, so it is not monotone on ℕ ✔. For n ≥ 3, aₙ₊₁ − aₙ = −3n² + 5n + 3 < 0 (−9 at n = 3, then smaller) ✔.
- **uₙ = (3n + 1)/(n + 1):** 1, 2, 7/3, 5/2, 13/5, 8/3 ✔. uₙ₊₁ = (3n + 4)/(n + 2) ✔. (3n + 4)(n + 1) − (3n + 1)(n + 2) = (3n² + 7n + 4) − (3n² + 7n + 2) = 2 ✔, so uₙ₊₁ − uₙ = 2/((n + 1)(n + 2)) > 0 ✔.
- **Bounds:** increasing ⇒ uₙ ≥ u₀ = 1 ✔. uₙ − 3 = (3n + 1 − 3n − 3)/(n + 1) = −2/(n + 1) < 0 ⇒ uₙ < 3 ✔. The gap 2/(n + 1) tends to 0 and is never 0: «تقرّب وما توصلوش» ✔.
- **vₙ = (n + 1)/3ⁿ:** 1, 2/3, 1/3, 4/27, 5/81, 2/81 ✔ (6/243 = 2/81). vₙ > 0 ✔. vₙ₊₁/vₙ = (n + 2)/3ⁿ⁺¹ × 3ⁿ/(n + 1) = (n + 2)/(3n + 3) ✔, below 1 because n + 2 < 3n + 3 for every n ≥ 0 ✔.
- **The ratio rule** is shown with its condition (strictly positive terms) in the voice, on the card and on the pill ✔.
- **The drawing:** tower heights are to scale within each sequence, and so is the chasm at −25. The rail between two towers is only a drawing: a sequence has values at whole n only, which is why the terms are on the towers.
