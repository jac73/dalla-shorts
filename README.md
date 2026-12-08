# dalla-shorts: دالة

<img src="assets/logo.jpg" width="96" alt="دالة logo">

**دالة** · [dalla.rf.gd](http://dalla.rf.gd)

Animated 9:16 math reels for Algerian **BAC 3AS** students:
الدوال العددية، الاشتقاقية، الاستمرارية، الدالة الأسية واللوغاريتمية، المتتاليات…

Each reel is a **single HTML scene** driven by a timeline function `renderAt(t)`. A small renderer opens the scene in headless Chromium, captures every frame, adds sound effects and encodes a 1080×1920 MP4. You don't need to film or edit anything.

![style](https://img.shields.io/badge/format-1080×1920%2030fps-0b1626) ![lang](https://img.shields.io/badge/captions-Darija%20%2F%20Arabic-38d6ff)

## Reels

| # | Topic | Length | Scene | Video | Script |
|---|---|---|---|---|---|
| 01 | الدالة الأسية: from 42 paper folds to the Moon, then eˣ, its derivative, its limit at −∞ and a quiz | 30s | [`reels/01-exp`](reels/01-exp/index.html) | [`renders/01-exp_30s.mp4`](renders/01-exp_30s.mp4) | [`script.md`](reels/01-exp/script.md) |
| 02 | المتتالية الحسابية: 5, 8, 11, 14… the common difference r, uₙ₊₁ = uₙ + r, uₙ = u₀ + n·r, u₂₀ = 65, the sign of r, and a quiz. **With a real voiceover**, word-synced | 93.5s | [`reels/02-arith`](reels/02-arith/index.html) | [`renders/02-arith_93s.mp4`](renders/02-arith_93s.mp4) | [`script.md`](reels/02-arith/script.md) |
| 03 | المتتالية الهندسية: money that doubles every day, then 2, 6, 18, 54… the ratio q, uₙ₊₁ = q·uₙ, uₙ = u₀·qⁿ, u₃ = 54, arithmetic vs geometric, and a quiz. Voiceover, word-synced, new Google Play footer | 98s | [`reels/03-geo`](reels/03-geo/index.html) | [`renders/03-geo_98s.mp4`](renders/03-geo_98s.mp4) | [`script.md`](reels/03-geo/script.md) |

## Quick start

```bash
npm install
```

```bash
npm run render:exp
```

To render any scene: `node render.js <scene.html> <out.mp4> [fps]`

To check a few frames quickly: `node render.js <scene.html> <out_prefix> --preview 2,10.5,22`

To preview a scene live, open its `index.html` in a browser (it loops in real time).

You need Node 18+, ffmpeg on your PATH, and a Chromium for Playwright: run `npx playwright install chromium`, or set `CHROMIUM_PATH=/path/to/chrome` to use one you already have.

## How a scene works

- **`BEATS`**: the script. Each beat has a start and end time and a list of caption words. A word prefixed `[k]` is shown in yellow; `[c]` is shown in cyan. Words appear one by one, timed across each beat.
- **`renderAt(t)`**: draws the world on a `<canvas>` (desk, paper, sky, graph, tangent, asymptote). It also moves the DOM layers: KaTeX formula cards, counters, the quiz card.
- **`window.SFX`**: a list of sound cues (`pop`, `tick`, `whoosh`, `ding`). The renderer synthesises them with ffmpeg, so no audio assets are needed.
- **`window.VOICE`** (optional): `{ src: 'voice.wav', t: 0, db: 0, sfxDb: -4 }`. The renderer mixes the voiceover in, plays the SFX quieter under it, and loudness-normalises the result to −14 LUFS.
- Everything is a pure function of `t`, so rendering is deterministic and every frame is exact.

### Syncing to a voiceover (the fast path, about 2.5 minutes)
1. Copy the recording next to the scene as `voice.wav`.
2. Run `python3 tools/transcribe.py reels/NN-x/voice.wav`. It writes `voice.words.json` (word, start, end) and prints the transcript with segment times. It already uses the settings that work in this environment, so don't try other models or download options.
3. Copy the latest scene with a voiceover (for example `reels/03-geo/index.html`), then put the word times into `CAPS` and the animation cues. Write the caption words from the script, not Whisper's spelling. Whisper only gives the timing.
4. Check about 18 frames as one contact sheet with `--preview`, fix what's wrong, then render once.

## Docs

- [`docs/session-notes.md`](docs/session-notes.md): the goal, the process, the decisions, and the roadmap
- [`docs/ramzi-buildz-analysis.md`](docs/ramzi-buildz-analysis.md): analysis of the reference creator's style, which our template follows
