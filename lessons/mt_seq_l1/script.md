# Lesson video mt_seq_l1: تعريف المتتاليات وحساب حدودها (≈ 104 s)

**Status:** script, waiting for the owner's review and recording. The times below are **estimates** (209 words, at the pace of `mt_func_l5`: 229 words in 107 s, pauses included). Once the voice is recorded, `tools/align.py` gives the real times.

**Where it plays:**
- **In the app:** the first lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`, `mt_seq_l1`, a theory lesson), as the «شوف الشرح» video before the worked example. The embed stops about 2 s after the voice (≈ 100 s), while the summary is still on screen, so the app footer never shows inside the app.
- **On YouTube:** the whole file as a Short, with the 4 s app end card (`templates/quiz-footer.html`) after the summary.

**What it covers (from the lesson in Supabase, read Dec 23):**
- **Hook text:** a sequence is defined by its general term uₙ = f(n), directly in terms of n, or by a recurrence uₙ₊₁ = f(uₙ) from a known first term uₙ₀.
- **Formula card:** `fc_mt_seq_defs` «تعريف المتتالية»: uₙ = f(n) or uₙ₊₁ = f(uₙ), uₙ₀ given.
- **Worked example:** u₀ = 1, uₙ₊₁ = −2uₙ + 5, giving 3, −1, 7.
- **The 5 questions:**
  1. MCQ: u₀ = 3, uₙ₊₁ = 2uₙ − 4, find u₁ (2);
  2. fill: uₙ = 3n − 1, find u₄ (11);
  3. true or false: uₙ = 1/(n − 3) has a defined u₃ (false);
  4. MCQ: u₀ = 2, uₙ₊₁ = uₙ² + 1, find u₂ (26);
  5. fill: uₙ = (2n − 1)/(n + 1), find u₄ (7/5).

**Examples are new on purpose:** the video uses u₀ = 2, uₙ₊₁ = 3uₙ − 2 (2, 4, 10, 28, …), the same sequence as uₙ = 3ⁿ + 1, and vₙ = √(n − 4) for the first index. None of them appears in this lesson, in the rest of `mt_seq` or in the sequence reels (02, 12, 16, 20). The undefined-term idea is shown with a root, not a fraction, so question 3 (a zero denominator) stays real practice.

## Idea brief

- **Topic:** the two ways to define a sequence, how to compute terms with each, and the two mistakes that lose the first question.
- **Angle:** the sequences exercise in the BAC usually opens with «احسب u₁، u₂، u₃». It looks free, but putting the **index** in place of the **previous term** gives u₃ = 4 instead of 28.
- **One world that grows:** one long row of numbered boxes. The number **under** a box is n, the number **inside** is uₙ. Everything happens on that row:
  - the recurrence is an arrow «×3 − 2» that hops from one box to the next;
  - u₁₀ is far away, so the camera slides along the row, box after box (10 hops);
  - the general term is a beam that goes straight from n to its box (1 step);
  - uₙ₊₁ moves to the next box, uₙ + 1 changes what is inside the same box;
  - for vₙ, boxes 0 to 3 are locked and the row starts at 4.
- **Hook (0–5.8 s):** frame 0 is mid-action: the BAC sheet is already sliding up, with u₀ = 2, uₙ₊₁ = 3uₙ − 2 and «1) احسب u₁، u₂، u₃» highlighted.
- **The puzzle (6–11.6 s):** a pen writes u₃ = 3 × 2 − 2 = 4, a red ✗ lands on it, then 28 ✓. The viewer sees the mistake but not yet the reason.
- **Discovery:** the same numbers come out of both definitions (3⁰ + 1 = 2, 3¹ + 1 = 4, 3² + 1 = 10, 3³ + 1 = 28), so one sequence can have two definitions, and one of them gets to u₁₀ in one step.
- **Core takeaway:** recurrence = from the previous term; general term = replace n directly.
- **Callbacks:**
  - The struck-out u₃ = 4 from the hook comes back when the trap is explained.
  - The four chips (تراجعية · حد عام · uₙ₊₁ ≠ uₙ + 1 · أول حد) are the steps and the four lines of the summary.
- **Ending:** the summary in four lines, then stop. Lesson videos end on the takeaway, not on a question.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s («فالباك، تمرين المتتاليات»).
  - The promise by about 12 s («كاين فخ…», then «نفهموها من الأول، فأقل من دقيقتين»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (estimated times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 5.8 | The BAC sheet «الباك · المتتاليات / التمرين 1» slides up (already moving at frame 0): **u₀ = 2**, **uₙ₊₁ = 3uₙ − 2**, then «1) احسب u₁، u₂، u₃», highlighted as it is read | فالباك، تمرين المتتاليات غالباً يبدا ب: احسب u واحد، u اثنين، u ثلاثة. |
| 6.2 – 11.6 | A pen writes **u₃ = 3 × 2 − 2 = 4**; a red ✗ lands with a thud at «أربعة»; **28 ✓** in green at «ثمانية وعشرين» | ساهلة؟ كاين فخ يخليك تلقى u ثلاثة تساوي أربعة، والصحيح ثمانية وعشرين! |
| 12.0 – 15.1 | The sheet flies off. Four chips pop: **تراجعية · حد عام · uₙ₊₁ ≠ uₙ + 1 · أول حد**. Pill «⏱ أقل من دقيقتين» | ارواح نفهموها من الأول، فأقل من دقيقتين. |
| 15.6 – 22.7 | The row of boxes rolls in: 0, 1, 2, 3, … **under** the boxes (label «n: رقم الصندوق», cyan), a «?» **inside** each (label «uₙ: العدد لي داخلو», yellow) | المتتالية: تخيّلها صناديق مرقّمة. n هو رقم الصندوق، و u تاع n هو العدد لي داخلو. |
| 23.1 – 32.9 | Chip تراجعية lights. Box 0 opens: **2**. Card **u₀ = 2**, then **uₙ₊₁ = 3uₙ − 2**; the arrow «×3 − 2» appears between box 0 and box 1. uₙ₊₁ is tagged «الحد لي من بعد», uₙ «الحد لي قبلو» | الطريقة الأولى: علاقة تراجعية. يعطيوك الحد الأول، u صفر يساوي اثنين، والقاعدة: كل حد يساوي ثلاثة ضرب الحد لي قبلو، ناقص اثنين. |
| 33.4 – 44.5 | The arrow hops three times; each time the number flies out of its box into the card, and the result drops in the next box: **u₁ = 3 × 2 − 2 = 4**, **u₂ = 3 × 4 − 2 = 10**, **u₃ = 3 × 10 − 2 = 28** | u واحد: ثلاثة ضرب اثنين، ناقص اثنين، أربعة. u اثنين: ثلاثة ضرب أربعة، ناقص اثنين، عشرة. u ثلاثة: ثلاثة ضرب عشرة، ناقص اثنين، ثمانية وعشرين. |
| 44.9 – 49.8 | The hook's struck-out line comes back: u₃ = 3 × **2** − 2 = 4 ✗. On box 2, the index 2 below glows red (✗) and the 10 inside glows green (✓) | وين الفخ؟ تعوّض برقم الصندوق، اثنين، بلاصة العدد لي داخلو، عشرة. |
| 50.3 – 55.6 | «u₁₀ = ؟». The camera slides along the row while the arrow hops box after box, with a counter «خطوة 1 … 10»; the boxes fill: 82, 244, 730, 2188, 6562, 19684, **59050**. Chip ✓ | بصح لو يطلبو u عشرة؟ لازم تفتح الصناديق واحد بواحد: عشر خطوات! |
| 56.0 – 64.9 | Chip حد عام lights. Card **uₙ = 3ⁿ + 1**; small and silent under the first boxes: 3⁰ + 1 = 2, 3¹ + 1 = 4, 3² + 1 = 10, 3³ + 1 = 28, each with a ✓, and the small note «تتبرهن بالتراجع (الدرس 5)». Then n = 10: a beam goes straight to box 10, **u₁₀ = 3¹⁰ + 1 = 59050**, counter «خطوة 1». Chip ✓ | الطريقة الثانية: الحد العام، بدلالة n. نفس المتتالية تتكتب: ثلاثة أس n، زائد واحد. تعوّض n بعشرة، وتوصل فخطوة وحدة. |
| 65.4 – 75.2 | Chip uₙ₊₁ ≠ uₙ + 1 lights, on boxes 2 and 3. Left card **u₂₊₁ = u₃ = 28**, the +1 glowing in the index, and the marker steps to box 3. Right card **u₂ + 1 = 10 + 1 = 11**, the +1 glowing outside, and the marker stays on box 2. Chip ✓ | ردبالك من الكتابة: زائد واحد لتحت، مع n: الصندوق لي من بعد. زائد واحد برّا: نفس الصندوق، ونزيدو واحد للعدد لي داخلو. |
| 75.6 – 86.3 | Chip أول حد lights. A new row for **vₙ = √(n − 4)**. n = 3: √(−1) ✗. Boxes 0–3 lock with a click, one after the other; **n − 4 ≥ 0 ⇔ n ≥ 4**; box 4 opens: **v₄ = √0 = 0**, tagged «n₀ = 4», then silently v₅ = 1. Chip ✓ | وآخر حاجة: منين تبدا المتتالية؟ v تاع n يساوي جذر n ناقص أربعة. قبل أربعة، الجذر ما يتحسبش، إذن أول حد هو v أربعة. |
| 86.7 – 100 | The summary «الخلاصة», one line per phrase: **① uₙ₊₁ = f(uₙ) ⇐ من الحد لي قبلو** · **② uₙ = f(n) ⇐ نعوّض n مباشرة** · **③ uₙ₊₁ الحد الموالي · uₙ + 1 نزيدو 1** · **④ أول حد: n₀**. Held 2 s after the voice | الخلاصة: تراجعية، كل حد من لي قبلو. حد عام، تعوّض n مباشرة. زائد واحد لتحت، الحد لي من بعد. وقبل ما تحسب، شوف منين تبدا. |
| 100 – 104 | *(YouTube only: the app embed ends before it)* End card «📚 تعريف المتتاليات / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (المتتاليات, فخ, مرقّمة, داخلو, تراجعية, لي قبلو, الحد العام, خطوة وحدة, ردبالك, لتحت, برّا, منين تبدا), `[c]` cyan for the expressions.

Colour code:
- cyan = the index n (under the box) and the general term;
- yellow = the term uₙ (inside the box) and what is highlighted;
- green = the right result;
- red = the wrong substitution, the locked boxes.

## Voiceover (copy-ready, 209 words)

فالباك، تمرين المتتاليات غالباً يبدا ب: احسب u واحد، u اثنين، u ثلاثة.

ساهلة؟ كاين فخ يخليك تلقى u ثلاثة تساوي أربعة، والصحيح ثمانية وعشرين!

ارواح نفهموها من الأول، فأقل من دقيقتين.

المتتالية: تخيّلها صناديق مرقّمة. n هو رقم الصندوق، و u تاع n هو العدد لي داخلو.

الطريقة الأولى: علاقة تراجعية. يعطيوك الحد الأول، u صفر يساوي اثنين، والقاعدة: كل حد يساوي ثلاثة ضرب الحد لي قبلو، ناقص اثنين.

u واحد: ثلاثة ضرب اثنين، ناقص اثنين، أربعة. u اثنين: ثلاثة ضرب أربعة، ناقص اثنين، عشرة. u ثلاثة: ثلاثة ضرب عشرة، ناقص اثنين، ثمانية وعشرين.

وين الفخ؟ تعوّض برقم الصندوق، اثنين، بلاصة العدد لي داخلو، عشرة.

بصح لو يطلبو u عشرة؟ لازم تفتح الصناديق واحد بواحد: عشر خطوات!

الطريقة الثانية: الحد العام، بدلالة n. نفس المتتالية تتكتب: ثلاثة أس n، زائد واحد. تعوّض n بعشرة، وتوصل فخطوة وحدة.

ردبالك من الكتابة: زائد واحد لتحت، مع n: الصندوق لي من بعد. زائد واحد برّا: نفس الصندوق، ونزيدو واحد للعدد لي داخلو.

وآخر حاجة: منين تبدا المتتالية؟ v تاع n يساوي جذر n ناقص أربعة. قبل أربعة، الجذر ما يتحسبش، إذن أول حد هو v أربعة.

الخلاصة: تراجعية، كل حد من لي قبلو. حد عام، تعوّض n مباشرة. زائد واحد لتحت، الحد لي من بعد. وقبل ما تحسب، شوف منين تبدا.

**Recording tips:**
- «ثلاثة أس n، زائد واحد»: a short pause after n, so it isn't heard as 3ⁿ⁺¹.
- «جذر، n ناقص أربعة»: say «n ناقص أربعة» in one breath, because the root covers all of it.
- Stress «لتحت» and «برّا»: the whole difference between uₙ₊₁ and uₙ + 1 is there.
- Leave about half a second between paragraphs. Any wording that feels more natural is fine: the scene follows the recording.

## Post package (YouTube Short)

### When to post
- Any day between 17:00 and 20:00 Algeria time, at least 6 h after the previous YouTube upload.
- Upload it as **public** (not unlisted): the app embeds it either way, and public lets it reach the Shorts feed.

### Title (≤ 100 characters)
المتتاليات من الصفر 🔥 احسب u₁ u₂ u₃ بلا ما تطيح فالفخ | باك رياضيات

### Description
تعريف المتتاليات وحساب الحدود لشعبة رياضيات وتقني رياضي 📚 العلاقة التراجعية، الحد العام بدلالة n، الفرق بين uₙ₊₁ و uₙ + 1، ومنين تبدا المتتالية ✅
تمارين على هذا الدرس في تطبيق دالة 📲 [Google Play link]
#المتتاليات #الباك #bac2027 #رياضيات #Shorts

Spell-check: «المتتاليات», «العلاقة التراجعية», «الحد العام».

### Cover (thumbnail frame)
The trap frame (≈ 47 s: the row 2, 4, 10, 28 with box 2's index in red and its content in green), with the title «احسب u₁ u₂ u₃» and «الفخ لي يضيّع النقطة». Final time and `tools/cover.js` command once the scene exists.

### Pinned comment
📲 تمارين هذا الدرس (وكامل دروس الباك) في تطبيق دالة: [Google Play link]
ولا تنساش: فالعلاقة التراجعية تعوّض بالحد لي قبلو، ماشي بالرقم n 👀 شكون فيكم طاح فهذا الفخ؟ 👇

### Reply templates
- **«كيفاش لقيتو 3ⁿ + 1؟»:** «الدليل: 3 × (3ⁿ + 1) − 2 = 3ⁿ⁺¹ + 1، والحد الأول 3⁰ + 1 = 2 ✅ هذا هو البرهان بالتراجع. وفالباك يوصلوك ليها بمتتالية مساعدة: vₙ = uₙ − 1 هندسية أساسها 3 😉».
- **«3ⁿ + 1 ولا 3ⁿ⁺¹؟»:** «3ⁿ ومن بعد + 1 👌 جرّب n = 0: الأولى تعطي 2 (صحيحة)، والثانية تعطي 3».
- **«كل متتالية تراجعية عندها حد عام بدلالة n؟»:** «ماشي ديما نقدرو نكتبوه بصيغة بسيطة. كي يكون ممكن، الباك يعاونك بالأسئلة لي قبل».
- **«u₃ هو الحد الثالث؟»:** «كي تبدا من u₀، u₃ هو الحد الرابع 👀 عدّ: u₀، u₁، u₂، u₃».
- **Confusion:** «قولي وين حبست بالضبط: التراجعية، الحد العام، الكتابة ولا أول حد؟ 👇».
- **A topic request:** «سجّلناها ✍️ الفيديوهات ماشيين بنفس ترتيب الدروس فالتطبيق».

### Next in the series
`mt_seq_l2` «رتابة المتتاليات وتحديدها»: the sign of uₙ₊₁ − uₙ, the ratio, bounded sequences. It reuses uₙ₊₁ ≠ uₙ + 1 from this video.

## Scorecards

**YouTube at 48 h:**
- views;
- average view duration and % viewed (target ≥ 50%);
- «viewed vs swiped away» (target ≥ 60% viewed);
- subscribers gained;
- Play-link clicks from the description.

**In the app at 2 weeks** (once the video card ships):
- the share of learners who open `mt_seq_l1` and start the video;
- the share who finish it;
- the lesson's first-try pass rate for watchers vs non-watchers.

## Math check

- **The recurrence:** u₀ = 2, uₙ₊₁ = 3uₙ − 2: u₁ = 6 − 2 = 4, u₂ = 12 − 2 = 10, u₃ = 30 − 2 = 28, then 82, 244, 730, 2188, 6562, 19684, u₁₀ = 59050 ✔ (computed with a script).
- **The trap:** putting the index n = 2 in place of u₂ gives 3 × 2 − 2 = 4, which is wrong; the right value is 3 × u₂ − 2 = 3 × 10 − 2 = 28 ✔. (4 is also the value of u₁, a coincidence: the row shows both, so the red mark goes on the index 2 only.)
- **The general term:** uₙ = 3ⁿ + 1. Base: 3⁰ + 1 = 2 = u₀ ✔. Step: 3(3ⁿ + 1) − 2 = 3ⁿ⁺¹ + 1 ✔. It matches the recurrence for n = 0 to 10 ✔. 3¹⁰ + 1 = 59049 + 1 = 59050 ✔. The video states it and says on screen that it is proved by induction; it does not claim that four matching values are a proof.
- **Number of steps:** from u₀, u₁₀ takes 10 applications of the recurrence ✔.
- **uₙ₊₁ against uₙ + 1 at n = 2:** u₃ = 28, u₂ + 1 = 11 ✔.
- **The first index:** √(n − 4) needs n − 4 ≥ 0, so n ≥ 4 (n a natural number); v₃ = √(−1) is not defined in ℝ; v₄ = 0, v₅ = 1 ✔. «قبل أربعة» = n ∈ {0, 1, 2, 3} ✔.
- **The exam claim:** «غالباً يبدا ب» (often), not «ديما»; no year is named.
- **No overlap with the lesson:** the worked example is −2uₙ + 5 from 1; the questions use 2uₙ − 4 from 3, 3n − 1, 1/(n − 3), uₙ² + 1 from 2 and (2n − 1)/(n + 1).
