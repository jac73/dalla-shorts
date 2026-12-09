# Session notes: building dalla-shorts

## Goal
Make short, high-retention math reels for Algerian BAC students (Instagram, TikTok, Shorts), in the style of the reference creator @ramzi_buildz. Grow this into a **Claude skill or tool** where you type a topic and get a finished reel.

## What happened

1. **Tried to read the Instagram account directly.** It was blocked: Instagram's API and profile pages refuse automated reading or need a login.
2. **Read the creator's site** (`ramzi-buildz.netlify.app`), after allowing that host in the cloud environment's network settings. It sells a guide and AI "skills". Its 7 sample videos (12-second previews embedded in the page) showed the style. See [`ramzi-buildz-analysis.md`](ramzi-buildz-analysis.md).
3. **Analysed 5 downloaded reels** frame by frame: hooks, scene changes, captions and endings.
   - The audio couldn't be transcribed, because the Whisper model download from huggingface.co is blocked by the environment's network rules.
   - The captions are burned into the video, so the spoken text could still be read from the frames.
4. **Built reel 01 (الدالة الأسية, 30s)** as an HTML scene, plus a deterministic renderer: 900 frames rendered in about 70 seconds.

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
- **Header strip:** only in reels 01–03. From the next reel on there is no top banner, just the progress bar (see `CLAUDE.md`).
- **Footer on the last card (every reel except 01):** the logo, «هبط تطبيق دالة باش تتهنى من الرياضيات فالباك», and a Google Play badge, from [`templates/quiz-footer.html`](../templates/quiz-footer.html). The old «تابع دالة باش تفهم الباك» line is retired. See `CLAUDE.md`.

## Decisions
- **Template A ("one world that grows")** is the default for lessons. It has no hard cuts, and the plane, curve and counters evolve continuously.
- **Look:** navy (`#0b1626`), with cyan (`#38d6ff`) and yellow (`#ffd23f`) accents. The font is Cairo 700/900 and the math is KaTeX. A thin progress bar runs along the top (reels 01–03 also have a header strip; new reels do not).
- **Captions:** a phrase is revealed word by word with a pop, and keywords are coloured. This is readable even with the sound off, and it stays compatible with a voiceover later.
- **Story beats for every reel:** a relatable hook, a doubling or problem chain, the formal math, one key property, the limit or behaviour, then a Bac quiz that asks for comments.
- **Voice:** none yet. Reel 01 ships with captions and sound effects, plus a timed voiceover script (`reels/01-exp/script.md`), so you can record over it in CapCut.

## Reel 01 at a glance
- The hook: a sheet folded 42 times reaches the Moon. Checked: 0.1 mm × 2⁴² ≈ 439,805 km, more than the Earth–Moon distance of ≈ 384,400 km.
- Then: the curve eˣ, (eˣ)′ = eˣ shown with a tangent line, lim eˣ = 0 as x→−∞ with the asymptote y = 0, and eˣ > 0.
- The quiz: lim x·eˣ as x→−∞ = ? (answer: 0, because exponentials beat powers).

## Known limits / environment notes
- **Speech-to-text** works without Hugging Face: `tools/align.py` downloads Whisper from the sherpa-onnx GitHub releases.
- **AI voice:** Google AI Studio (Gemini TTS) needs an API key for `generativelanguage.googleapis.com`.
- Sound is synthesised (pop, tick, whoosh, ding). Add trending music inside Instagram or TikTok.

## Reel 02 at a glance (session 2)
- **The voice came first:** a 101s Darija voiceover (`reels/02-suites/voice.flac`), and the scene was built to its timing.
- **Hugging Face was avoided:** speech segments came from ffmpeg `silencedetect` (about 40 pauses), then Whisper small (int8) through **sherpa-onnx**. Both the model, from the k2-fsa GitHub releases, and the package, from PyPI, are reachable from the cloud environment. This is now `tools/align.py`.
  - A duration-only guess (matching phrase lengths to the pauses) got several formula segments wrong. The TTS reads math slower than prose, so transcribing each segment was needed.
  - sherpa-onnx's Whisper stops at 6 tokens/s by default, which cut off the ends of phrases. The tool raises the limit to 25.
- **One world that grows:** an exam sheet (the hook), then the bars 1, 2, 4, 8, 16, 2ⁿ (Q1). The bars morph into dominoes (Q2: uₙ ∈ ℕ) and the dominoes are reused for the three steps of induction (Q3), which end in a full cascade.
- **Renderer:** `window.VOICE` and `window.SFX_GAIN` mix in the voice, with loudness normalised to −14 LUFS. The frame folder now uses the system temp directory, where it used to be a fixed session path.

## Roadmap
1. **Voice sync:** ~~your phone recording → Whisper timestamps~~ done as `tools/align.py` (segment-level). Next: word-level timestamps, so that captions land on every word exactly.
2. **Reusable scene kit** (`lib/`): axes, curve plotter, tangent, asymptote, limit point, counter pills, KaTeX cards, quiz card, caption engine.
3. **More reels:** الاشتقاقية (secant → tangent), الاستمرارية (holes and jumps), المتتاليات (convergence), اللوغاريتم (the mirror of eˣ), TVI.
4. **Claude skill:** «اعمل ريل على …» → a script in Darija → a scene → a render → the MP4, a caption and a pinned comment.
5. **Branding:** done for reel 01 (header and quiz footer). Next: a cover frame for the Instagram grid, and a brand-blue "grid paper" light theme option.

## Reel 04 at a glance (session 3)
- **Topic:** h(x) = f(−x). The point A(2;3) on (C_f) goes to (−2;3) on (C_h): the minus sign is inside f, so only the abscissa changes. In general (a;b) → (−a;b), so (C_h) is the reflection of (C_f) about the y-axis. The quiz: the image of B(4;−1) (answer (−4;−1)).
- **Numbered 04**, not 03: a `reels/03-geo` already exists on another branch, and `CLAUDE.md` says 01–03 predate the no-header rule.
- **First reel with no header strip:** only the progress bar, and the captions start at the top.
- **One world that grows:** one plane all along. The candidates appear as dashed rings, the right one turns into A′, sample points hop across, then a copy of (C_f) flips over the y-axis onto them. At the end the plane shrinks to the top to make room for the quiz card.
- **Caption fix:** the caption engine copied from reel 02 read each chunk's start before it was computed. So a phrase split with `|` showed its first half until the whole segment ended, and the second half never appeared. Reel 04 computes the starts in a first pass. Reel 02 still has the bug and needs a re-render to get the fix.

