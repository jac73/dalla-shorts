# Reel 21: دالة, the 16:9 app promo for app 1.7.0 (63 s, the owner's voice)

Reel 19 re-cut to match the app as it is in **1.7.0** (Dec 27). It replaces 19 everywhere (YouTube, Google Play listing). Same look, same voice recording, same length.

`renders/21-promo-wide_63s.mp4`, 1920×1080, 30 fps. The 8 Google Play screenshots in the same style: `store/google-play-1.7.0/`.

## What changed from reel 19

| Part | Reel 19 | Now |
|---|---|---|
| Phone | iPhone-style | Android, with the real 1.7.0 screens |
| Stream picker | letters | the app's icons and «الأكثر اختيارًا» |
| Chapters, quiz, weak points | screens from before the redesign | the new ones |
| Lesson | text only | the lesson's **video** playing, then the worked example |
| BAC simulation | papers 2022–2024, score ring | the new exam tab: papers up to **2026**, the clock, **marking step by step**, the report 16/20 by exercise, then **«علامتك المتوقعة»** and the points left by theme |
| Daily challenge | a scene and a voice line | removed: hidden from the app since Dec 26 |
| Leaderboard, share card | rebuilt in HTML | the real screens |

## Voice

`voice.flac` is the recording of Dec 21 (`reels/19-promo-wide/voice.flac`), cut:
- line 11 («وكل يوم تحدّي جديد…») is removed;
- 1.3 s of pause after «بالمدة الرسمية» (the marking) and 3.4 s after «على عشرين» (the expected mark). Those moments only have sound effects.

| # | Video time | Line |
|---|---|---|
| 1 | 0.4 | دالة… رياضيات الباك، درس صغير كل يوم. |
| 2 | 4.74 | كل واش تحتاجو فالرياضيات تاع الباك، في تطبيق واحد. |
| 3 | 8.30 | تختار شعبتك، وتلقى الدروس على حسابها. |
| 4 | 11.50 | كل يوم درس صغير، بالترتيب، خطوة بخطوة. |
| 5 | 15.37 | بشرح بسيط، ومثال محلول في كل درس. |
| 6 | 18.94 | من بعد تجاوب على الأسئلة، وكي تغلط… تعرف وين غلطت وعلاش. |
| 7 | 24.15 | دالة تكتشف نقاط ضعفك، وتعطيك خطة مراجعة لليوم. |
| 8 | 29.60 | وتجوّز مواضيع الباك الرسمية بالمدة الرسمية، *(pause)* وتشوف نتيجتك على عشرين. |
| – | 36.1–40.1 | *(optional line to record: «وتعرف علامتك المتوقعة في الباك، ووين تربح أكثر.»)* |
| 9 | 40.20 | وباش تبقى متحفّز كل يوم: |
| 10 | 42.28 | تبني سلسلتك يوم بعد يوم، تجمع النقاط وتطلع فالمستوى. |
| 12 | 47.52 | وتنافس زملاءك فالمتصدّرين كل أسبوع… وتشوف روحك تطلع. |
| 13 | 52.03 | وكي تنجح فدرس، شارك تقدّمك مع صحابك. |
| 14 | 55.89 | هبط تطبيق دالة، باش تتهنى من الرياضيات فالباك. |
| 15 | 59.48 | مجاناً على Google Play. |

`KN` in `index.html` ties each scene to its line. No music: add a quiet track when posting (YouTube Audio Library for YouTube / Google Play).

## How the screens were made

The unchanged 1.7.0 app (web build of `1d09ed1`) was run against a local copy of the published content, with an **invented learner**: «أمين», علوم تجريبية, 12-day streak, 1480 XP, 10 lessons. The learner sat the 2026 paper (topic 1) in the app and was marked step by step: 16/20. The app itself then worked out the expected mark (14.5, +1.5). Only the phone's status bar and frame are drawn around it. No real learner appears.

## Claims check (Dec 27, against the app and the published content)

- Papers for علوم تجريبية run from 2018 to 2026, 3 h 30 each. ✔
- 16/20 = 3.5 + 3 + 4 + 5.5, as in the report's breakdown. ✔
- u_n = 4 − 3×(2/5)^n: 1, 2.8, 3.52, 3.81, limit 4 (lesson video). ✔ 2ⁿ ≥ n + 1 by induction (worked example). ✔
- «فيديو قصير، ومثال محلول»: some lessons have a video, not all. The video never says "in every lesson" about videos. ✔
- The exam tab needs the subscription except one exercise per stream; as in reel 19, the video names neither the subscription nor a price.
- «مجاناً»: the app is free to download and to learn with. ✔
- Leaderboard names and points are examples.

## Post package

**Publish it together with 1.7.0 on Google Play**, not before: it shows screens that 1.5.1 doesn't have.

### YouTube, then Google Play
- **Title:** دالة: تطبيق رياضيات البكالوريا 📚 شرح بالفيديو، تصحيح خطوة بخطوة وعلامتك المتوقعة في الباك
- **Description:**
  دالة تطبيق جزائري لرياضيات البكالوريا: درس صغير كل يوم على حساب شعبتك، شرح بسيط ومثال محلول، تمارين تعرف فيها وين غلطت وعلاش، نقاط ضعفك وخطة مراجعة لليوم، محاكاة البكالوريا بمواضيع رسمية حتى 2026 بالمدة الرسمية، تصحّح ورقتك خطوة بخطوة وتعرف علامتك المتوقعة في الباك.
  📲 حمّلها من Google Play: https://play.google.com/store/apps/details?id=com.zad.bac_math
  🍏 على iPhone من المتصفح: https://dalla-dz.netlify.app
  #bac2027 #الباك #رياضيات #bacalgerie #دالة
- **Thumbnail:** `thumbnail.jpg`.
- **Google Play:** YouTube video public or unlisted, ads off, embedding allowed, then Play Console → Store presence → Main store listing → Video. Set reel 19's video to private afterwards.

### Facebook / Instagram / TikTok (landscape)
- **When:** 17:00–20:00 Algeria time, at least 6 h from another reel.
- **Caption:** كل رياضيات البكالوريا في تطبيق واحد 📚 شرح بالفيديو، تصحيح خطوة بخطوة، مواضيع رسمية حتى 2026 وعلامتك المتوقعة في الباك 🎯 اكتب «دالة» ونبعثلك التطبيق 📲
  #bac2027 #الباك #رياضيات #bacalgerie #دالة
- **Pinned comment:** اكتب «دالة» 👇 ونبعثلك التطبيق 📲 وقولنا: شحال تحوس تجيب فالرياضيات؟
- **Replies:** «دالة» → «بعثتلك التطبيق فالخاص 📩 وتلقاه تاني فالبايو 📲». «كاين على الآيفون؟» → «إيه، من المتصفح: dalla-dz.netlify.app ← Partager ← Sur l'écran d'accueil 🍏»
- **No quiz**, so no 24 h answer reveal. **Story** within 30 min, with a link sticker to Google Play.

### 48-hour scorecard
YouTube average view ≥ 30 s; saves / reach and shares / reach ≥ 3.5 % each; «دالة» comments ≥ 20. Log it in `docs/instagram-insights-2026-12.md`.

## Render

```bash
JOBS=4 CHROMIUM_PATH=/opt/pw-browsers/chromium node render.js reels/21-promo-wide/index.html renders/21-promo-wide_63s.mp4 30
```
