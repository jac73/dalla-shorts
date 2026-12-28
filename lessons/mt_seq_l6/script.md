# Lesson video mt_seq_l6: المتتالية المساعدة (153 s)

**Status:** rendered with the owner's voiceover (Dec 28): `renders/lessons/mt_seq_l6_153s.mp4`, `cover.png`.

**The voice:** the owner's 148.7 s recording, the script below with a new opening («كي يعطيك متتالية فالباك»). 1.3 s of silence was added at 135.08 s, between the summary and the outro, so the app's copy can stop cleanly. Nothing was cut. The recording touches 0 dB, so after `render.js` the render's audio went through a limiter (picture copied), as for `mt_seq_l5`.

**The app tour:** the same outro as `mt_seq_l5` (the owner's request). Only the chapters and the lesson screen are new, drawn by the app's own code (1.7.0, `tools/app-shots`) for this lesson; the question, the exam tab and the leaderboard are those of `mt_seq_l5` (`assets/app-screens/v1.7.0/`). `clip.jpg`, what plays in the lesson screen, is 40 frames of this video from 10.6 s, then the cover.

**Where it plays:** the sixth lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`), before the worked example. The app's copy stops at `APP_END` = 135.9 s, right after the summary; YouTube also gets the app tour and the «رابط» CTA.

**What it covers (from the lesson in Supabase, read Dec 28):**
- **Hook text:** when (uₙ) is neither arithmetic nor geometric, the question gives a helper sequence: vₙ = uₙ − α if uₙ₊₁ = auₙ + b, or a fraction such as (uₙ − α)/(uₙ − β). Write vₙ₊₁ with vₙ, then deduce uₙ and its limit.
- **Formula card:** `fc_mt_seq_aux` (α = aα + b, vₙ = v₀aⁿ).
- **Worked example (BAC رياضيات 2023):** uₙ₊₁ = (uₙ + 4)/(uₙ + 1), vₙ = (uₙ − 2)/(uₙ + 2).
- **The 5 questions:** find α; uₙ in terms of n; vₙ = nuₙ + 2; the limit of uₙ from a fraction vₙ; the sum u₀ + ⋯ + u₉.

**The examples are new on purpose:** u₀ = 10, uₙ₊₁ = ½uₙ + 1 with vₙ = uₙ − 2, then u₀ = 4, uₙ₊₁ = (2uₙ + 2)/(uₙ + 3) with vₙ = (uₙ − 1)/(uₙ + 2). Neither is in a sequence lesson or question of the app, nor in an earlier script.

## Idea brief

- **Topic:** the helper sequence vₙ, from «بيّن أن (vₙ) هندسية» to the limit of uₙ.
- **Angle:** the geometric sequence is already there, hidden. Subtracting α only uncovers it.
- **Hook, a new one (second version, Dec 28):** a number puzzle the viewer can solve. 10 ; 6 ; 4 ; 3 has no pattern; take 2 off each and it is 8 ; 4 ; 2 ; 1, half every time. «مخبية» is taken literally: the 2 is hidden under water, in a glass tank that is filling up in frame 0. The first version («غرقت؟») gave the picture before the puzzle.
- **One world that grows:** the tank, to scale.
  - The water level is α = 2. Above the water is vₙ; the whole column is uₙ.
  - «ارجع لـ uₙ» = add back the part under the water (+2).
  - The limit: the tops come down to the water, and never go under it.
  - A small paper boat floats on the water, so the level is always easy to see.
- **Callback:** the last line, «الهندسية كانت تما من الأول… غير مخبية!», fills the tank of the hook again.

## Voiceover (as recorded)

كي يعطيك متتالية فالباك: عشرة، ستة، أربعة، ثلاثة. لا حسابية، لا هندسية!

بصح نقّص اثنين من كل وحدة: ثمانية، أربعة، اثنين، واحد. شفت؟ كل مرة النص! الهندسية كانت مخبية.

هذي هي المتتالية المساعدة. فالباك، غالباً يعطوهالك واجدة، وأنت عليك ثلاث خطوات برك.

شوف الأعمدة: العمود كامل هو u n. غطينا اثنين بالماء، ولي بقى الفوق هو v n.

والسؤال: u تاع n زائد واحد، يساوي نص u n، زائد واحد. بيّن بلي v n هندسية.

الخطوة الأولى: ابدا ديما من v تاع n زائد واحد. هي u تاع n زائد واحد، ناقص اثنين.

عوّض، تلقى: نص u n، ناقص واحد. ودرك أهم حركة، خرّج النص عامل مشترك. واش يبقى فالقوس؟ u n ناقص اثنين… هذي هي v n! هندسية، وأساسها نص.

الخطوة الثانية: الحد الأول ثمانية، إذن v n يساوي ثمانية، ضرب، نص أس n. وتحوس على u n؟ رجّع الاثنين لي نقصتهم. ما تنساهمش!

الخطوة الثالثة، النهاية: نص أس n يروح للصفر. واش يبقى؟ اثنين. الأعمدة تهبط، تهبط، حتى لمستوى الماء.

وعلاه اثنين بالذات؟ دخّلو فالعلاقة: نص الاثنين، زائد واحد… يخرج اثنين. هو العدد لي ما يتحركش!

وإذا جاتك العلاقة كسر؟ ما تخلعكش: v n تاني كسر. احسب البسط وحدو، والمقام وحدو، واقسم. هنا تلقى: ربع v n. هندسية!

v n تروح للصفر، و u n تروح لواحد.

الخلاصة: المتتالية ما تشبه لوالو؟ ابدا من v تاع n زائد واحد، خرّج الأساس، رجّع واش نقصت، واحسب النهاية. الهندسية كانت تما من الأول… غير مخبية!

*(2 s pause, then YouTube only)*

وهاذ الدرس، وجميع دروس الرياضيات، تلقاهم منظمين فتطبيق دالة: تمارين بعد كل درس، باكلوريات سابقة، وتحديات مع الآخرين.

اكتب «رابط» فالتعليقات، ونبعثهولك.

## Timed plan (real times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 7.8 | Frame 0: water is already pouring into a glass tank, around five columns. Sign «الباك · المتتاليات / المتتالية المساعدة». **10, 6, 4, 3** light up as they are read. Then −4 ; −2 ; −1 «حسابية ✗» and ×0,6 ; ×0,67 ; ×0,75 «هندسية ✗» | كي يعطيك … لا هندسية! |
| 8.1 – 18.3 | The water reaches **2**, the labels become **10 − 2, 6 − 2…**, then **8, 4, 2, 1, 0,5**, and the dry parts turn gold. **×½** from each column to the next, «هندسية ✓» | بصح نقّص … كانت مخبية |
| 18.7 – 26.1 | **vₙ : المتتالية المساعدة**, «غالباً معطية فالسؤال ✓», then the three chips: **vₙ هندسية**, **uₙ بدلالة n**, **النهاية** | هذي هي … خطوات برك |
| 26.9 – 34.8 | One column alone, with a bracket on the whole (**uₙ**), on the wet part (**2**) and on the dry part (**vₙ**). Card **vₙ = uₙ − 2** | شوف الأعمدة … هو v n |
| 35.5 – 44.3 | **u₀ = 10, uₙ₊₁ = ½uₙ + 1**, with «×½ +1» from column to column; «بيّن أن (vₙ) هندسية» | والسؤال … هندسية |
| 45.2 – 53.2 | Chip ①. Columns uₙ and uₙ₊₁ side by side. **vₙ₊₁ = uₙ₊₁ − 2** | الخطوة الأولى … ناقص اثنين |
| 54.1 – 70.6 | **= ½uₙ + 1 − 2**, **= ½uₙ − 1**, **= ½(  )**, the bracket fills with **uₙ − 2**, and it is **vₙ**. Half of the dry part slides onto the next column. **vₙ₊₁ = ½vₙ** | عوّض … وأساسها نص |
| 71.3 – 84.4 | Chip ②. **v₀ = u₀ − 2 = 8**, **vₙ = 8 × (½)ⁿ**. Then a **+2** on every wet part: **uₙ = 8 × (½)ⁿ + 2**. The red pill «uₙ = 8 × (½)ⁿ ✗» on «ما تنساهمش!» | الخطوة الثانية … ما تنساهمش! |
| 85.4 – 95.7 | Chip ③. **−1 < ½ < 1 ⇒ (½)ⁿ → 0**, **lim uₙ = 2**. The camera moves on to u₁₀: 2,13 ; 2,06 ; 2,03 ; 2,02, down to the water | الخطوة الثالثة … لمستوى الماء |
| 96.5 – 104.6 | A machine «×½ ، +1»: 10 goes in, 6 comes out; 2 goes in, 1 in the middle, 2 comes out and loops back, «ما يتحركش!». **α = ½α + 1 ⇒ α = 2** | وعلاه اثنين … ما يتحركش! |
| 105.5 – 117.7 | **u₀ = 4, uₙ₊₁ = (2uₙ + 2)/(uₙ + 3)** and **vₙ = (uₙ − 1)/(uₙ + 2)**. البسط **uₙ₊₁ − 1**, المقام **uₙ₊₁ + 2**, the two (uₙ + 3) are struck out on «واقسم», **vₙ₊₁ = ¼vₙ**. The terms on top: 4 ; 1,43 ; 1,1 ; 1,02 ; 1,006 | وإذا جاتك … هندسية! |
| 118.3 – 121.2 | **vₙ → 0**, **uₙ = (1 + 2vₙ)/(1 − vₙ)**, **lim uₙ = 1** | v n تروح … لواحد |
| 121.4 – 135.9 | The four-line summary while the tank fills again; the columns turn gold one by one: 8, 4, 2, 1, 0,5. **The app's copy stops at 135.9** | الخلاصة … غير مخبية! |
| 136.1 – 139.1 | The phone: the chapters, this lesson ringed | وهاذ الدرس … الرياضيات |
| 139.1 – 141.8 | The app's lesson screen: the cover, one tap, and this very lesson plays | تلقاهم … دالة |
| 141.8 – 146.7 | A question and its correction, the exam tab down to the past papers, the leaderboard | تمارين … مع الآخرين |
| 146.8 – 153.4 | «رابط» typed as a comment, the reply, the app footer | اكتب «رابط» … ونبعثهولك |

## Post package (YouTube Short)

- **Before posting:** check that this lesson's video opens in the app (the outro shows it).
- **When:** 17:00–20:00 Algeria time, after `mt_seq_l5`, at least 6 h after the previous upload. **Public.**
- **Title:** المتتالية المساعدة: لا حسابية لا هندسية؟ 🌊 باك رياضيات
- **Description:** المتتالية المساعدة خطوة بخطوة: كيفاش تبرهن بلي vₙ هندسية، تكتب uₙ بدلالة n، وتحسب النهاية ✅ اكتب «رابط» في التعليقات ونبعثلك تطبيق دالة 📲 [Google Play link]
  #المتتالية_المساعدة #المتتاليات #الباك #bac2027 #Shorts
- **Cover:** `cover.png`, made with `CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_seq_l6/index.html 17.9 lessons/mt_seq_l6/cover.png "10 ، 6 ، 4 ، 3 … ؟" "الهندسية مخبية!" --top 1500`
- **Pinned comment:** 📲 حاب التطبيق؟ اكتب «رابط» ونبعثهولك. وقولولنا: إذا uₙ₊₁ = ¼uₙ + 6، واش هو العدد α لي يخلي vₙ = uₙ − α هندسية؟ 👇
- **24 h answer:** 8 ✅ العدد لي ما يتبدلش: α = ¼α + 6، يعني ¾α = 6، إذن α = 8 😉
- **Replies:**
  - «لازم نلقى α وحدي؟»: «فأغلب المواضيع يعطوك vₙ. وإذا قالولك عيّن α، حل α = aα + b 👌».
  - «كيفاش نحسب المجموع؟»: «uₙ = vₙ + 2: احسب مجموع الهندسية vₙ، وزيد 2 ضرب عدد الحدود 😉».
  - «علاه ماشي 10 × (½)ⁿ؟»: «خاطر vₙ هي الهندسية، ماشي uₙ. جرب n = 1: تلقى 5، بصح u₁ = 6 ❌».
- **Story:** within 30 minutes, the Short with the app link and the quiz «uₙ = 8 × (½)ⁿ + 2. واش هي النهاية؟ أ) 0 ب) 2 ج) 10» (ب).
- **48 h scorecard:** views, average % viewed (target ≥ 50%), viewed vs swiped (target ≥ 60%), «رابط» comments, Play-link clicks.

## Math check

- **Terms (computed):** uₙ = 10 ; 6 ; 4 ; 3 ; 2,5, so vₙ = 8 ; 4 ; 2 ; 1 ; 0,5 ✔.
- **Neither:** the differences are −4 ; −2 ; −1 and the ratios 0,6 ; 0,67 ; 0,75 ✔.
- **Step 1:** ½uₙ + 1 − 2 = ½uₙ − 1 = ½(uₙ − 2) ✔.
- **Step 2:** 8 × (½)ⁿ + 2 gives 10, 6, 4, 3 for n = 0 to 3 ✔.
- **α:** α = ½α + 1 ⇒ α = 2 ✔. This needs a ≠ 1; for a = 1 the sequence is arithmetic.
- **The fraction:** (2u + 2 − u − 3) = u − 1 and (2u + 2 + 2u + 6) = 4(u + 2), so vₙ₊₁ = ¼vₙ ✔. v₀ = 3/6 = ½. The terms are positive, so no denominator is zero ✔.
- **Its limit:** v(u + 2) = u − 1 ⇒ u = (1 + 2v)/(1 − v), and v ≠ 1 because u − 1 ≠ u + 2. v → 0 ⇒ u → 1 ✔ (checked for n = 0 to 7).
- **Why uₙ → 1, in a reply if asked:** uₙ − 1 = vₙ(uₙ + 2), and the terms are bounded (1 ≤ uₙ ≤ 4), so uₙ − 1 → 0 ✔. The formula on screen is the proof the exam wants.
- **Pinned question:** α = ¼α + 6 ⇒ α = 8 ✔.

## After the render

- **Sharing:** `es_seq_l6` has the same method with uₙ − α, so share it there. Compare `mg_seq_l6` first: that lesson has no fraction case.
