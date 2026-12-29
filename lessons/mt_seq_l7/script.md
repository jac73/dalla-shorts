# Lesson video mt_seq_l7: المتتاليتان المتجاورتان (133 s)

**Status:** rendered with the owner's voiceover (Dec 29): `renders/lessons/mt_seq_l7_133s.mp4`, `cover.png`.

**The voice:** the owner's 127.8 s recording, the script below with small changes («يعطيك زوج متتاليات», «تخيّلها كيما هاك»). 1.6 s of silence was added at 113.18 s, between the summary and the outro, so the app's copy can stop cleanly. Nothing was cut. The recording touches 0 dB, so after `render.js` the render's audio went through a limiter (`alimiter=limit=0.72`, picture copied): peaks at −1.6 dB, −15.2 LUFS.

**The app tour:** the same outro as `mt_seq_l6` (the owner's request). Only the chapters and the lesson screen are new, drawn by the app's own code (1.7.0, `tools/app-shots`: `done` up to `mt_seq_l6`, lesson index 6, the chapters list dragged by −290). `clip.jpg`, what plays in the lesson screen, is 40 frames of this video from 8.0 s, then the cover.

**Where it plays:** the seventh and last lesson of unit 2 «المتتاليات العددية» of شعبة رياضيات (`math_tech`), before the worked example. The app's copy stops at `APP_END` = 114.1 s, right after the summary; YouTube also gets the app tour and the «رابط» CTA.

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

## Voiceover (as recorded)

فالباك، يعطيك زوج متتاليات، وبيناتهم عدد محاصر! تخيّلها كيما هاك:

الحيط الأول: اثنين، أربعة، خمسة. الثاني: عشرة، ثمانية، سبعة. واش هو العدد المحاصر؟

ستة! وما عندو وين يهرب.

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

## Timed plan (real times)

| Time | On screen | Voice-over |
|---|---|---|
| 0.0 – 6.8 | Frame 0: two hydraulic walls already closing on a number line, a yellow ball **؟** with eyes running between them. Sign «الباك · المتتاليات / المتتاليتان المتجاورتان», then «المتتالية ①», «المتتالية ②», «عدد محاصر!» | فالباك … كيما هاك |
| 7.1 – 14.2 | The left wall hits **2, 4, 5**, the right one **10, 8, 7**, each with a thud, and the numbers stay written under them. «واش هو العدد المحاصر؟» | الحيط الأول … المحاصر؟ |
| 14.7 – 16.8 | The ball turns green: **6**. The camera zooms in while the walls squeeze it: 5,75 / 6,25, then 5,88 / 6,13 | ستة! … يهرب |
| 17.8 – 23.4 | The title, then the three chips **uₙ متزايدة**, **vₙ متناقصة**, **vₙ − uₙ → 0**; «3 شروط ⇐ تلقى النهاية» | هذو هما … الحد العام |
| 24.1 – 33.3 | The walls take their names. Under them, one row per n: the blue dots go right, the yellow dots go left, then the green gaps **8 ; 4 ; 2 ; 1 ; 0,5 ; 0,25 ; 0,125**: a funnel that closes on 6 | كل حيط … للصفر |
| 34.2 – 39.4 | The other pair: the funnel stays open. Gaps **8 ; 5 ; 3,5 ; 2,75 ; 2,38 ; 2,19**, two dashed lines at **5** and **7**, chip ③ turns red, «متجاورتان ✗» | وإذا الحيوط … متجاورتان! |
| 40.2 – 54.3 | **u₀ = 2, v₀ = 10**, then the two relations, each with its first value: u₁ = 4, v₁ = 8, and the wall moves there | مثال … على أربعة |
| 54.9 – 66.6 | The gap is measured above the walls: **wₙ = vₙ − uₙ**. The subtraction line by line down to **wₙ₊₁ = ½wₙ**; the gap halves: 8, 4, 2, 1 | السر … هندسية! |
| 67.2 – 71.0 | **w₀ = 8**, **wₙ = 8 × (½)ⁿ**, **> 0**, **lim = 0**. Chip ③ ✓ | الحد الأول … للصفر |
| 71.7 – 82.8 | The gap is cut into four quarters. The left wall takes the first (2 → 4): **uₙ₊₁ − uₙ = ¼wₙ > 0**, chip ① ✓. The right wall takes the last (10 → 8): **vₙ₊₁ − vₙ = −¼wₙ < 0**, chip ② ✓ | درك الرتابة … متناقصة |
| 83.5 – 88.9 | «متجاورتان ✓», «إذن متقاربتان», **lim uₙ = lim vₙ = ℓ**; the ball now carries **ℓ** | كملو … النهاية ℓ |
| 89.6 – 99.7 | **2 + 10 = 4 + 8 = 5 + 7 = 12**, the proof (4uₙ + 4vₙ)/4 = uₙ + vₙ, **ℓ + ℓ = 12**, **ℓ = 6**: the ball turns into the green 6 of the hook | وشحال هي؟ … المحاصر! |
| 100.4 – 114.1 | The summary in five lines, then the walls close on 6 again. **The app's copy stops at 114.1** | الخلاصة … يهرب! |
| 114.3 – 125.7 | The phone: the chapters with this lesson ringed, the lesson screen playing this very video, a question and its correction, the exam tab, the leaderboard | وهاذ الدرس … مع الآخرين |
| 125.8 – 132.8 | «رابط» typed as a comment, the reply, the app footer | اكتب «رابط» … ونبعثهولك |

## Post package (YouTube Short)

- **Before posting:** check that this lesson's video opens in the app (the outro shows it).
- **When:** 17:00–20:00 Algeria time, after `mt_seq_l6`, at least 6 h after the previous upload. **Public.**
- **Title:** المتتاليتان المتجاورتان: العدد المحاصر 🧱 باك رياضيات
- **Description:** المتتاليتان المتجاورتان خطوة بخطوة: كيفاش تبرهن الشروط الثلاثة، وتلقى النهاية المشتركة بلا الحد العام ✅ اكتب «رابط» في التعليقات ونبعثلك تطبيق دالة 📲 [Google Play link]
  #المتتاليتان_المتجاورتان #المتتاليات #الباك #bac2027 #Shorts
- **Cover:** `cover.png`, made with `CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js lessons/mt_seq_l7/index.html 12.9 lessons/mt_seq_l7/cover.png "عدد محاصر!" "تقدر تلقاه؟ 🤔" --top 1430`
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
