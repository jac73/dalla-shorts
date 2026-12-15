# Reel 16: تمرين المتتاليات: 3 أسئلة، نفس الطريقة (≈ 85–90s)

**A remake of reel 02** (`reels/02-suites`), rebuilt with reel 10's format (تمرين الدوال, our most viewed reel) and the rules in [`docs/instagram-insights-2026-12.md`](../../docs/instagram-insights-2026-12.md).

**Status:** script ready. Waiting for the voiceover. The scene (`index.html`) gets built and timed to the recording with `tools/align.py`, as usual. The times below are estimates at about 2 words per second, our usual pace.

## Why remake reel 02

| Reel 02 (original) on Instagram | Value | Compared with |
|---|---|---|
| Reach | 175 | Median of the non-viral reels ≈ 1,400 |
| Saves / reach | **3.4%** | Winners: 3.9% (05) and 4.5% (10) |
| Shares / reach | **3.4%** | Winners: 5.3% (05) and 3.9% (10) |
| Average watch | 13.5 s of 103.5 s | All reels: 11–15 s |
| Skipped in the first 3 s | 60.5% | 05: 51% |

- The people who saw reel 02 reacted like they did on the winners, but almost nobody saw it. It went out on Dec 8, the third post that day, while the account was still new.
- Its hook was also slow and generic: «راك تعرف تحسب الحد العام…». The topic only became clear after 13 s, and the reel crammed three unrelated questions into 103 s.
- **The test:** the same content (geometric sum, uₙ ∈ ℕ, induction) with:
  - the exam-scenario hook: the BAC sheet and «الأسئلة هي هي» within 3 s;
  - one connected sequence;
  - the «رابط» CTA in the pinned comment.

## Idea brief

- **Topic:** the BAC sequences exercise. Most papers ask the same three things: an induction proof, an auxiliary geometric sequence (then uₙ in terms of n), and a sum.
- **Angle:** exam decoding. «The sequence changes, the questions are almost the same». Everything is shown on **one** sequence, u₀ = 0, uₙ₊₁ = 5uₙ + 1, so the three questions connect.
- **Hook / visual (0–3 s):**
  - Frame 0 is mid-action: the BAC sheet «التمرين الأول: المتتاليات العددية» slides up with its three questions, and a 😰 pops.
  - The three questions lift off the sheet as three standing dominoes.
  - On «يطيحو كيما الدومينو», a finger flicks the first one and all three fall.
- **Core takeaway:** the method for each question:
  - Induction: check, assume, prove.
  - Auxiliary sequence: write vₙ₊₁, substitute uₙ₊₁, factor out q.
  - Sum: count the terms. There are n + 1, not n.
- **BAC relevance:** these three questions come back in most sequences exercises. The «n + 1 terms» trap costs points every year.
- **Curiosity moment (≈ 55 s):** questions 1 and 2 together prove that 5ⁿ − 1 is always divisible by 4: 4 = 4×**1**, 24 = 4×**6**, 124 = 4×**31**. The quotients are exactly u₁, u₂ and u₃.

## Rules applied (from the Instagram data)

- **By 3 s:** the BAC and the topic are on screen and in the voice («تمرين المتتاليات في الباك؟ ثلاث أسئلة برك»).
- **By about 12 s:** the core promise is delivered. All three question types are named and shown as chips. That's when the average viewer leaves.
- **CTA:**
  - The pinned comment and the caption ask for «رابط».
  - A small on-screen pill shows at about 13–16 s.
  - The voice says it once at the end.
  - The end card has the app footer.
- **The quiz uses letters (أ / ب / ج) for the options.** On reel 12, viewers didn't understand the quiz question. A number option like «① 2» can be read as the value 2.
- **One sequence for the whole reel**, following the "one world that grows" template.

## The world that grows (visual plan)

1. **The sheet:**
   - The BAC sheet slides up with u₀ = 0 ; uₙ₊₁ = 5uₙ + 1 and three dense questions. 😰
   - The questions lift off as dominoes ①②③, a flick knocks them over, and they fall.
2. **The secret:**
   - The dominoes stand back up. The sequence line spins like a slot machine (uₙ₊₁ = 2uₙ − 3, uₙ₊₁ = ½uₙ + 1, uₙ₊₁ = 3uₙ + 2, …), tagged «📅 كل موضوع».
   - Each domino gets a 🔒 and the stamp «نفس الأسئلة 🔒».
   - The dominoes shrink into the checklist chips along the top: ① التراجع ② المتتالية المساعدة ③ المجموع.
3. **The example:** the slot lands on u₀ = 0 ; uₙ₊₁ = 5uₙ + 1. Tiles pop: u₀ = 0, u₁ = 1, u₂ = 6, u₃ = 31, u₄ = 156, with «×5 +1» arcs between them.
4. **① Induction:**
   - The tiles become dominoes P(0), P(1), …, P(n), P(n+1).
   - Step cards light up in turn: التحقق → الفرض → الإثبات.
   - P(0) falls, then P(n) knocks over P(n+1), then the whole row cascades: «uₙ ∈ ℕ ∀n ✓».
5. **② The auxiliary sequence:**
   - The dominoes become tiles again and each gets «+ ¼»: v₀ = ¼, v₁ = 5/4, v₂ = 25/4, v₃ = 125/4.
   - **The «×5 +1» arcs turn into clean «×5» arcs: the +1 disappears.** This is the visual payoff of the auxiliary sequence.
   - The derivation card builds; the substituted part is yellow and the common factor is in a cyan box.
6. **The curiosity moment:** chip ① flashes with uₙ = (5ⁿ − 1)/4, which gives «4 يقسم 5ⁿ − 1». The checks 4 = 4×1, 24 = 4×6, 124 = 4×31 pop, and the quotients light up the tiles u₁, u₂, u₃.
7. **③ The sum:**
   - The v tiles get index badges 0, 1, 2, …, n.
   - A counter counts them, with a red ⚠️ «ماشي n!» and then «عدد الحدود = n − 0 + 1 = n + 1».
   - The sum formula builds and the result is boxed.
8. **The callback:** all three chips show ✓. The three dominoes from the hook stand up, a flick, and they fall. «3 أسئلة، 3 طرق ✓».
9. **The challenge card**, then the app footer.

## Timed plan (estimated: the real times come from the recording)

| Time (≈) | On screen | Voice-over | On-screen text |
|---|---|---|---|
| 0.0 – 5.5 | Frame 0 mid-action: the BAC sheet slides up and shakes. 😰. The three question lines glow on «ثلاث أسئلة». On «الدومينو» they lift off as dominoes ①②③; a 👆 flicks ① and all three fall (thud ×3) | تمرين المتتاليات في الباك؟ ثلاث أسئلة برك… وكي تفهم الطريقة، يطيحو كيما الدومينو. | «التمرين الأول: المتتاليات العددية», «3 أسئلة» |
| 6.0 – 11.5 | The dominoes stand back up. The sequence line spins like a slot machine, «📅 كل موضوع». Each domino gets a 🔒, then the stamp. The dominoes shrink into the 3 chips at the top as each name is said | المتتالية تتبدّل، بصح الأسئلة تقريباً هي هي: التراجع، المتتالية المساعدة، والمجموع. | «نفس الأسئلة 🔒», chips ① التراجع ② المتتالية المساعدة ③ المجموع |
| 12.0 – 20.0 | The slot lands on the example (green glow, «👇 مثال»). Tiles u₀…u₄ pop with «×5 +1» arcs. **Mini-CTA pill, bottom corner, 13–16 s:** «📲 التطبيق؟ اكتب «رابط» 👇» | شوف على مثال: u₀ يساوي صفر، و uₙ₊₁ يساوي خمسة uₙ زائد واحد. | u₀ = 0 ; uₙ₊₁ = 5uₙ + 1; 0, 1, 6, 31, 156 |
| 20.5 – 33.5 | ① lights up. The tiles become dominoes P(0)…P(n+1). «التحقق» u₀ = 0 ∈ ℕ ✓ and P(0) falls. «الفرض» uₙ ∈ ℕ and P(n) glows. «الإثبات» uₙ₊₁ = 5uₙ + 1 ∈ ℕ and P(n) knocks over P(n+1). Cascade. ① ✓ | واحد: التراجع. uₙ عدد طبيعي؟ u₀ يساوي صفر، طبيعي. وإذا كان uₙ طبيعي، خمسة ضرب طبيعي زائد واحد، يبقى طبيعي. إذن صحيحة من أجل كل n. | «التحقق ✓ · الفرض · الإثبات», «uₙ ∈ ℕ ∀n ✓» |
| 34.0 – 40.0 | ② lights up. The dominoes become tiles again and each gets «+ ¼». Card vₙ = uₙ + ¼, «هندسية؟» | زوج: المتتالية المساعدة. يعطوك vₙ يساوي uₙ زائد ربع، بيّن أنها هندسية. | vₙ = uₙ + ¼ |
| 40.5 – 50.5 | The derivation card builds: vₙ₊₁ = uₙ₊₁ + ¼ → = 5uₙ + 1 + ¼ (the substitution in yellow) → = 5(uₙ + ¼) (the factor in a cyan box) → = 5vₙ. The arcs turn from «×5 +1» into «×5». Pill «هندسية: q = 5 ، v₀ = ¼» | تكتب vₙ₊₁، تعوّض uₙ₊₁، وتخرّج خمسة عامل مشترك: تلقى خمسة vₙ. هندسية أساسها خمسة. | «1. اكتب vₙ₊₁ · 2. عوّض · 3. عامل مشترك», q = 5 |
| 51.0 – 61.0 | vₙ = ¼ × 5ⁿ, then uₙ = vₙ − ¼ = (5ⁿ − 1)/4 (boxed). Chip ① flashes and «4 يقسم 5ⁿ − 1» pops, then 4 = 4×1, 24 = 4×6, 124 = 4×31, with the quotients lighting up u₁, u₂, u₃. ② ✓ | ومنها uₙ يساوي خمسة أس n ناقص واحد، على أربعة. يعني خمسة أس n ناقص واحد، ديما يقبل القسمة على أربعة! | uₙ = (5ⁿ − 1)/4, «😮 4 يقسم 5ⁿ − 1» |
| 61.5 – 69.0 | ③ lights up. The v tiles get index badges 0…n; a counter ticks; a red ⚠️ «ماشي n!», then «n − 0 + 1 = n + 1» | ثلاثة: المجموع، من v₀ حتى vₙ. الفخ هنا: عدد الحدود n زائد واحد، ماشي n. | S = v₀ + v₁ + ⋯ + vₙ, «⚠️ عدد الحدود = n + 1» |
| 69.5 – 74.0 | S = v₀ × (1 − 5ⁿ⁺¹)/(1 − 5) → = ¼ × (5ⁿ⁺¹ − 1)/4 → boxed (5ⁿ⁺¹ − 1)/16. A small check: n = 1 gives ¼ + 5/4 = 3/2 ✓. ③ ✓ | والنتيجة: خمسة أس n زائد واحد، ناقص واحد، على سطاش. | S = (5ⁿ⁺¹ − 1)/16 |
| 74.5 – 78.0 | All 3 chips show ✓. The hook's dominoes ①②③ stand, a flick, a cascade (callback) | شفت؟ ثلاث أسئلة، ثلاث طرق، وطاحو كيما الدومينو. | «3 أسئلة · 3 طرق ✓» |
| 78.5 – 85.0 | The world shrinks to the top. Challenge card: «جرّب 🔥» u₀ = 0 ; uₙ₊₁ = 3uₙ + 2 ; vₙ = uₙ + 1, «أساس (vₙ)؟» أ) q = 2 · ب) q = 3 · ج) ماشي هندسية, «جاوب فالكومنتار 👇». On «رابط»: a comment box types «رابط» and a reply from the logo says «📲 بعثتلك التطبيق» | درك جرّب هذي: واش هو أساس vₙ؟ جاوب فالكومنتار، واكتب «رابط» ونبعثلك التطبيق. | The challenge card |
| 85.0 – 88.0 | *(end of voice)* The app footer from `templates/quiz-footer.html`: the logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك», and the Google Play badge | | |

No header strip: only the progress bar, with the captions near the top. Captions are word by word, `[k]` yellow for the question names and the trap, `[c]` cyan for the formulas' key words.

## Voiceover to record

**What I need from you: a recording of the text below.**
- Format: WAV, FLAC or MP3; anything you upload works, and I convert it.
- Upload it here and I'll build the scene, time it, render it and send you the MP4.

### Copy-ready (math read out in words)

تمرين المتتاليات في الباك؟ ثلاث أسئلة برك… وكي تفهم الطريقة، يطيحو كيما الدومينو.
المتتالية تتبدّل، بصح الأسئلة تقريباً هي هي: التراجع، المتتالية المساعدة، والمجموع.
شوف على مثال: u صفر يساوي صفر، و u تاع n زائد واحد يساوي خمسة u n زائد واحد.
واحد: التراجع. u n عدد طبيعي؟ u صفر يساوي صفر، طبيعي. وإذا كان u n طبيعي، خمسة ضرب طبيعي زائد واحد، يبقى طبيعي. إذن صحيحة من أجل كل n.
زوج: المتتالية المساعدة. يعطوك v n يساوي u n زائد ربع، بيّن أنها هندسية.
تكتب v تاع n زائد واحد، تعوّض u تاع n زائد واحد، وتخرّج خمسة عامل مشترك: تلقى خمسة v n. هندسية أساسها خمسة.
ومنها u n يساوي خمسة أس n ناقص واحد، على أربعة. يعني خمسة أس n ناقص واحد، ديما يقبل القسمة على أربعة!
ثلاثة: المجموع، من v صفر حتى v n. الفخ هنا: عدد الحدود n زائد واحد، ماشي n.
والنتيجة: خمسة أس n زائد واحد، ناقص واحد، على سطاش.
شفت؟ ثلاث أسئلة، ثلاث طرق، وطاحو كيما الدومينو.
درك جرّب هذي: واش هو أساس v n؟ جاوب فالكومنتار، واكتب «رابط» ونبعثلك التطبيق.

### Recording notes

- **The first line is the most important take.** Say it with energy and no slow start. Record it 2–3 times and keep the best.
- **Leave a short pause (about half a second) between sentences.** `tools/align.py` splits the voice on pauses.
- **Read the formulas slowly and clearly**, with a small pause where the brackets are:
  - «خمسة u n … زائد واحد» is 5uₙ + 1, and «u تاع n زائد واحد» is uₙ₊₁.
  - In «خمسة أس n زائد واحد، ناقص واحد، على سطاش», the comma pauses carry the brackets.
- **Target: 80–88 s.** If it runs past 90 s, drop the second sentence of line 7 («يعني خمسة أس n ناقص واحد…»). The visual can say it alone.

## Post package

### When to post
- **Time:** between 17:00 and 20:00 Algeria time (16:00–19:00 UTC). The two winners went out at 16:41 and 19:38. This is a slot to test, not a proven best time.
- **Spacing:** no other reel that day, and at least 6 h after the previous one. Don't post it the same day as reel 15, which went out Dec 15 at 10:29.
- **Leave the original reel 02 up.** This is a new post.

### Caption
تمرين المتتاليات في الباك 📚 المتتالية تتبدّل، بصح الأسئلة تقريباً هي هي: البرهان بالتراجع، المتتالية المساعدة (الهندسية) والمجموع ✅ شوفهم على متتالية وحدة، والفخ تاع عدد الحدود ⚠️ اكتب «رابط» ونبعثلك تطبيق دالة مجاناً 📲

#المتتاليات #الباك #bac2027 #رياضيات #دالة

Spell-check the search words before posting: «المتتاليات», «البرهان بالتراجع», «المتتالية الهندسية».

### Cover
Use the frame at about 1 s (the BAC sheet with «المتتاليات العددية» and 😰). I'll export it as `cover.png` with the render, with a big title «تمرين المتتاليات: 3 أسئلة».

### Pinned comment (post it and pin it right after publishing)
اكتب «رابط» 👇 ونبعثلك تطبيق دالة مجاناً 📲 فيه تمارين بعد كل درس ومواضيع الباك اللي فاتت 🎯 وجاوب على السؤال اللي فالأخير: أ، ب ولا ج؟ 🔥

### Automatic DM (set up once, for every reel)
Set up a comment → DM automation, for example with ManyChat, a Meta partner. The keywords are «رابط», «link», «lien» and «دالة», and the DM is the Google Play link.
- On reel 10 you answered about 90 comments by hand.
- Posting the same link in dozens of comments can get flagged as spam.
- A DM reaches the person directly.

### Reply templates (reply to every comment in the first 1–2 hours)
- **Link request, until the DM automation is on:** «بعثتلك الرابط فالخاص 📩 وتلقاه تاني فالبايو والستوري 📲». Don't paste the link itself in every reply.
- **A quiz answer, before the reveal:** «👀 شكون غيرك جاوب هكذا؟ الجواب الصحيح نحطوه غدوة 🔥». Like every answer, and vary the wording a little.
- **Confusion («مافهمتش»):** «قولي وين حبست بالضبط: التراجع، vₙ ولا المجموع؟ 👇 نديرولو ريل وحدو». This turns confusion into topic research.
- **A topic request:** «سجّلناها ✍️ إن شاء الله تكون فالريلز الجايين 🔥».

### The answer (after 24 h: post it as a comment and pin it next to the CTA)
الجواب الصحيح ب) q = 3 ✅ vₙ₊₁ = uₙ₊₁ + 1 = 3uₙ + 2 + 1 = 3uₙ + 3 = 3(uₙ + 1) = 3vₙ. لي جاوب أ) خلط مع «+2» 😉 نفس الطريقة تاع الريل: تكتب vₙ₊₁، تعوّض، وتخرّج العامل المشترك.

After posting it, reply under the wrong answers: «قريب! 😉 شوف التصحيح فالتعليق المثبّت».

### Story (within 30 minutes of posting)
- Share the reel to your story with a **link sticker** to Google Play and a **quiz sticker** asking the same question (أ / ب / ج).
- Add the story to the «التطبيق» highlight.

## 48-hour scorecard

Send me «check reel 16» about 48 h after posting and I'll pull these numbers with Windsor.ai.

| Metric | Reel 02 (original) | Winners (05 / 10) | Target for reel 16 |
|---|---|---|---|
| Reach | 175 | 30,547 / 79,899 | above the non-viral median of about 1,400 (a hit: 10k+) |
| Saves / reach | 3.4% | 3.9% / 4.5% | ≥ 3.5% |
| Shares / reach | 3.4% | 5.3% / 3.9% | ≥ 3.5% |
| Average watch | 13.5 s | 15.1 s / 11.0 s | ≥ 14 s |
| Skipped in the first 3 s | 60.5% | 51% / 64% | ≤ 55% |
| «رابط» comments | none (no CTA) | 44 on reel 10 | ≥ 20 |

Meta reports reach as an estimate, and one post is one data point. Log the result in `docs/instagram-insights-2026-12.md` whether it wins or not.

## Math check

- **The sequence:** u₀ = 0, uₙ₊₁ = 5uₙ + 1 gives 0, 1, 6, 31, 156 (5·31 + 1 = 156). ✔
- **Induction:** P(n) is «uₙ ∈ ℕ».
  - P(0): u₀ = 0 ∈ ℕ. ✔
  - If uₙ ∈ ℕ, then 5uₙ ∈ ℕ and 5uₙ + 1 ∈ ℕ, so P(n) ⇒ P(n+1). ✔
- **The auxiliary sequence:**
  - vₙ₊₁ = uₙ₊₁ + ¼ = 5uₙ + 1 + ¼ = 5uₙ + 5/4 = 5(uₙ + ¼) = 5vₙ, so (vₙ) is geometric with q = 5 and v₀ = ¼. ✔
  - v₁ = 5/4, v₂ = 25/4, v₃ = 125/4 match u + ¼. ✔
- **uₙ in terms of n:** vₙ = ¼·5ⁿ, so uₙ = vₙ − ¼ = (5ⁿ − 1)/4. For n = 3: 124/4 = 31. ✔
- **Divisibility:** 5ⁿ − 1 = 4uₙ with uₙ ∈ ℕ, so 4 divides 5ⁿ − 1 for every n ∈ ℕ (for n = 0, 0 = 4·0). 4 = 4·1, 24 = 4·6, 124 = 4·31, and the quotients are u₁, u₂, u₃. ✔
- **The sum:**
  - v₀ + ⋯ + vₙ has n − 0 + 1 = n + 1 terms.
  - S = v₀(1 − 5ⁿ⁺¹)/(1 − 5) = ¼ · (5ⁿ⁺¹ − 1)/4 = (5ⁿ⁺¹ − 1)/16.
  - Checks: n = 1 gives ¼ + 5/4 = 3/2 = 24/16 ✔; n = 2 gives 31/4 = 124/16 ✔.
- **The challenge:**
  - u₀ = 0 and uₙ₊₁ = 3uₙ + 2, with vₙ = uₙ + 1.
  - vₙ₊₁ = 3uₙ + 3 = 3(uₙ + 1) = 3vₙ, so q = 3 and v₀ = 1 ≠ 0: answer ب. ✔
  - The distractor أ) q = 2 comes from the «+2».
- **The claim «الأسئلة تقريباً هي هي»** is hedged with «تقريباً» on purpose. Induction, an auxiliary geometric sequence and a sum are very common in BAC sequences exercises, but not guaranteed every year.

## Before rendering

- Run the footer and header grep from `CLAUDE.md` on `reels/16-suites-scenario/`. It must find nothing.
- Use the app footer from `templates/quiz-footer.html`.
- Render with `--preview` first.
