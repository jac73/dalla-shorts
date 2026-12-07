# Reference analysis: @ramzi_buildz

Reference creator: Instagram **@ramzi_buildz**, TikTok **@ramzibuild**, site `ramzi-buildz.netlify.app`.
This file holds notes only. None of his videos or frames are stored in this repo.

## 1. What the site sells

- **"RAMZI STUDIO"**, a guide to making faceless explainer videos with AI. Its pitch: «صوتك يدخل… فيديو جاهز يخرج» (your voice goes in, a finished video comes out), with no filming and no editing.
- **Price:** 5,000 DA (BaridiMob or CCP), or $20 (USDT or RedotPay) from abroad. You order by direct message.
- **What you get:** an interactive guide, 6 script prompts for 6 niches, **5 downloadable "skills"**, and a private Telegram channel.
- **Claimed results** (from zero, no ads, about 40 days): 39M+ views. Instagram: 28.9M views and 131K followers. TikTok: 10.7M views, 76.2K followers and 431.8K likes.
- **Stated tools:**
  - Analysis and video building: **Gemini Pro**, with **Claude Pro** as the alternative.
  - Voice: **Google AI Studio** TTS, which is free, with ElevenLabs as the paid alternative.
  - Script: the free tier of **ChatGPT**.
- The FAQ says it works from a phone, on any topic and in any language or dialect.

**Inference (not stated on the site):** the visuals are **AI-generated HTML/CSS/SVG animations** recorded to MP4. Browser text-selection highlights are visible in one of the sample videos. That's the approach this repo uses.

## 2. Analysis of five reels

| # | Topic | Length | Template | Scene changes |
|---|---|---|---|---|
| 1 | What a café really earns (3,000 DA × 300 cups) | 1:55 | A | 0 hard cuts |
| 2 | Home heating: fire → chimney → مازوت stove → gas with a safety device | 1:41 | A | 0 |
| 3 | Taxiphone booths in the 2000s | 1:07 | B | 23 |
| 4 | Water: tank → pump → float valve → water tower | 1:30 | A | 0 |
| 5 | Cyber cafés in the 2000s | 1:05 | B | 36 |

All five are 720×1280 at 30 fps, with a Darija voiceover and no talking head.

### Template A: "one world that grows"
- A single illustrated scene that is never cut. The camera zooms and pans, objects get added, and a house becomes a neighbourhood.
- **One big caption word at the top**, synced to the voice.
- Animated data cards and counters (3,000 × 300 = 900,000 → 11.7M a month), bars and charts.

### Template B: "cartoon story"
- Flat cartoon characters fill the top two-thirds.
- The bottom third is a dark navy caption bar showing 2–4 words at a time, with the key word in a yellow or red badge.
- The scene changes every 2–3 seconds.

### The writing formula
1. **Open on a relatable scene with a built-in question.** A familiar Algerian place, never a title card.
2. **Problem → solution chains.** Each step fixes the problem the previous one created (smoke → chimney → ash → stove → danger → safety device). People watch to the end to see the final solution.
3. **Animate the numbers.** Don't just say them.
4. **End with a request for comments.** A question («دخلت للطاكسيفون؟») or a mini quiz with chips (30 / 50 / 80 / 100 دج) and «قولنا في الكومنتار».

### The edu sample (from his site)
«درس الأمن الكهربائي» for BEM 4AM: a phone voice recording turned into an animated lesson.
- A navy background with cyan highlights.
- A header strip with the teacher's name and the level badge.
- Hook questions, a diagram card, and a caption with key words highlighted.

This was the closest match to our use case, and it set our visual base.

## 3. How this maps to BAC math

Template A becomes **one coordinate plane that grows** as you explain:
- **الدالة الأسية / اللوغاريتمية:** the curve is drawn live, the point runs to ±∞, the asymptote lights up, and ln x appears as the mirror of eˣ.
- **الاشتقاقية:** a secant line turns into the tangent, with a live slope counter.
- **الاستمرارية:** a hole and a jump in the curve, with limits closing in from the left and right.
- **المتتاليات:** terms appear as dots, and a convergence bar fills up.
- **مبرهنة القيم المتوسطة:** the curve is forced to cross the axis.

Template B is for hooks such as «الخطأ لي يطيّحك 3 نقاط في الباك».

Every reel ends with a Bac-style quiz: «جاوب في الكومنتار 👇».
