# Session notes: building dalla-shorts

## Goal
Make short, high-retention math reels for Algerian BAC students (Instagram, TikTok, Shorts), in the style of the reference creator @ramzi_buildz. Grow this into a **Claude skill or tool** where you type a topic and get a finished reel.

## What happened

1. **Tried to read the Instagram account directly.** It was blocked: Instagram's API and profile pages refuse automated reading or need a login.
2. **Read the creator's site** (`ramzi-buildz.netlify.app`), after allowing that host in the cloud environment's network settings. It sells a guide and AI "skills". Its 7 sample videos (12-second previews embedded in the page) showed the style. See [`ramzi-buildz-analysis.md`](ramzi-buildz-analysis.md).
3. **Analysed 5 downloaded reels** frame by frame: hooks, scene changes, captions and endings.
   - The audio couldn't be transcribed, because the Whisper model download from huggingface.co is blocked by the environment's network rules.
   - The captions are burned into the video, so the spoken text could still be read from the frames.
4. **Built reel 01 (الدالة الأسية)** as an HTML scene, plus a deterministic renderer: 900 frames rendered in about 70 seconds.

## Pipeline (what's in this repo)

```
script (BEATS + captions)  ─┐
canvas world + KaTeX cards  ├─► reels/NN-topic/index.html ── renderAt(t)
SFX cue list               ─┘                │
                                             ▼
                           render.js (Playwright: one screenshot per frame)
                                             │
                     ffmpeg: frames + synthesized SFX ──► renders/NN.mp4 (1080×1920, 30fps)
```

## Brand
- **Name:** دالة (Dalla). **Website:** dalla.rf.gd
- **Logo:** a blue «د» on grid paper (`assets/logo.jpg`). The brand blue is `#0945A5`.
- **Reel 01:** the logo, «دالة» and dalla.rf.gd in the header strip, and a «تابع دالة باش تفهم الباك» footer under the quiz card.
- **From reel 02 on:** no top banner (no header strip). The quiz footer reads «تابع دالة باش تطلع الرياضيات فالباك». See `CLAUDE.md`.

## Decisions
- **Template A ("one world that grows")** is the default for lessons. It has no hard cuts, and the plane, curve and counters evolve continuously.
- **Look:** navy (`#0b1626`), with cyan (`#38d6ff`) and yellow (`#ffd23f`) accents. The font is Cairo 700/900 and the math is KaTeX. A header strip shows «الدالة الأسية | BAC 3AS» and a progress bar.
- **Captions:** a phrase is revealed word by word with a pop, and keywords are coloured. This is readable even with the sound off, and it stays compatible with a voiceover later.
- **Story beats for every reel:** a relatable hook, a doubling or problem chain, the formal math, one key property, the limit or behaviour, then a Bac quiz that asks for comments.
- **Voice:** a Darija voiceover (`reels/01-exp/voice.mp3`, 33.7s) was added to reel 01. The animation was stretched to the voice (30s → 34.5s) with a time-warp table, and the captions use the voice's real word times. Sound effects are ducked under the voice.

## Reel 01 at a glance
- The hook: a sheet folded 42 times reaches the Moon. Checked: 0.1 mm × 2⁴² ≈ 439,805 km, more than the Earth–Moon distance of ≈ 384,400 km.
- Then: the curve eˣ, (eˣ)′ = eˣ shown with a tangent line, lim eˣ = 0 as x→−∞ with the asymptote y = 0, and eˣ > 0.
- The quiz: lim x·eˣ as x→−∞ = ? (answer: 0, because exponentials beat powers).

## Known limits / environment notes
- **Speech-to-text** (`tools/voice_timing.py`) needs the Whisper model from huggingface.co. In the cloud environment this needed these hosts allowed: `huggingface.co`, `us.aws.cdn.hf.co` (and `HF_HUB_DISABLE_XET=1`). The model is then cached.
- **AI voice:** Google AI Studio (Gemini TTS) needs an API key for `generativelanguage.googleapis.com`.
- Sound is synthesised (pop, tick, whoosh, ding). Add trending music inside Instagram or TikTok.

## Roadmap
1. **Voice sync:** done by hand for reel 01 (`tools/voice_timing.py` gives the word times). Next: fill `BEATS` timings in automatically.
2. **Reusable scene kit** (`lib/`): axes, curve plotter, tangent, asymptote, limit point, counter pills, KaTeX cards, quiz card, caption engine.
3. **More reels:** الاشتقاقية (secant → tangent), الاستمرارية (holes and jumps), المتتاليات (convergence), اللوغاريتم (the mirror of eˣ), TVI.
4. **Claude skill:** «اعمل ريل على …» → a script in Darija → a scene → a render → the MP4, a caption and a pinned comment.
5. **Branding:** done for reel 01 (header and quiz footer). Next: a cover frame for the Instagram grid, and a brand-blue "grid paper" light theme option.

## Voiceover sync for reel 01 (what was done)
1. Transcribed `voice.mp3` with Whisper (word timestamps) and detected pauses with ffmpeg `silencedetect`.
2. Snapped each word's start to where speech resumes after a pause, and matched the transcript to the script's caption words.
3. Because the voice (33.7s) was longer than the 30s animation, added a time-warp table `ANCH` and moved the animation's key moments onto the voice: the building on «عمارة», the Moon on «للقمر», the tangent on «المشتقة», the limit on «وكي x تروح…», the quiz on «سؤال الباك».
4. `render.js` mixes the voice with the (ducked) sound effects.
