# Reel 19: دالة, the 16:9 app promo (70.5 s)

A landscape promo for the whole app, in the style of the Gauth promo the owner sent (Dec 21): a brand card, then a light pastel world where words blur in and pieces of the app lift out of a tilted phone. It uses the **app's** look, not the reels' navy: `#0D47A1` blue, the blue gradient of the share card, amber for the streak, Cairo for headings and Tajawal for app text (the app's two fonts).

**Status:** rendered. Video: `renders/19-promo-wide_70s.mp4` (1920×1080, 30 fps). Thumbnail: `thumbnail.jpg` (1280×720).

**Sound: effects only, no music, no voice** (the owner's choice). Soft whooshes, pops, taps and chimes, timed to the animation (new sounds in `render.js`: swoosh, blip, click, chime, shimmer, rise, coin, boom, wrong). Add the music where you post it:
- **TikTok / Instagram / Facebook:** add a trending sound in the app, and keep the original sound at about 30–40 % under it.
- **YouTube / Google Play:** a free track from the YouTube Audio Library (YouTube Studio → Audio library), added in YouTube Studio's editor or in CapCut before uploading.

**Where it's for:** YouTube (and the Google Play store listing's promo video, which is a YouTube link), Facebook and the Telegram channel. For Reels/TikTok the vertical promo (reel 08) still fits better; this one can go there too as a landscape post.

**Screens:** the seven real screenshots of reel 08 (`reels/08-promo/shots/`: chapters, lesson, quiz, weak points, simulations, result) are used as they are, inside the phone and as lifted pieces. The leaderboard, the streak card, the daily challenge, the share card and the invite-a-friend card are **rebuilt in HTML** from the app's code and strings (same colours, fonts and Arabic text). Swap them for real screenshots later if you like: each is one block in `index.html`.

## Timed storyboard

| Time | Scene | On screen |
|---|---|---|
| 0.0 – 3.4 | Brand card | Blue gradient (the share card's), function curves drawing in. The «د» tile springs in, «دالة» blurs in, then «رياضيات البكالوريا، درس صغير كل يوم». A circle of the pastel world opens from the logo |
| 3.2 – 7.2 | Promise | «كل رياضيات البكالوريا / في **تطبيق واحد**», words blurring in one by one, with floating KaTeX chips (f(x), eˣ, ln x, uₙ₊₁ = q·uₙ, ∫, lim, f′(x), z = a + ib) |
| 7.0 – 11.0 | Your stream | The onboarding picker «أهلًا بك! لنخصص مسارك» with رياضيات، تقني رياضي، علوم تجريبية، تسيير واقتصاد. A tap selects «علوم تجريبية». «دروس على حساب **شعبتك**» |
| 11.0 – 14.2 | Daily lesson | The phone flies in with the real chapters screen. A tap on «ابدأ» of البرهان بالتراجع. «درس صغير / **كل يوم**», «الدروس تُفتح بالترتيب، خطوة بخطوة» |
| 14.2 – 17.4 | Explanation | The lesson screen slides in, its worked example lifts out of the phone with a shine. «شرح **بسيط**», «ومثال محلول في كل درس» |
| 17.4 – 23.5 | Quiz + correction | The quiz screen. Three pieces lift out: the wrong answer «هنا غلطت ✕», the right one «الإجابة الصحيحة ✓», the explanation «علاش؟». «تجاوب، وتعرف / **وين غلطت وعلاش**» |
| 23.5 – 29.0 | Weak points | The weak-points screen. Lifted: «الدوال العددية 33 %» (نقطة ضعفك), then the two lessons of «خطة اليوم», and a tap on «ابدأ». «تكتشف **نقاط ضعفك**», «وخطة مراجعة لليوم على حساب إجاباتك» |
| 28.9 – 31.6 | Transition | The phone flies out, a four-point star sweeps in: «وتبقى **متحفّز** / كل يوم» |
| 31.6 – 35.6 | Motivation | The headline moves up. A streak card counts to 🔥 12 «يوماً متتالية», with an orbit: +30 XP، 5 قلوب، تجميد السلسلة، المستوى 5، المتصدّرون |
| 35.6 – 39.5 | Daily challenge | «كل يوم، **تحدٍّ جديد**». The home challenge card: «تحدٍّ يومي» «صعب», «سؤال بكالوريا حقيقي — هل تستطيع حله؟», سؤال واحد صعب · 10 دقائق فقط · محاولة واحدة, «ابدأ التحدي» (tapped, the 10:00 ring starts), +30 XP, «يُحتسب في لوحة الصدارة الأسبوعية» glows |
| 39.3 – 45.6 | Leaderboard | The phone returns with the leaderboard (هذا الأسبوع): the podium rises, rows cascade, «أنت» gains XP (760 → 880) and climbs from 6th to 4th, pill «تقدّمت إلى المرتبة 4». «نافس / **زملاءك**», «في المتصدّرين كل أسبوع» |
| 45.5 – 47.4 | Lesson passed | A card «أحسنت! نجحت في الدرس», «سلسلتك: 12 يوماً» |
| 47.2 – 50.4 | Share | The 9:16 progress card (رحلتي نحو البكالوريا, 🔥 12, 1003 نقطة, 18 دروس, المستوى 5) flies in. «مشاركة» is tapped and ستوري · واتساب · تيليغرام fly out. «شارك / **تقدّمك**», «صورة جاهزة للستوري وواتساب وتيليغرام» |
| 50.3 – 55.5 | Invite friends | The referral card «ادعُ 5 أصدقاء واربح 7 أيام من دالة+», code K7Q2MD. Five friends fly into the slots (0 → 5 من 5 أصدقاء), each with «🧊 +1», then confetti and «ربحت 7 أيام من دالة+ 🎉». «ادعُ / **أصدقاءك**», «5 أصدقاء ينجحون في درس = 7 أيام من دالة+» |
| 55.5 – 57.4 | Dalla+ | 👑 «دالة+», «اجلس لبكالوريا الرياضيات قبل يوم الامتحان» |
| 57.0 – 61.8 | BAC simulation | The simulations screen. The 2022, 2023, 2024 papers lift out (2024 in front, «موضوع رسمي ✓»), a timer «المدة الرسمية 03:30:00» runs, then the score ring 0 → 16/20 «نتيجة قويّة» and the per-exercise breakdown. «**محاكاة البكالوريا**», «مواضيع رسمية بالمدة الرسمية، ونتيجتك بالنقاط» |
| 61.8 – 64.0 | Everything in Dalla+ | «وكل هذا مع **دالة+**»: محاكاة البكالوريا بمواضيع رسمية · كل الدروس مفتوحة، بالترتيب لي تحب · قلوب غير محدودة · بدون إعلانات |
| 63.9 – 70.5 | End card | A blurred blue orb with rings sharpens into the «د» tile, «دالة» opens beside it, the tagline, then the **app footer** (logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك» with «دالة» in cyan, GET IT ON Google Play) on a blue bar, a «مجاناً» sticker, and «على iPhone من المتصفح: dalla-dz.netlify.app». Holds 3 s |

## Claims check (Dec 21, against Supabase and the app code)

- **Streams:** the four in the picker are the app's own names (`stream_*_short`) for the four streams with `active_for_math_app = true` (`bac_streams`). The app has 54 lessons for رياضيات / تقني رياضي (`math_tech`), 39 for علوم تجريبية, 42 for تسيير واقتصاد. The video gives no lesson count, so it stays true as content grows.
- **Lessons open in order** and passing one opens the next (migrations 0095–0098). ✔
- **Quiz correction:** the real quiz screen with its «إجابة خاطئة» panel and the right answer. ✔
- **Weak points and «خطة اليوم»:** the real screen (33 % on الدوال العددية over 15 answers). ✔
- **Streak / hearts / freeze / XP / levels:** 5 hearts (`home_hearts_tip_title`), one free freeze a week (migration 0106), level 5 at about 1,003 XP as on the real home screen. ✔
- **Daily challenge:** every text comes from `home_challenge_*` and `challenge_rule_*`: +30 XP, one hard question, 10 minutes, one attempt, counted in the weekly leaderboard. ✔
- **Leaderboard:** «هذا الأسبوع / كل الأوقات», podium and rows as in `leaderboard_podium.dart` and `leaderboard_colors.dart`. The names and XP are **examples**, not real learners.
- **Share card:** the layout and strings of `progress_share_card.dart` (`share_card_*`). The numbers are an example.
- **Invite a friend:** «ادعُ 5 أصدقاء واربح 7 أيام من دالة+» (`referral_card_title` with n = 5, days = 7, migration 0107). A friend counts once they pass a lesson, and each one gives a streak freeze. ✔ The code K7Q2MD is an example.
- **BAC simulations are Dalla+ only** (`simulation_screen.dart`: «Bac Sim is a premium feature»), so the video shows them inside the Dalla+ part, not as free. The papers are the official 2022–2024 ones for علوم تجريبية, 3 h 30 min each, as on the real screen. ✔
- **The score 16/20:** 2.75 + 1.75 + 4.5 + 7 = 16, and the ring is 80 % (the real result screen). ✔
- **Dalla+ benefits** are the app's own list (`subscription_benefit_*`). **No prices** are shown: they change on 1 Feb and 1 May (`subscription_price_steps`), and the video should outlive them.
- **«مجاناً»:** the app is free to download and to learn with; Dalla+ is the paid upgrade, shown as such.
- **iPhone:** the web version at dalla-dz.netlify.app (`docs/web_version.md` in the app repo).

## Post package

### YouTube (and the Google Play promo video)
- **Title:** دالة: تطبيق رياضيات البكالوريا 📚 درس صغير كل يوم، تصحيح الأخطاء ومحاكاة الباك
- **Description:**
  دالة تطبيق جزائري لرياضيات البكالوريا: درس صغير كل يوم على حساب شعبتك، تمارين بعد كل درس وتعرف وين غلطت وعلاش، نقاط ضعفك وخطة مراجعة لليوم، تحدٍّ يومي بسؤال بكالوريا حقيقي، المتصدّرين كل أسبوع، ومحاكاة البكالوريا بمواضيع رسمية بالمدة الرسمية مع دالة+.
  📲 حمّلها مجاناً من Google Play: https://play.google.com/store/apps/details?id=com.zad.bac_math&referrer=utm_source%3Dyoutube%26utm_medium%3Dvideo%26utm_campaign%3Dpromo_wide
  🍏 على iPhone من المتصفح: https://dalla-dz.netlify.app
  #bac2027 #الباك #رياضيات #bacalgerie #دالة
- **Thumbnail:** `thumbnail.jpg` (the promise frame at 5.2 s: «كل رياضيات البكالوريا في تطبيق واحد» with the math chips).
- **For Google Play:** upload it to YouTube as public or unlisted, with ads off and embedding allowed, then paste the link in Play Console → Store presence → Main store listing → Video. Add the music first: Play plays the video in the listing.

### Facebook / Instagram / TikTok (landscape post)
- **When:** 17:00–20:00 Algeria time, not on a day with another reel, at least 6 h after the previous post.
- **Caption:** كل رياضيات البكالوريا في تطبيق واحد 📚 درس صغير كل يوم، تعرف وين غلطت وعلاش، نقاط ضعفك، تحدٍّ يومي، المتصدّرين، ومحاكاة البكالوريا بالمدة الرسمية 🎯 اكتب «دالة» ونبعثلك التطبيق مجاناً 📲
  #bac2027 #الباك #رياضيات #bacalgerie #دالة
- **Pinned comment:** اكتب «دالة» 👇 ونبعثلك التطبيق مجاناً 📲 وقولنا: واش أكثر حاجة تحتاجها فالرياضيات؟ الدروس، التمارين ولا محاكاة الباك؟
- **Reply templates:**
  - «دالة»: «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو 📲»
  - «كاين على الآيفون؟»: «إيه، من المتصفح: dalla-dz.netlify.app ← Partager ← Sur l'écran d'accueil 🍏»
  - «بشحال؟»: «التطبيق مجاني، والدروس مجانية 🎁 دالة+ (المحاكاة وكل الدروس بلا ترتيب) اختياري، والسعر داخل التطبيق.»
  - A feature question: answer it and point to the second where it shows.
- **No quiz, so no 24 h answer reveal.**
- **Story (within 30 min):** share the post with a link sticker to Google Play (the same link with `utm_source%3Dinstagram_story`), and add it to the «التطبيق» highlight.

### 48-hour scorecard
| Metric | Target |
|---|---|
| YouTube: average view duration | ≥ 35 s (half the video) |
| YouTube: click on the Play link (description) | ≥ 2 % of views |
| Facebook/Instagram: saves / reach and shares / reach | ≥ 3.5 % each |
| Keyword comments «دالة» | ≥ 20 |
| Play Console: installs from the campaign `promo_wide` (Acquisition reports) | log it |

Log the result in `docs/instagram-insights-2026-12.md`.

## Checks before rendering (done)

- The footer and header grep from `CLAUDE.md` on `reels/19-promo-wide/` finds nothing.
- The end card uses the app footer (`templates/quiz-footer.html`), on a blue bar so the cyan «دالة» reads on the light background.
- Preview frames checked at 0.3–70.4 s.

## Render

```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/19-promo-wide/index.html renders/19-promo-wide_70s.mp4 30
```

The scene sets `window.SIZE = { w: 1920, h: 1080 }`, so `render.js` renders it landscape.
