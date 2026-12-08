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
| 02 | الدالة اللوغاريتمية, **with voiceover**: ln as the key that unlocks the exponent, the eˣ/ln machines, the 3 rules on the graph, (ln x)′ = 1/x, the mirror y = x and a quiz | 75s | [`reels/02-ln`](reels/02-ln/index.html) | [`renders/02-ln_75s.mp4`](renders/02-ln_75s.mp4) | [`script.md`](reels/02-ln/script.md) |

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
- **`window.VOICE`** (optional): a voiceover file next to the scene. The renderer mixes it under the SFX (`window.SFX_GAIN` sets the SFX level). To time captions to a voice, get word timestamps with `tools/transcribe.py` (see reel 02).
- Everything is a pure function of `t`, so rendering is deterministic and every frame is exact.

## Docs

- [`docs/session-notes.md`](docs/session-notes.md): the goal, the process, the decisions, and the roadmap
- [`docs/ramzi-buildz-analysis.md`](docs/ramzi-buildz-analysis.md): analysis of the reference creator's style, which our template follows
