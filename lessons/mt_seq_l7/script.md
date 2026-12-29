# Lesson video mt_seq_l7: المتتاليتان المتجاورتان (about 130 s)

**Status:** script to review (Dec 29). Next: the owner's voiceover, then the scene is built on its timing.

**Where it plays:** the seventh and last lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`), before the worked example. The app's copy stops at `APP_END`, right after the summary; YouTube also gets the app tour and the «رابط» CTA.

**What it covers (from the lesson in Supabase, read Dec 29):**
- **Hook text:** (uₙ) and (vₙ) are adjacent if one increases, the other decreases and vₙ − uₙ → 0. They then converge to the same limit.
- **Formula card:** `fc_mt_seq_adj`.
- **Worked example:** uₙ = 3 − 1/(n+1), vₙ = 3 + 2/(n+1).
- **The 5 questions:** the third condition; the theorem; a common limit from two fractions; wₙ₊₁ = ⅓wₙ for uₙ₊₁ = (2uₙ + vₙ)/3; the limit when uₙ + vₙ = 5.

**The example is new on purpose:** u₀ = 2, v₀ = 10, uₙ₊₁ = (3uₙ + vₙ)/4, vₙ₊₁ = (uₙ + 3vₙ)/4. It is in no lesson or question of the app, nor in an earlier script. It uses the two methods the last questions ask for (the gap is geometric, the sum is constant) with other numbers.

**No claim that it comes often:** in the bac papers we checked, this topic is in none or almost none (`dalla/docs/official_program_2026_27.md`). The voice says what the student can do with it, not «ديما يجي».

## Idea brief

- **Topic:** prove that two sequences are adjacent, then find their common limit.
- **Angle:** start with the gap wₙ = vₙ − uₙ. It gives the third condition, and its sign gives the other two.
- **Hook, a new one:** «عدد محاصر» taken literally: a number trapped between two walls that close in. The left wall stops at 2, 4, 5; the right wall at 10, 8, 7. The viewer can guess the number (6) before the voice says it.
- **One world that grows:** a number line, to scale.
  - The left wall is uₙ and only moves right (increasing). The right wall is vₙ and only moves left (decreasing).
  - The space between them is wₙ: 8, 4, 2, 1, half every time.
  - The counter-example: the same walls, but they stall near 5 and 7, with a gap of 2.
- **Callback:** the last line, «ما عندو وين يهرب!», closes the walls of the hook on 6 again.

## Voiceover (to record)

فالباك، زوج متتاليات، وبيناتهم عدد محاصر!

الحيط الأول: اثنين، أربعة، خمسة. الثاني: عشرة، ثمانية، سبعة. واش هو العدد؟

ستة! ما عندو وين يهرب.

هذو هما المتتاليتان المتجاورتان. ثلاث شروط، وتلقى النهاية، بلا ما تحوس على الحد العام.

كل حيط متتالية. u n متزايدة: ديما لليمين. v n متناقصة: ديما لليسار. والمسافة بيناتهم تروح للصفر.

وإذا الحيوط حبسو، وبقات مسافة اثنين؟ كل وحدة عندها نهايتها: ماشي متجاورتان!

مثال: u صفر اثنين، و v صفر عشرة. u تاع n زائد واحد: ثلاثة u n، زائد v n، الكل على أربعة. و v تاع n زائد واحد: u n، زائد ثلاثة v n، الكل على أربعة.

السر: ابدا بالمسافة. سمّيها w n: v n ناقص u n.

احسب w تاع n زائد واحد: اطرح، واختصر، تلقى نص w n. هندسية! الحد الأول ثمانية، والأساس نص: ديما موجبة، وتروح للصفر.

درك الرتابة: u تاع n زائد واحد، ناقص u n، يساوي ربع المسافة. موجب: متزايدة. و v؟ نفس الحساب، بصح بالناقص: متناقصة.

كملو الشروط: متجاورتان. إذن متقاربتان، وعندهم نفس النهاية، l.

وشحال هي؟ اجمعهم: u n زائد v n، ديما اثناعش. إذن l زائد l، اثناعش. l يساوي ستة. هذا هو العدد المحاصر!

الخلاصة: وحدة متزايدة، وحدة متناقصة، والمسافة للصفر: نفس النهاية. وفالتمرين، ابدا بالمسافة، تعاونك فالرتابة. الحيوط يقربو… والعدد ما عندو وين يهرب!

*(2 s pause, then YouTube only)*

وهاذ الدرس، وجميع دروس الرياضيات، تلقاهم منظمين فتطبيق دالة: تمارين بعد كل درس، باكلوريات سابقة، وتحديات مع الآخرين.

اكتب «رابط» فالتعليقات، ونبعثهولك.

## Timed plan (estimated, the real times come from the recording)

| Time | On screen | Voice-over |
|---|---|---|
| 0 – 3 | Frame 0: two walls already sliding on a number line, a yellow **؟** jumping between them. Sign «الباك · المتتاليات / المتتاليتان المتجاورتان» | فالباك، زوج متتاليات، … عدد محاصر! |
| 3 – 9 | The left wall stops at **2, 4, 5**, the right one at **10, 8, 7**, each with a thud as it is read. The space shrinks; the **؟** looks both ways. Pill «خمّن 👇» | الحيط الأول: اثنين، … هو العدد؟ |
| 9 – 12 | The **؟** flips to a yellow **6**, squeezed in the middle | ستة! ما عندو … وين يهرب. |
| 12 – 19 | Title **المتتاليتان المتجاورتان**, then the three empty chips **uₙ ↗**, **vₙ ↘**, **vₙ − uₙ → 0**, and «النهاية = ؟» | هذو هما المتتاليتان … الحد العام. |
| 19 – 28 | The walls take their names, **uₙ** (cyan) and **vₙ** (yellow). An arrow right, an arrow left, then a dimension line between them: **vₙ − uₙ → 0** | كل حيط متتالية. … تروح للصفر. |
| 28 – 35 | The same walls slow down near **5** and **7**. The space stays: **2**, in red. «uₙ → 5 ، vₙ → 7», «متجاورتان ✗» | وإذا الحيوط حبسو، … ماشي متجاورتان! |
| 35 – 54 | **u₀ = 2, v₀ = 10**, then **uₙ₊₁ = (3uₙ + vₙ)/4** and **vₙ₊₁ = (uₙ + 3vₙ)/4**, each part lighting up as it is read; the walls go back to 2 and 10 | مثال: u صفر … على أربعة. |
| 54 – 61 | The dimension line glows: **wₙ = vₙ − uₙ**. Chip ③ lights first | السر: ابدا بالمسافة. … u n. |
| 61 – 72 | **wₙ₊₁ = (uₙ + 3vₙ)/4 − (3uₙ + vₙ)/4**, **= (2vₙ − 2uₙ)/4**, **= ½wₙ**. The gap folds in half: 8, 4, 2, 1. **wₙ = 8 × (½)ⁿ > 0**, **→ 0**. Chip ③ ✓ | احسب w تاع … وتروح للصفر. |
| 72 – 84 | **uₙ₊₁ − uₙ = ¼wₙ > 0**: the left wall moves right by a quarter of the gap. Chip ① ✓. Then **vₙ₊₁ − vₙ = −¼wₙ < 0**. Chip ② ✓ | درك الرتابة: u … بالناقص: متناقصة. |
| 84 – 88 | The three chips are green: «متجاورتان ✓». **lim uₙ = lim vₙ = ℓ** | كملو الشروط: متجاورتان. … النهاية، l. |
| 88 – 100 | **2 + 10 = 4 + 8 = 5 + 7 = 12**, and the line (4uₙ + 4vₙ)/4 = uₙ + vₙ. **ℓ + ℓ = 12**, **ℓ = 6**; the **6** of the hook lights up | وشحال هي؟ اجمعهم: … العدد المحاصر! |
| 100 – 111 | The summary in four lines, then the walls of the hook close in on **6**. **The app's copy stops here** | الخلاصة: وحدة متزايدة، … وين يهرب! |
| 113 – 131 | The app tour (1.7.0): this lesson in the chapters, its video, a question, the exam tab, the leaderboard, then «رابط» typed as a comment and the app footer | وهاذ الدرس … ونبعثهولك |

## Post package (YouTube Short)

- **Before posting:** check that this lesson's video opens in the app (the outro shows it).
- **When:** 17:00–20:00 Algeria time, after `mt_seq_l6`, at least 6 h after the previous upload. **Public.**
- **Title:** المتتاليتان المتجاورتان: العدد المحاصر 🧱 باك رياضيات
- **Description:** المتتاليتان المتجاورتان خطوة بخطوة: كيفاش تبرهن الشروط الثلاثة، وتلقى النهاية المشتركة بلا الحد العام ✅ اكتب «رابط» في التعليقات ونبعثلك تطبيق دالة 📲 [Google Play link]
  #المتتاليتان_المتجاورتان #المتتاليات #الباك #bac2027 #Shorts
- **Cover:** the two walls closing on a yellow «؟», with the title «عدد محاصر!» and «المتتاليتان المتجاورتان».
- **Pinned comment:** 📲 حاب التطبيق؟ اكتب «رابط» ونبعثهولك. وقولولنا: (uₙ) و (vₙ) متجاورتان، حدودهم موجبة تماماً، و uₙ × vₙ = 9 من أجل كل n. شحال النهاية المشتركة؟ 👇
- **24 h answer:** 3 ✅ نفس النهاية ℓ، إذن ℓ × ℓ = 9. والحدود موجبة، إذن ℓ = 3، ماشي −3 😉
- **Replies:**
  - «علاه نبداو بالمسافة؟»: «خاطر إشارة wₙ هي لي تعطيك الرتابة، ونهايتها هي الشرط الثالث 👌».
  - «واش يتلاقاو الحيوط؟»: «هنا لا: wₙ = 8 × (½)ⁿ ديما أكبر من 0. يقربو قد ما تحب، وما يتلاقاوش 😉».
  - «يجي بزاف فالباك؟»: «قليل، بصح راه فالبرنامج، والطريقة تاعو (المسافة هندسية) تعاونك فتمارين المتتاليات 👌».
- **Story:** within 30 minutes, the Short with the app link and the quiz «متزايدة ومتناقصة، و vₙ − uₙ تروح لـ 2. متجاورتان؟ أ) إيه ب) لا» (ب).
- **48 h scorecard:** views, average % viewed (target ≥ 50%), viewed vs swiped (target ≥ 60%), «رابط» comments, Play-link clicks.

## Math check

- **Terms (computed with exact fractions, n = 0 to 7):** uₙ = 2 ; 4 ; 5 ; 5,5 ; 5,75 and vₙ = 10 ; 8 ; 7 ; 6,5 ; 6,25 ✔.
- **The gap:** wₙ₊₁ = (uₙ + 3vₙ − 3uₙ − vₙ)/4 = (vₙ − uₙ)/2 = ½wₙ, w₀ = 8, so wₙ = 8 × (½)ⁿ > 0 and → 0 ✔.
- **Variations:** uₙ₊₁ − uₙ = (vₙ − uₙ)/4 = ¼wₙ > 0; vₙ₊₁ − vₙ = (uₙ − vₙ)/4 = −¼wₙ < 0 ✔. Both use wₙ > 0, which is why the gap comes first.
- **The sum:** uₙ₊₁ + vₙ₊₁ = (4uₙ + 4vₙ)/4 = uₙ + vₙ = 12, so 2ℓ = 12 and ℓ = 6 ✔.
- **The hook:** 2, 4, 5 and 10, 8, 7 alone don't fix the number; it is 6 because the walls stay symmetric around it (the sum is 12), which the video proves at the end ✔.
- **The counter-example (on screen):** uₙ = 5 − 3(½)ⁿ and vₙ = 7 + 3(½)ⁿ start at 2 and 10, increase and decrease, tend to 5 and 7, and the gap tends to 2 ✔. The walls slow down and never quite reach 5 and 7: draw it that way.
- **Pinned question:** uₙvₙ = 9 ⇒ ℓ² = 9, and ℓ ≥ u₀ > 0 for the increasing one ⇒ ℓ = 3 ✔.

## After the render

- **Sharing:** `es_seq_l7` is the same lesson with the same 5 questions, so share it there. `management` has no such lesson.
