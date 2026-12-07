# dalla-shorts: rules for making reels

Brand: **دالة** · dalla.rf.gd · logo `assets/logo.jpg` (blue `#0945A5`).

## Rules for every new reel (from reel 02 on)
- **No top banner.** Don't add the header strip (logo, name, topic, BAC badge). The caption starts at the top of the frame.
  - The thin progress bar may stay, at the very top.
- **Footer under the quiz card:** logo + «تابع **دالة** باش تطلع الرياضيات فالباك» + dalla.rf.gd.
  - The exact text is: `تابع دالة باش تطلع الرياضيات فالباك`, with «دالة» highlighted in cyan.
- Reel 01 (`reels/01-exp`) was made before these rules. Leave it as it is unless asked.

## Style (see docs/session-notes.md)
- 1080×1920, 30 fps. Navy `#0b1626`, with cyan `#38d6ff` and yellow `#ffd23f` accents. Cairo 700/900 for text, KaTeX for math.
- Template A, "one world that grows": no hard cuts.
- Darija captions revealed word by word, with keywords tagged `[k]` (yellow) or `[c]` (cyan).
- Every reel follows these beats: a relatable hook, a chain of steps, the math, the key property, then a Bac quiz that asks for comments.
- Check every number and every mathematical claim.
- Each reel ships with `script.md`: a timed voiceover, a pinned-comment answer, and the post caption with hashtags.

## Render
```bash
node render.js reels/NN-topic/index.html renders/NN-topic.mp4 30
```
Set `CHROMIUM_PATH` to use an existing Chromium. Use `--preview t1,t2` to check a few frames before the full render.
