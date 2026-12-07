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
| 01 | الدالة الأسية: from 42 paper folds to the Moon, then eˣ, its derivative, its limit at −∞ and a quiz | 34s, with voiceover | [`reels/01-exp`](reels/01-exp/index.html) | [`renders/01-exp.mp4`](renders/01-exp.mp4) | [`script.md`](reels/01-exp/script.md) |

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
- **`window.VOICE`**: optional voiceover file (path relative to the scene). `render.js` mixes it in and ducks the sound effects under it.
- Everything is a pure function of `t`, so rendering is deterministic and every frame is exact.

## Syncing a scene to a voiceover

```bash
pip install faster-whisper numpy
```

```bash
python3 tools/voice_timing.py reels/NN-topic/voice.mp3 > words.json
```

This gives `[[start_seconds, word], …]`, snapped to where speech actually resumes after each pause. Put those times into the scene's `BEATS` (`t` arrays). If the voice is longer than the animation, stretch the animation with the `ANCH` table (old time → real time) instead of speeding up the voice. See `reels/01-exp/index.html`.

## Docs

- [`docs/session-notes.md`](docs/session-notes.md): the goal, the process, the decisions, and the roadmap
- [`docs/ramzi-buildz-analysis.md`](docs/ramzi-buildz-analysis.md): analysis of the reference creator's style, which our template follows
