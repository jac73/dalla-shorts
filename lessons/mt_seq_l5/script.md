# Lesson video mt_seq_l5: البرهان بالتراجع والتقارب الرتيب (117 s)

**Status:** rendered with the owner's voiceover (Dec 27): `renders/lessons/mt_seq_l5_117s.mp4`, `cover.png`.

**The voice:** the owner's 112.5 s recording, word for word the script below. 1.3 s of silence was added at 97.1 s, between the summary and the outro, so the app's copy can stop cleanly. Nothing was cut. The recording touches 0 dB, so after `render.js` the render's audio went through a limiter (`alimiter=limit=0.72`, picture copied): peaks at −2.5 dB, −15 LUFS.

**The app tour:** the screens of version 1.7.0 (`assets/app-screens/v1.7.0/`, the owner's request), drawn by the app's own code with `tools/app-shots`: this lesson open in the chapters, its video, its first question, the new exam tab with the expected mark, the leaderboard.

**Where it plays:** the fifth lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`), before the worked example. The app's copy stops at `APP_END` = 98.1 s, right after the summary; YouTube also gets the app tour and the «رابط» CTA.

**What it covers (from the lesson in Supabase, read Dec 27):**
- **Hook text:** for uₙ₊₁ = f(uₙ): induction for a property such as the bounds, then the variations, then the monotone convergence theorem, which proves convergence without knowing the limit.
- **Formula card:** `fc_mt_seq_convergence`.
- **Worked example:** u₀ = 0, uₙ₊₁ = √(2uₙ + 3), 0 ≤ uₙ ≤ 3, increasing, convergent.
- **The 5 questions:** the two steps of an induction; induction with the variations of f; the bound 4 passed from uₙ to uₙ₊₁ for (uₙ + 4)/2; the same sequence converges; the key step for uₙ² − 2uₙ + 3 ≥ 2.

**The example is new on purpose:** u₀ = 0, uₙ₊₁ = √(uₙ + 2). It is in no lesson or question of the app, nor in an earlier script. Same method as the worked example, lighter numbers.

## Idea brief

- **Topic:** the BAC trio for a recursive sequence: bounded (by induction), monotone, convergent.
- **Angle:** «من أجل كل n» is infinitely many checks. Two steps replace them all, and each answer is the tool for the next question.
- **Hook, a new one:** «عمرك ما تكمل» taken literally: a train with no last wagon. The wagons are marked u₀, u₁, u₂…; a rubber stamp puts ✓ on them one by one, faster and faster, and the camera pulls back: the train goes on to the horizon. (The dominoes of reel 16 are not reused.)
- **One world that grows:** the train.
  - Base case = the first wagon moves. Induction step = every wagon pulls the one behind it.
  - No base case: every wagon is coupled, and nothing moves.
  - The load on wagon n is as high as uₙ, to scale: 0 ; 1,41 ; 1,85 ; 1,96 ; 1,99. The bound 2 is the ceiling of a tunnel.
- **Callback:** the last line, «والقطار كامل يمشي!», moves the endless train of the hook.

## Voiceover (as recorded)

البرهان بالتراجع فالباك: برهن، من أجل كل n.

تتحقق منهم وحدة بوحدة؟ عمرك ما تكمل! قطار ما عندوش آخر.

بصح زوج خطوات برك، يكفيو للقطار كامل. ارواح نشوفوهم، ومعاهم الرتابة والتقارب، فأقل من دقيقتين.

كل عربة، حد من المتتالية. باش يمشي القطار، لازم زوج حوايج.

الأولى تمشي: هذي التهيئة. وكل عربة تجر لي موراها: هذا الانتقال، من k لـ k زائد واحد.

نسيت التهيئة؟ العربات مربوطين، بصح ما تتحرك حتى وحدة!

مثال: u صفر يساوي صفر، و u تاع n زائد واحد، يساوي جذر، u n زائد اثنين. برهن بلي u n محصورة بين صفر واثنين.

التهيئة: u صفر يساوي صفر. محققة.

الانتقال: نفرضو u k بين صفر واثنين. نزيدو اثنين: بين اثنين وأربعة. ندخلو الجذر، دالة متزايدة، الترتيب ما يتبدلش: بين جذر اثنين، واثنين. إذن u k زائد واحد، تاني بين صفر واثنين. كملنا!

الرتابة: كاين جذر؟ قارن المربعات. الفرق يساوي: اثنين ناقص u n، ضرب، u n زائد واحد. والحصر يعطيك الإشارة: موجب. إذن متزايدة.

التقارب: متزايدة، ومحدودة من الأعلى باثنين، إذن متقاربة. عندها نهاية، وما حسبناهاش!

الخلاصة: التهيئة، الأولى تمشي. الانتقال، كل وحدة تجر لي موراها. الحصر يعاونك فالرتابة، والزوج يعطيوك التقارب. من أجل كل n؟ زوج خطوات، والقطار كامل يمشي!

*(2 s pause, then YouTube only)*

وهاذ الدرس، وجميع دروس الرياضيات، تلقاهم منظمين فتطبيق دالة: تمارين بعد كل درس، باكلوريات سابقة، وتحديات مع الآخرين.

اكتب «رابط» فالتعليقات، ونبعثهولك.

## Timed plan (real times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 3.8 | Frame 0: the train is rolling, **u₀** already ✓, a rubber stamp in mid-air. Station sign «الباك · المتتاليات / البرهان بالتراجع / برهن: من أجل **كل n**» | البرهان بالتراجع … كل n |
| 4.4 – 8.8 | ✓ faster and faster, counter **26 / ∞**. The camera pulls back: the train winds to the horizon, **∞** | تتحقق منهم … ما عندوش آخر |
| 9.3 – 16.6 | **خطوة 1**, **خطوة 2**, and the whole train turns green. Then the promise: **m ≤ uₙ ≤ M**, **uₙ₊₁ ≥ uₙ ?**, **uₙ → ℓ ?**. Pill «⏱ أقل من دقيقتين» | بصح زوج خطوات … دقيقتين |
| 17.6 – 24.6 | Chip ①. The wagons take the names **u₀, u₁, u₂**; two empty tiles; the engine jerks u₀ forward: **① التهيئة P(0)** | كل عربة … هذي التهيئة |
| 25.1 – 29.6 | Each coupling tightens and pulls the next wagon: **② الانتقال P(k) ⇒ P(k+1)**; two wagons become **k** and **k+1** | وكل عربة … زائد واحد |
| 30.0 – 33.4 | The engine is gone (red outline, ✗). The couplings are green, **0 km/h**. Card «3 يقسم 2ⁿ: غالطة · الانتقال ✓ · التهيئة ✗ (2⁰ = 1)» | نسيت التهيئة؟ … حتى وحدة! |
| 33.9 – 42.9 | **u₀ = 0, uₙ₊₁ = √(uₙ + 2)**. The loads rise to scale: 0 ; 1,41 ; 1,85 ; 1,96 ; 1,99. A tunnel slides over them, its ceiling at **2** | مثال … صفر واثنين |
| 43.7 – 47.0 | **0 ≤ u₀ = 0 ≤ 2 ✓** | التهيئة … محققة |
| 47.6 – 62.1 | The interval moves: [0 ; 2] **+2** → [2 ; 4], over the ceiling, then **√** → [√2 ; 2], back under it. Three values keep their order. The four lines build up, down to **0 ≤ √2 ≤ u_{k+1} ≤ 2** | الانتقال … صفر واثنين |
| 62.6 – 63.8 | The whole train turns green: «0 ≤ uₙ ≤ 2 من أجل كل n ✓» | كملنا! |
| 64.0 – 75.5 | Chip ②. **uₙ₊₁² = uₙ + 2**, then **uₙ₊₁² − uₙ² = (2 − uₙ)(uₙ + 1)**; the room under the ceiling is yellow. Each factor gets its **≥ 0** on «والحصر يعطيك الإشارة». «والحدود موجبة، إذن uₙ₊₁ ≥ uₙ ↗» | الرتابة … متزايدة |
| 76.1 – 83.1 | Chip ③. The camera follows the train to u₁₃: the loads flatten under 2. «متزايدة ↗ + محدودة من الأعلى: إذن متقاربة ✓», **ℓ = ?**, pill «هذا وحدو ما يبرهنش بلي النهاية 2» | التقارب … ما حسبناهاش! |
| 83.7 – 98.1 | The summary in five lines; the train jerks off, wagon after wagon, whistles and leaves. **The app's copy stops at 98.1** | الخلاصة … يمشي! |
| 98.3 – 101.6 | The phone: the chapters, this lesson ringed | وهاذ الدرس، وجميع دروس الرياضيات |
| 101.7 – 104.4 | The app's lesson screen: the cover, one tap, and this very lesson plays | تلقاهم منظمين فتطبيق دالة |
| 104.5 – 106.3 | The lesson's first question, a wrong answer, and its correction | تمارين بعد كل درس |
| 106.4 – 108.1 | The exam tab: the expected mark, then down to the papers 2022–2026 | باكلوريات سابقة |
| 108.2 – 110.7 | The leaderboard: «أنت» climbs from 6th to 4th | وتحديات مع الآخرين |
| 110.8 – 117.2 | «رابط» typed as a comment, the reply, the app footer | اكتب «رابط» … ونبعثهولك |

## Post package (YouTube Short)

- **Before posting:** check that this lesson's video opens in the app (the outro shows it).
- **When:** 17:00–20:00 Algeria time, after `mt_seq_l4`, at least 6 h after the previous upload. **Public.**
- **Title:** البرهان بالتراجع فزوج خطوات 🚂 المتتاليات التراجعية باك رياضيات
- **Description:** البرهان بالتراجع خطوة بخطوة: التهيئة والانتقال، ثم اتجاه التغير والتقارب، على مثال واحد ✅ اكتب «رابط» في التعليقات ونبعثلك تطبيق دالة 📲 [Google Play link]
  #البرهان_بالتراجع #المتتاليات #الباك #bac2027 #Shorts
- **Cover:** `cover.png` (the endless train), made with `CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_seq_l5/index.html 12.3 lessons/mt_seq_l5/cover.png "من أجل كل n؟" "البرهان بالتراجع" --top 1120`
- **Pinned comment:** 📲 حاب التطبيق؟ اكتب «رابط» ونبعثهولك. وقولولنا: إذا u_k ≤ 3، واش هو أكبر عدد يقدر يوصلو √(u_k + 6)؟ 👇
- **24 h answer:** 3 ✅ خاطر u_k + 6 ≤ 9 والجذر متزايد، إذن √(u_k + 6) ≤ 3. نفس السقف: هذا هو الانتقال 😉
- **Replies:**
  - «وكيفاش نحسبو النهاية؟»: «المتتالية متقاربة و f مستمرة: حل ℓ = √(ℓ + 2) مع ℓ ≥ 0، تلقى ℓ = 2 👌».
  - «علاه المربعات؟»: «باش يروح الجذر. والحدود موجبة، إذن ترتيب المربعات هو ترتيب الحدود 😉».
  - «نقدر نكتب n فبلاصة k؟»: «إيه، نفرضها صحيحة من أجل n ونبرهنها من أجل n + 1، نفس الشيء 👌».
- **Story:** within 30 minutes, the Short with the app link and the quiz «واش يخص؟ عندي الانتقال برك: أ) والو ب) التهيئة ج) النهاية» (ب).
- **48 h scorecard:** views, average % viewed (target ≥ 50%), viewed vs swiped (target ≥ 60%), «رابط» comments, Play-link clicks.

## Math check

- **Terms:** 0 ; 1.4142 ; 1.8478 ; 1.9616 ; 1.9904 ✔ (computed).
- **Induction step:** 0 ≤ u_k ≤ 2 ⇒ 2 ≤ u_k + 2 ≤ 4 ⇒ √2 ≤ u_{k+1} ≤ 2, as √ is increasing on [0 ; +∞[, and √2 ≥ 0 ✔.
- **Variations:** (2 − u)(u + 1) = 2 + u − u² ✔. Both factors are ≥ 0 for 0 ≤ u ≤ 2, and the terms are ≥ 0, so comparing squares compares the terms ✔.
- **Convergence:** increasing and bounded above by 2 ⇒ convergent, with a limit ≤ 2. The value needs ℓ = √(ℓ + 2): ℓ² − ℓ − 2 = (ℓ − 2)(ℓ + 1) = 0, so ℓ = 2 ✔ (in a reply, not in the video: the lesson doesn't cover it).
- **The missing base case:** if 3 divides 2ᵏ then 3 divides 2ᵏ⁺¹, yet 3 never divides 2ⁿ ✔.
- **Pinned question:** u_k ≤ 3 ⇒ √(u_k + 6) ≤ 3, reached at u_k = 3 ✔.
