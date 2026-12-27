# Lesson video mt_seq_l5: البرهان بالتراجع والتقارب الرتيب (about 2 min)

**Status:** script ready, waiting for the owner's voiceover. All times below are estimates.

**Where it plays:** the fifth lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`), before the worked example. The app's copy will stop at `APP_END`, right after the summary; YouTube also gets the app tour and the «رابط» CTA.

**What it covers (from the lesson in Supabase, read Dec 27):**
- **Hook text:** for uₙ₊₁ = f(uₙ): induction for a property such as the bounds, then the variations, then the monotone convergence theorem, which proves convergence without knowing the limit.
- **Formula card:** `fc_mt_seq_convergence`.
- **Worked example:** u₀ = 0, uₙ₊₁ = √(2uₙ + 3), 0 ≤ uₙ ≤ 3, increasing, convergent.
- **The 5 questions:** the two steps of an induction; induction with the variations of f; the bound 4 passed from uₙ to uₙ₊₁ for (uₙ + 4)/2; the same sequence converges; the key step for uₙ² − 2uₙ + 3 ≥ 2.

**The example is new on purpose:** u₀ = 0, uₙ₊₁ = √(uₙ + 2). It is in no lesson or question of the app, nor in an earlier script. Same method as the worked example, lighter numbers.

## Idea brief

- **Topic:** the BAC trio for a recursive sequence: bounded (by induction), monotone, convergent.
- **Angle:** «من أجل كل n» is infinitely many checks. Two steps replace them all, and each answer is the tool for the next question.
- **Hook, a new one:** «عمرك ما تكمل» taken literally: a train with no last wagon. The wagons are marked u₀, u₁, u₂…; an inspector stamps ✓ on them one by one as they roll past, and the camera pulls back: the train goes on to the horizon. (The dominoes of reel 16 are not reused.)
- **One world that grows:** the train.
  - Base case = the first wagon moves. Induction step = every wagon pulls the one behind it.
  - No base case: every wagon is coupled, and nothing moves.
  - The load on wagon n is as high as uₙ, to scale: 0 ; 1,41 ; 1,85 ; 1,96 ; 1,99. The bound 2 is the ceiling of a tunnel.
- **Callback:** the last line, «والقطار كامل يمشي!», moves the endless train of the hook.

## Voiceover (to record)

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

## Planned scenes (times are estimates until the voice is recorded)

| Time | On screen | Voice-over |
|---|---|---|
| 0 – 4 | Frame 0: the train is already rolling, wagons **u₀, u₁, u₂…**, a ✓ stamp in mid-air. Station sign «الباك · البرهان بالتراجع / **من أجل كل n**» | البرهان بالتراجع … كل n |
| 4 – 9 | ✓ ✓ ✓, faster and faster, the inspector 😰 runs out of breath. The camera pulls back: wagons to the horizon, **∞** | تتحقق منهم … ما عندوش آخر |
| 9 – 17 | Two big keys, **①** and **②**. Then three chips: **0 ≤ uₙ ≤ 2**, **↗**, **متقاربة** | بصح زوج خطوات … دقيقتين |
| 17 – 32 | Wagon u₀ starts (**① التهيئة: P(0)**). The coupling between two wagons glows, and k pulls k + 1 (**② الانتقال: P(k) ⇒ P(k+1)**) | كل عربة … زائد واحد |
| 32 – 37 | The couplings are green but u₀ is off the rails: nothing moves. Card «2ⁿ يقبل القسمة على 3: الانتقال ✓ · التهيئة ✗ · غالطة» | نسيت التهيئة؟ … حتى وحدة! |
| 37 – 50 | **u₀ = 0 ; uₙ₊₁ = √(uₙ + 2)**. The loads rise to scale and a tunnel with its ceiling at **2** slides over them | مثال … صفر واثنين |
| 50 – 54 | **0 ≤ u₀ = 0 ≤ 2 ✓**, wagon u₀ turns green | التهيئة … محققة |
| 54 – 73 | Line by line, the changed part in yellow: **0 ≤ u_k ≤ 2**, **2 ≤ u_k + 2 ≤ 4**, **√2 ≤ √(u_k + 2) ≤ 2**, **0 ≤ √2 ≤ u_{k+1} ≤ 2**. Wagon k pulls k + 1, and the whole train goes green | الانتقال … كملنا! |
| 73 – 87 | **uₙ₊₁² − uₙ² = uₙ + 2 − uₙ² = (2 − uₙ)(uₙ + 1) ≥ 0**, each factor turns green from the tunnel's bounds. Small line «الحدود موجبة ⇒ uₙ₊₁ ≥ uₙ», then **↗** | الرتابة … متزايدة |
| 87 – 95 | The loads climb and flatten under the ceiling. **↗ + محدودة من الأعلى ⇒ متقاربة**. Pill «هذا وحدو ما يبرهنش بلي النهاية 2» | التقارب … ما حسبناهاش! |
| 95 – 111 | The summary in four lines, then the endless train of the hook moves off. **The app's copy stops here** | الخلاصة … يمشي! |
| 113 – 130 | The app tour, «رابط» typed as a comment, the app footer | وهاذ الدرس … ونبعثهولك |

## Post package (YouTube Short)

- **Before posting:** check that this lesson's video opens in the app (the outro shows it).
- **When:** 17:00–20:00 Algeria time, after `mt_seq_l4`, at least 6 h after the previous upload. **Public.**
- **Title:** البرهان بالتراجع فزوج خطوات 🚂 المتتاليات التراجعية باك رياضيات
- **Description:** البرهان بالتراجع خطوة بخطوة: التهيئة والانتقال، ثم اتجاه التغير والتقارب، على مثال واحد ✅ اكتب «رابط» في التعليقات ونبعثلك تطبيق دالة 📲 [Google Play link]
  #البرهان_بالتراجع #المتتاليات #الباك #bac2027 #Shorts
- **Cover:** the endless train, with «من أجل كل n؟» and «البرهان بالتراجع».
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
