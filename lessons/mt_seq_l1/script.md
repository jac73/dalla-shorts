# Lesson video mt_seq_l1: تعريف المتتاليات وحساب حدودها (105 s)

**Status:** rendered. Video: `renders/lessons/mt_seq_l1_105s.mp4`. Cover: `cover.png`. Voice: `voice.flac` (98.9 s, the owner's recording, WAV → FLAC; it follows the script word for word). The times below come from the recording: `tools/align.py` (50 segments, Whisper small) plus silencedetect at −30 dB / 0.06 s for the word pins.

**Where it plays:**
- **In the app:** the first lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`, `mt_seq_l1`, a theory lesson), as the «شوف الشرح» video before the worked example. The embed stops at **101 s** (`end=101`), 2.1 s after the voice, while the summary is still on screen, so the app footer never shows inside the app.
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
- **One world that grows:** one long row of numbered boxes, and a little mouse with a school bag that lives on it. The number **under** a box is n, the number **inside** is uₙ. Everything happens on that row:
  - the recurrence is a hop: the mouse carries the previous term, passes «×3 − 2», and drops the next term in the next box;
  - u₁₀ is far away: 8 more hops (step 10 in total), and the mouse arrives exhausted;
  - the general term is the school bag turning into a rocket: from box 0 to box 10 in one flight;
  - uₙ₊₁ is a hop to the next box, uₙ + 1 is a «+1» dropped on the same box;
  - for vₙ, padlocks slam on boxes 0 to 3 behind the running mouse, and the row starts at 4.
- **Hook (0–12 s), a new one on purpose:** the owner asked for no more repeated openings (the BAC sheet sliding up opened almost every reel). «كاين فخ» is taken literally: a real mousetrap. Frame 0 is mid-action: the mouse is in the air above the boxes and a sign «الباك · تمرين المتتاليات» is swinging. On box u₃ waits a piece of cheese marked **4**. The viewer sees the red bar before the mouse does; it snaps on «أربعة», then the box bursts open with **28**.
- **Discovery:** the same numbers come out of both definitions (3⁰ + 1 = 2, 3¹ + 1 = 4, 3² + 1 = 10, 3³ + 1 = 28), so one sequence can have two definitions, and one of them gets to u₁₀ in one step.
- **Core takeaway:** recurrence = from the previous term; general term = replace n directly.
- **Callbacks:**
  - The mousetrap and its cheese «4» come back when the mistake is explained.
  - The four chips (تراجعية · حد عام · uₙ₊₁ ≠ uₙ + 1 · أول حد) are the steps and the four lines of the summary.
- **Ending:** the summary in four lines, then stop. Lesson videos end on the takeaway, not on a question.

## Differences from the reels (this is a lesson, not an ad)

- No comment-keyword CTA in the voice, no mini pill, no closing quiz.
- Still applied from the reels:
  - BAC + topic on screen and in the voice by 3 s («فالباك، تمرين المتتاليات»).
  - The promise by about 12 s («كاين فخ…», then «نفهموها من الأول، فأقل من دقيقتين»).
  - One world that grows, chips that turn into ✓.
  - No header strip, the thin progress bar only.

## Timed plan (real times from the voice)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 2.9 | The mouse lands on box u₀ (0.42), which opens on **2** (0.55). The swinging sign «الباك / تمرين **المتتاليات**», then on it **u₀ = 2** (1.5) and **uₙ₊₁ = 3uₙ − 2** (2.1) | فالباك، تمرين المتتاليات غالباً يبدا ب: |
| 3.2 – 5.2 | The mouse hops to boxes 1 and 2; tags **u₁ = ?** (3.62), **u₂ = ?** (4.14), **u₃ = ?** (4.67). On box 3: cheese marked **4**, on a mousetrap | احسب u واحد، u اثنين، u ثلاثة. |
| 6.1 – 9.8 | Stars in the mouse's eyes (6.0). The view closes in, the screen turns red and the bar glows (7.2); the mouse tiptoes and reaches out. **SNAP** on «أربعة» (9.42): white flash, shake, the mouse jumps, **u₃ = 4 ✗** | ساهلة؟ كاين فخ يخليك تلقى u ثلاثة تساوي أربعة، |
| 10.1 – 11.4 | Box 3 bursts open (10.75): the trap flies off, confetti, **u₃ = 28 ✓** | والصحيح ثمانية وعشرين! |
| 12.5 – 14.7 | Four chips pop: **تراجعية · حد عام · uₙ₊₁ ≠ uₙ + 1 · أول حد**. Pill «⏱ أقل من دقيقتين» (13.8). The mouse runs back to box 0 | ارواح نفهموها من الأول، فأقل من دقيقتين. |
| 15.7 – 22.7 | The boxes close and ripple; zoom out on the row; the numbers 0, 1, 2… pop under them (17.86). They glow cyan: **n ← رقم الصندوق** (19.11); the windows glow yellow: **uₙ ← العدد لي داخلو** (20.94) | المتتالية: تخيّلها صناديق مرقّمة. n هو رقم الصندوق، و u تاع n هو العدد لي داخلو. |
| 23.7 – 33.9 | Chip تراجعية. Card «علاقة تراجعية» with **uₙ₊₁ = f(uₙ)** (24.9), then **u₀ = 2** (27.95), box 0 opens (28.6); **uₙ₊₁** «الحد الموالي» (30.4) **= 3 ×** (31.5) **uₙ** «لي قبلو» (32.05) **− 2** (33.0) | الطريقة الأولى: علاقة تراجعية. يعطيوك الحد الأول، u صفر يساوي اثنين، والقاعدة: كل حد يساوي ثلاثة ضرب الحد لي قبلو، ناقص اثنين. |
| 34.8 – 44.9 | Three hops, each through «×3 − 2», the carried number changing at the top: **u₁ = 3 × 2 − 2 = 4** (37.33), **u₂ = 3 × 4 − 2 = 10** (40.78), **u₃ = 3 × 10 − 2 = 28** (43.85) | u واحد: … أربعة. u اثنين: … عشرة. u ثلاثة: … ثمانية وعشرين. |
| 45.7 – 50.5 | Pill «🧀 وين الفخ؟». The trap falls back on box 3 (46.2). **u₃ = 3 × 2 − 2 = 4 ✗** (46.88); it snaps while the **2 under** box 2 turns red (48.35); the **10 inside** turns green and **u₃ = 3 × 10 − 2 = 28 ✓** (50.15) | وين الفخ؟ تعوّض برقم الصندوق، اثنين، بلاصة العدد لي داخلو، عشرة. |
| 51.4 – 55.9 | **u₁₀ = ?** (51.9). Eight hops from box 2 to box 10 (52.65–55.29), a counter «الخطوة 3 … 10», the boxes open one by one: 82, 244, 730, 2188, 6562, 19684, **59050**. The mouse is exhausted. Chip ✓ | بصح لو يطلبو u عشرة؟ لازم تفتح الصناديق واحد بواحد: عشر خطوات! |
| 57.2 – 67.2 | Chip حد عام. Card «الحد العام (بدلالة n)»: **uₙ = f(n)** (58.05), then **uₙ = 3ⁿ + 1** (62.32); silent: 3⁰ + 1 ✓, 3¹ + 1 ✓, 3² + 1 ✓, 3³ + 1 ✓ above the open boxes (63.45) and «نبرهنوها بالتراجع فالدرس 5». **u₁₀ = 3¹⁰ + 1** (64.75); the rocket flight (65.55–66.95), **= 59050**, «🚀 خطوة وحدة». Chip ✓ | الطريقة الثانية: الحد العام، بدلالة n. نفس المتتالية تتكتب: ثلاثة أس n، زائد واحد. تعوّض n بعشرة، وتوصل فخطوة وحدة. |
| 68.1 – 76.7 | Chip uₙ₊₁ ≠ uₙ + 1. **uₙ₊₁** «+1 لتحت: لي من بعد» (69.24): the mouse hops from box 2 to box 3, **u₂₊₁ = u₃ = 28** (71.9). **uₙ + 1** «+1 برّا: نفس الصندوق» (73.05): back on box 2, a «+1» falls on it (75.5), **u₂ + 1 = 10 + 1 = 11** (76.05–76.2). The box still shows 10: u₂ itself doesn't change. Chip ✓ | ردبالك من الكتابة: زائد واحد لتحت، مع n: الصندوق لي من بعد. زائد واحد برّا: نفس الصندوق، ونزيدو واحد للعدد لي داخلو. |
| 77.7 – 87.2 | Chip أول حد. The boxes flip into a new row, v₀, v₁, … (77.5). **vₙ = √(n − 4)** (80.24–81.15). Padlocks slam on boxes 0 to 3 behind the fleeing mouse (83.42–84.08); **√(3 − 4) ✗** and **n − 4 ≥ 0 ⇔ n ≥ 4** (84.24); box 4 opens: **v₄ = √0 = 0**, tag **n₀ = 4** (86.6), silent v₅ = 1. Chip ✓ | وآخر حاجة: منين تبدا المتتالية؟ v تاع n يساوي جذر n ناقص أربعة. قبل أربعة، الجذر ما يتحسبش، إذن أول حد هو v أربعة. |
| 87.7 – 101 | The summary «الخلاصة», the mouse standing on the card, one line per phrase: **① uₙ₊₁ = f(uₙ) ⇐ من الحد لي قبلو** (88.83) · **② uₙ = f(n) ⇐ نعوّض n مباشرة** (91.48) · **③ uₙ₊₁ الحد الموالي · uₙ + 1 نزيدو 1** (94.56) · **④ قبل ما تحسب: منين تبدا؟ n₀** (96.98). Held 2.1 s after the voice | الخلاصة: تراجعية، كل حد من لي قبلو. حد عام، تعوّض n مباشرة. زائد واحد لتحت، الحد لي من بعد. وقبل ما تحسب، شوف منين تبدا. |
| 101 – 105 | *(YouTube only: the app embed ends at 101 s)* End card «📚 تعريف المتتاليات / التمارين تاع هذا الدرس فالتطبيق» with the app footer from `templates/quiz-footer.html` | |

Captions: word by word, `[k]` yellow for the key words (المتتاليات, فخ, مرقّمة, داخلو, تراجعية, لي قبلو, الحد العام, خطوة وحدة, ردبالك, لتحت, برّا, منين تبدا), `[c]` cyan for the expressions.

Colour code:
- cyan = the index n (under the box) and the general term;
- yellow = the term uₙ (inside the box) and what is highlighted;
- green = the right result;
- red = the wrong substitution, the locked boxes.

## Voiceover (as recorded)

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
`cover.png`: the hook at 9.2 s (the mouse reaching for the cheese marked 4, the red bar about to snap), with the title «فخ المتتاليات» and «علاه u₃ ماشي 4؟». Made with `tools/cover.js lessons/mt_seq_l1/index.html 9.2 … --top 262` (the u₃ of line 2 is passed as HTML).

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
- **The trap:** putting the index n = 2 in place of u₂ gives 3 × 2 − 2 = 4, which is wrong; the right value is 3 × u₂ − 2 = 3 × 10 − 2 = 28 ✔. (4 is also the value of u₁, because the index 2 happens to equal u₀; the red mark goes on the index 2 only.)
- **The general term:** uₙ = 3ⁿ + 1. Base: 3⁰ + 1 = 2 = u₀ ✔. Step: 3(3ⁿ + 1) − 2 = 3ⁿ⁺¹ + 1 ✔. It matches the recurrence for n = 0 to 10 ✔. 3¹⁰ + 1 = 59049 + 1 = 59050 ✔. The video states it and says on screen that it is proved by induction; it does not claim that four matching values are a proof.
- **Number of steps:** from u₀, u₁₀ takes 10 applications of the recurrence ✔. The counter shows the step that reaches each box (3 for u₃ … 10 for u₁₀).
- **uₙ₊₁ against uₙ + 1 at n = 2:** u₃ = 28, u₂ + 1 = 11 ✔.
- **The first index:** √(n − 4) needs n − 4 ≥ 0, so n ≥ 4 (n a natural number); v₃ = √(−1) is not defined in ℝ; v₄ = 0, v₅ = 1 ✔. «قبل أربعة» = n ∈ {0, 1, 2, 3} ✔.
- **The exam claim:** «غالباً يبدا ب» (often), not «ديما»; no year is named.
- **No overlap with the lesson:** the worked example is −2uₙ + 5 from 1; the questions use 2uₙ − 4 from 3, 3n − 1, 1/(n − 3), uₙ² + 1 from 2 and (2n − 1)/(n + 1).
