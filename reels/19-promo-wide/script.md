# Reel 19: دالة, the 16:9 app promo (63 s, with the owner's voice)

A landscape promo for the whole app, in the style of the Gauth promo the owner sent (Dec 21): a brand card, then a light pastel world where words blur in and pieces of the app lift out of a tilted phone. It uses the **app's** look, not the reels' navy: `#0D47A1` blue, the blue gradient of the share card, amber for the streak, Cairo for headings and Tajawal for app text (the app's two fonts).

**Status:** done. `renders/19-promo-wide_63s.mp4` (1920×1080, 30 fps, 63.0 s) carries the owner's Darija voiceover (`voice.flac`, recorded Dec 21) with the sound effects under it, loudness normalised to −14 LUFS. Every scene is retimed to its line.

**Second cut (owner's notes, Dec 21):**
- The invite-a-friend scene is removed.
- The BAC simulation is a normal feature, right after weak points, before the motivation part and the leaderboard.
- No mention of دالة+: its title card and its list of benefits are gone.

**Sound:** the owner's voice, with sound effects under it (whooshes, pops, taps, chimes; the new sounds in `render.js` are swoosh, blip, click, chime, shimmer, rise, coin, boom, wrong). Add music when posting, kept low:
- **TikTok / Instagram / Facebook:** a trending sound, kept low under the voice.
- **YouTube / Google Play:** a free track from the YouTube Audio Library.

**Where it's for:** YouTube (and the Google Play listing's promo video, which is a YouTube link), Facebook and the Telegram channel. For Reels/TikTok, the vertical promo (reel 08) fits better.

**Screens:**
- **Real screenshots:** the seven from reel 08 (`reels/08-promo/shots/`: chapters, lesson, quiz, weak points, simulations, result), used as they are, inside the phone and as lifted pieces.
- **Rebuilt in HTML** from the app's code and strings (same colours, fonts and Arabic text): the leaderboard, the streak card, the daily challenge and the share card. Swap them for real screenshots later if you like: each is one block in `index.html`.

## Voiceover (Algerian Darija), as recorded by the owner

**How to record:**
- Read the lines in order, all in **one file**, with about **one second of silence between numbered lines**: that's where the video gets cut to your voice.
- Natural, upbeat pace, like reel 08. Don't try to hit the times: the video is stretched to fit your voice, scene by scene.
- A quiet room, the phone about 20 cm from your mouth, any voice-memo app. Send the file as it is (m4a, mp3 or wav).

| # | Scene (where it plays now) | Line to say |
|---|---|---|
| 1 | Brand card (0–3 s) | دالة… رياضيات الباك، درس صغير كل يوم. |
| 2 | «كل رياضيات البكالوريا في تطبيق واحد» (3–7 s) | كل واش تحتاجو فالرياضيات تاع الباك، في تطبيق واحد. |
| 3 | The stream picker (7–11 s) | تختار شعبتك، وتلقى الدروس على حسابها. |
| 4 | Chapters, «درس صغير كل يوم» (11–14 s) | كل يوم درس صغير، بالترتيب، خطوة بخطوة. |
| 5 | The lesson's worked example (14–17 s) | بشرح بسيط، ومثال محلول في كل درس. |
| 6 | The quiz: wrong answer, right answer, «علاش؟» (17–23 s) | من بعد تجاوب على الأسئلة، وكي تغلط… تعرف وين غلطت وعلاش. |
| 7 | Weak points and «خطة اليوم» (23–29 s) | دالة تكتشف نقاط ضعفك، وتعطيك خطة مراجعة لليوم. |
| 8 | BAC simulation: the papers, the clock, 16/20 (29–35 s) | وتجوّز مواضيع الباك الرسمية بالمدة الرسمية، وتشوف نتيجتك على عشرين. |
| 9 | The star, «وتبقى متحفّز كل يوم» (35–37.5 s) | وباش تبقى متحفّز كل يوم: |
| 10 | The streak 🔥 12 and its orbit (37.5–41.5 s) | تبني سلسلتك يوم بعد يوم، تجمع النقاط وتطلع فالمستوى. |
| 11 | The daily challenge card (41.5–45.5 s) | وكل يوم تحدّي جديد: سؤال باك حقيقي، فعشر دقايق. |
| 12 | The leaderboard, you climb to 4th (45.5–52 s) | وتنافس زملاءك فالمتصدّرين كل أسبوع… وتشوف روحك تطلع. |
| 13 | «أحسنت!», then the share card (52–56.5 s) | وكي تنجح فدرس، شارك تقدّمك مع صحابك. |
| 14 | The logo and the app footer (56.5–60.5 s) | هبط تطبيق دالة، باش تتهنى من الرياضيات فالباك. |
| 15 | «مجاناً» and the Google Play badge (60.5–63 s) | مجاناً على Google Play. |

About 60 s of speech at a relaxed pace. Line 14 is the app footer word for word, and line 1 is the tagline on the brand card.

**How the voice is fitted:** the recording (60.8 s) is `voice.flac`, placed at 0.4 s. `tools/align.py` gave each line's start. In the video, the lines start at 0.4, 4.74, 8.30, 11.50, 15.37, 18.94, 24.15, 29.60, 35.50, 37.58, 43.09, 47.57, 52.08, 55.94 and 59.53 s, and the voice ends at 61.16 s. The knots in `KN` (`index.html`) pin each scene's headline to its line, and a few moments to a word:
- the wrong answer on «وكي تغلط»;
- the 16/20 on «نتيجتك على عشرين»;
- the climb to 4th on «وتشوف روحك تطلع»;
- the Play footer on «باش تتهنى»;
- the «مجاناً» sticker on «مجاناً».

Sound effects are at `SFX_GAIN = -4` under the voice. To re-record, keep the same line order, run `tools/align.py`, and move the video times in `KN` to the new line starts.

## Timed storyboard (design times; `KN` maps them to the voice)

| Time | Scene | On screen |
|---|---|---|
| 0.0 – 3.4 | Brand card | Blue gradient (the share card's), function curves drawing in. The «د» tile springs in, «دالة» blurs in, then «رياضيات البكالوريا، درس صغير كل يوم». A circle of the pastel world opens from the logo |
| 3.2 – 7.2 | Promise | «كل رياضيات البكالوريا / في **تطبيق واحد**», words blurring in one by one, with floating KaTeX chips (f(x), eˣ, ln x, uₙ₊₁ = q·uₙ, ∫, lim, f′(x), z = a + ib) |
| 7.0 – 11.0 | Your stream | The onboarding picker «أهلًا بك! لنخصص مسارك» with رياضيات، تقني رياضي، علوم تجريبية، تسيير واقتصاد. A tap selects «علوم تجريبية». «دروس على حساب **شعبتك**» |
| 11.0 – 14.2 | Daily lesson | The phone flies in with the real chapters screen. A tap on «ابدأ» of البرهان بالتراجع. «درس صغير / **كل يوم**», «الدروس تُفتح بالترتيب، خطوة بخطوة» |
| 14.2 – 17.4 | Explanation | The lesson screen slides in, its worked example lifts out of the phone with a shine. «شرح **بسيط**», «ومثال محلول في كل درس» |
| 17.4 – 23.5 | Quiz + correction | The quiz screen. Three pieces lift out: the wrong answer «هنا غلطت ✕», the right one «الإجابة الصحيحة ✓», the explanation «علاش؟». «تجاوب، وتعرف / **وين غلطت وعلاش**» |
| 23.5 – 29.0 | Weak points | The weak-points screen. Lifted: «الدوال العددية 33 %» (نقطة ضعفك), then the two lessons of «خطة اليوم», and a tap on «ابدأ». «تكتشف **نقاط ضعفك**», «وخطة مراجعة لليوم على حساب إجاباتك» |
| 29.0 – 35.0 | BAC simulation | The simulations screen slides in. The 2022, 2023 and 2024 papers lift out (2024 in front, «موضوع رسمي ✓»), a timer «المدة الرسمية 03:30:00» runs, then the score ring 0 → 16/20 «نتيجة قويّة» and the per-exercise breakdown. «**محاكاة البكالوريا**», «مواضيع رسمية بالمدة الرسمية، ونتيجتك بالنقاط» |
| 34.7 – 37.6 | Transition | The phone flies out and a four-point star sweeps in: «وتبقى **متحفّز** / كل يوم» |
| 37.6 – 41.8 | Motivation | The headline moves up. A streak card counts to 🔥 12 «يوماً متتالية», with an orbit: +30 XP، 5 قلوب، تجميد السلسلة، المستوى 5، المتصدّرون |
| 41.8 – 45.7 | Daily challenge | «كل يوم، **تحدٍّ جديد**». The home challenge card: «تحدٍّ يومي» «صعب», «سؤال بكالوريا حقيقي — هل تستطيع حله؟», سؤال واحد صعب · 10 دقائق فقط · محاولة واحدة, «ابدأ التحدي» (tapped, the 10:00 ring starts), +30 XP, «يُحتسب في لوحة الصدارة الأسبوعية» glows |
| 45.5 – 52.0 | Leaderboard | The phone returns with the leaderboard (هذا الأسبوع): the podium rises, rows cascade, «أنت» gains XP (760 → 880) and climbs from 6th to 4th, pill «تقدّمت إلى المرتبة 4». «نافس / **زملاءك**», «في المتصدّرين كل أسبوع» |
| 51.7 – 53.7 | Lesson passed | A card «أحسنت! نجحت في الدرس», «سلسلتك: 12 يوماً» |
| 53.4 – 56.7 | Share | The 9:16 progress card (رحلتي نحو البكالوريا, 🔥 12, 1003 نقطة, 18 دروس, المستوى 5) flies in. «مشاركة» is tapped and ستوري · واتساب · تيليغرام fly out. «شارك / **تقدّمك**», «صورة جاهزة للستوري وواتساب وتيليغرام» |
| 56.6 – 63.2 | End card | A blurred blue orb with rings sharpens into the «د» tile, «دالة» opens beside it, the tagline, then the **app footer** (logo, «هبط تطبيق **دالة** باش تتهنى من الرياضيات فالباك» with «دالة» in cyan, GET IT ON Google Play) on a blue bar, a «مجاناً» sticker, and «على iPhone من المتصفح: dalla-dz.netlify.app» |

In `index.html`, scenes G–J (transition to share) were first written 6.2 s earlier and the end card 7.3 s later; `renderAt` shifts them (`OG`, `ON`), so their code keeps its original times.

## Claims check (Dec 21, against Supabase and the app code)

- **Streams:** the four in the picker are the app's own names (`stream_*_short`) for the four streams with `active_for_math_app = true` (`bac_streams`). The app has 54 lessons for رياضيات / تقني رياضي (`math_tech`), 39 for علوم تجريبية and 42 for تسيير واقتصاد. The video gives no lesson count, so it stays true as content grows.
- **Lessons open in order**, and passing one opens the next (migrations 0095–0098). ✔
- **Quiz correction:** the real quiz screen with its «إجابة خاطئة» panel and the right answer. ✔
- **Weak points and «خطة اليوم»:** the real screen (33 % on الدوال العددية over 15 answers). ✔
- **BAC simulation:** the official 2022–2024 papers for علوم تجريبية, 3 h 30 min each, as on the real screen. ✔ The score 16/20: 2.75 + 1.75 + 4.5 + 7 = 16, and the ring is 80 %. ✔ In the app it needs a subscription; the owner chose to show it as a feature without naming دالة+.
- **Streak, hearts, freeze, XP, levels:** 5 hearts (`home_hearts_tip_title`), one free freeze a week (migration 0106), level 5 at about 1,003 XP as on the real home screen. ✔
- **Daily challenge:** every text comes from `home_challenge_*` and `challenge_rule_*`: +30 XP, one hard question, 10 minutes, one attempt, counted in the weekly leaderboard. ✔
- **Leaderboard:** «هذا الأسبوع / كل الأوقات», the podium and the rows as in `leaderboard_podium.dart` and `leaderboard_colors.dart`. The names and XP are **examples**, not real learners.
- **Share card:** the layout and strings of `progress_share_card.dart` (`share_card_*`). The numbers are an example.
- **No prices** are shown.
- **«مجاناً»:** the app is free to download and to learn with.
- **iPhone:** the web version at dalla-dz.netlify.app (`docs/web_version.md` in the app repo).

## Post package

### YouTube (and the Google Play promo video)
- **Title:** دالة: تطبيق رياضيات البكالوريا 📚 درس صغير كل يوم، تصحيح الأخطاء ومحاكاة الباك
- **Description:**
  دالة تطبيق جزائري لرياضيات البكالوريا: درس صغير كل يوم على حساب شعبتك، تمارين بعد كل درس وتعرف وين غلطت وعلاش، نقاط ضعفك وخطة مراجعة لليوم، محاكاة البكالوريا بمواضيع رسمية بالمدة الرسمية، تحدٍّ يومي بسؤال بكالوريا حقيقي، والمتصدّرين كل أسبوع.
  📲 حمّلها مجاناً من Google Play: https://play.google.com/store/apps/details?id=com.zad.bac_math&referrer=utm_source%3Dyoutube%26utm_medium%3Dvideo%26utm_campaign%3Dpromo_wide
  🍏 على iPhone من المتصفح: https://dalla-dz.netlify.app
  #bac2027 #الباك #رياضيات #bacalgerie #دالة
- **Thumbnail:** `thumbnail.jpg` (the promise frame at 5.2 s: «كل رياضيات البكالوريا في تطبيق واحد» with the math chips).
- **For Google Play:** upload it to YouTube as public or unlisted, with ads off and embedding allowed. Then paste the link in Play Console → Store presence → Main store listing → Video.

### Facebook / Instagram / TikTok (landscape post)
- **When:** 17:00–20:00 Algeria time, not on a day with another reel, and at least 6 h after the previous post.
- **Caption:** كل رياضيات البكالوريا في تطبيق واحد 📚 درس صغير كل يوم، تعرف وين غلطت وعلاش، نقاط ضعفك، محاكاة البكالوريا بالمدة الرسمية، تحدٍّ يومي والمتصدّرين 🎯 اكتب «دالة» ونبعثلك التطبيق مجاناً 📲
  #bac2027 #الباك #رياضيات #bacalgerie #دالة
- **Pinned comment:** اكتب «دالة» 👇 ونبعثلك التطبيق مجاناً 📲 وقولنا: واش أكثر حاجة تحتاجها فالرياضيات؟ الدروس، التمارين ولا محاكاة الباك؟
- **Reply templates:**
  - «دالة»: «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو 📲»
  - «كاين على الآيفون؟»: «إيه، من المتصفح: dalla-dz.netlify.app ← Partager ← Sur l'écran d'accueil 🍏»
  - A feature question: answer it, and say the second of the video where the feature shows.
- **No quiz, so no 24 h answer reveal.**
- **Story (within 30 min):** share the post with a link sticker to Google Play (the same link with `utm_source%3Dinstagram_story`), and add it to the «التطبيق» highlight.

### 48-hour scorecard
| Metric | Target |
|---|---|
| YouTube: average view duration | ≥ 30 s (about half the video) |
| YouTube: clicks on the Play link (description) | ≥ 2 % of views |
| Facebook/Instagram: saves / reach and shares / reach | ≥ 3.5 % each |
| Keyword comments «دالة» | ≥ 20 |
| Play Console: installs from the campaign `promo_wide` (Acquisition reports) | log it |

Log the result in `docs/instagram-insights-2026-12.md`.

## Checks before rendering (done)

- The footer and header grep from `CLAUDE.md` on `reels/19-promo-wide/` finds nothing.
- The end card uses the app footer (`templates/quiz-footer.html`), on a blue bar so the cyan «دالة» reads on the light background.
- Preview frames of the second cut checked at 28.6–62.9 s.

## Render

```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/19-promo-wide/index.html renders/19-promo-wide_63s.mp4 30
```

The scene sets `window.SIZE = { w: 1920, h: 1080 }`, so `render.js` renders it landscape.
