# Lesson video mt_seq_l4: نهاية المتتاليات، التقارب والتباعد

**Status:** draft voiceover, waiting for the owner's approval and recording (Dec 26).

**Where it plays:** the fourth lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`). The app's copy stops at `APP_END`, right after the summary; YouTube also gets the app tour and the «رابط» CTA.

**What it covers (from the lesson in Supabase, read Dec 26):**
- **Hook text:** a sequence converges to a number, goes to ±∞, or has no limit; the limit of u₀qⁿ depends on q; the squeeze theorem.
- **Formula card:** `fc_mt_seq_convergence` (monotone convergence).
- **The 5 questions:** increasing and bounded above ⇒ convergent; |uₙ| for q = −1.2; the squeeze theorem; q = 0.8 tends to 0; the limit of (5n − 2)/(2n + 3).

**Examples are new on purpose:** 1.01ⁿ and 0.99ⁿ, 4 − 3 × (2/5)ⁿ, (8n − 5)/(4n + 1), 5 + cos(n)/n. None is in the `*_seq_*` lessons from l4 to the boss (es, mt, mg), nor in an earlier script.

## Idea brief

- **Topic:** the limit of a sequence, with three methods: q, dividing by the highest power of n, the squeeze.
- **Angle:** 1.01 and 0.99 look the same, but one power goes to +∞ and the other to 0. The border is 1.
- **Hook, a new one:** «وحدة تطير، ولخرى تهبط» taken literally: two hot-air balloons, marked 1,01ⁿ and 0,99ⁿ, side by side and already in the air at frame 0, with the banner «الباك · نهاية المتتالية». One shoots through the clouds, the other sinks to the water.
- **One world that grows:** the sky. Altitude = the term, sea level = 0. Negative q: a dolphin, above the water then under it. The squeeze: a balloon held between two others that meet at altitude 5. Bounded: a balloon rising under a ceiling.
- **Callback:** the last line, «وين رايحة؟», brings the two balloons back.

## Voiceover (draft)

فالباك، يقلك: احسب نهاية المتتالية.

واحد فاصل صفر واحد، أس n. وصفر فاصل تسعة وتسعين، أس n. يبانو كيف كيف؟ بصح وحدة تطير لما لا نهاية، ولخرى تهبط للصفر!

ارواح نشوفو علاه، وثلاث طرق تحسب بيهم النهاية، فأقل من دقيقتين.

النهاية سؤال واحد: كي n يكبر بزاف، وين رايحة المتتالية؟ رايحة لعدد: متقاربة. رايحة لما لا نهاية، ولا ما عندهاش نهاية: متباعدة.

الطريقة الأولى: الهندسية. شوف الأساس q.

q بين ناقص واحد وواحد: q أس n يروح للصفر. أكبر من واحد: يروح لزائد ما لا نهاية. ناقص واحد ولا أصغر: ما عندوش نهاية، مرة موجب، مرة سالب.

علابيها افترقو: وحدة أكبر من واحد، ولخرى أصغر.

مثال: u تاع n يساوي أربعة، ناقص ثلاثة ضرب، اثنين على خمسة، الكل أس n. الأس يروح للصفر، تبقى أربعة. النهاية أربعة، ماشي صفر!

الطريقة الثانية: الكسر. ثمانية n ناقص خمسة، على أربعة n زائد واحد. نقسمو الكل على n: خمسة على n، وواحد على n، يروحو للصفر. تبقى ثمانية على أربعة: اثنين.

الطريقة الثالثة: الحصر. خمسة، زائد cos n على n. cos n بين ناقص واحد وواحد. إذن المتتالية محصورة بين خمسة ناقص واحد على n، وخمسة زائد واحد على n. الزوج يروحو لخمسة، إذن هي تاني.

وإذا ما تقدرش تحسبها؟ متزايدة ومحدودة من الأعلى، ولا متناقصة ومحدودة من الأسفل: متقاربة.

الخلاصة: هندسية، شوف q. كسر، اقسم على أكبر قوة تاع n. كاين cos n ولا sin n، احصرها. وديما سقسي روحك: وين رايحة؟

*(2 s pause, then YouTube only)*

وهاذ الدرس، وجميع دروس الرياضيات، تلقاهم منظمين فتطبيق دالة: تمارين بعد كل درس، باكلوريات سابقة، وتحديات مع الآخرين.

اكتب «رابط» فالتعليقات، ونبعثهولك.

## Math check

- **1.01ⁿ and 0.99ⁿ:** 1.01 > 1 ⇒ +∞; −1 < 0.99 < 1 ⇒ 0. At n = 1000: about 20,959 and 0.00004 ✔ (on screen).
- **q ≤ −1:** no limit ✔. For q < −1, |qⁿ| → +∞ (on screen; the lesson's question on q = −1.2). q = 1 stays constant (on screen).
- **4 − 3 × (2/5)ⁿ:** 1, 2.8, 3.52, 3.808 → 4 ✔.
- **(8n − 5)/(4n + 1)** = (8 − 5/n)/(4 + 1/n) for n ≥ 1 → 2 ✔.
- **5 + cos(n)/n, n ≥ 1:** 5 − 1/n ≤ uₙ ≤ 5 + 1/n, both → 5 ✔.
- **Monotone convergence:** the bound is not necessarily the limit (on screen).
