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
- **Header strip:** only in reels 01, 02, 03, 11 and 12. From the next reel on there is no top banner, just the progress bar (see `CLAUDE.md`).
- **Footer on the last card (every reel except 01, 11 and 12, which predate it):** the logo, «هبط تطبيق دالة باش تتهنى من الرياضيات فالباك», and a Google Play badge, from [`templates/quiz-footer.html`](../templates/quiz-footer.html). The old «تابع دالة باش تفهم الباك» line is retired. See `CLAUDE.md`.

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

## Reels 12 and 03 at a glance (المتتالية الحسابية / الهندسية)
- Made on their own branch before reel 02 (المتتاليات) reached `main`. Reel 12 was first numbered 02 (`02-arith`); reel 03 (`03-geo`) follows on from it.
- First word-synced voiceovers. Word times came from faster-whisper through `tools/transcribe.py`, which downloads from Hugging Face. That tool isn't in `main`, because Hugging Face doesn't work for this project: use `tools/align.py`. The old script stays on branch `claude/nice-albattani-2b9zbx`.
- Whisper misspells Darija words (for example «زوج دينا نير» for «2 دنانير»), but its word *times* are accurate. Take the text from the script and the times from Whisper.

## Reel 11 at a glance (الدالة اللوغاريتمية, first numbered 02)
- First reel with a real voiceover (72.5 s Darija recording). Word timestamps came from faster-whisper `medium` through `tools/transcribe.py` (Hugging Face). That tool isn't in `main`; use `tools/align.py`.
- Whisper skipped the first 8 s on the full file, so that part was transcribed on its own. Its word starts drift late after pauses, so phrase starts were snapped to `silencedetect` boundaries.
- Captions are phrases with a time per word (`PH` in the scene), instead of words spread evenly over a beat.
- The quiz: ln(e⁵) = ? (answer: 5).

## Reel 04 at a glance (session 3)
- **Topic:** h(x) = f(−x). The point A(2;3) on (C_f) goes to (−2;3) on (C_h): the minus sign is inside f, so only the abscissa changes. In general (a;b) → (−a;b), so (C_h) is the reflection of (C_f) about the y-axis. The quiz: the image of B(4;−1) (answer (−4;−1)).
- **Numbered 04**, not 03: a `reels/03-geo` already exists on another branch, and `CLAUDE.md` says 01–03 predate the no-header rule.
- **First reel with no header strip:** only the progress bar, and the captions start at the top.
- **One world that grows:** one plane all along. The candidates appear as dashed rings, the right one turns into A′, sample points hop across, then a copy of (C_f) flips over the y-axis onto them. At the end the plane shrinks to the top to make room for the quiz card.
- **Caption fix:** the caption engine copied from reel 02 read each chunk's start before it was computed. So a phrase split with `|` showed its first half until the whole segment ended, and the second half never appeared. Reel 04 computes the starts in a first pass. Reel 02 still has the bug and needs a re-render to get the fix.

## Reel 06 at a glance
- **Topic:** the curve of |f(x)|. The voiceover (77s, Darija) came first; `tools/align.py` gave 35 segments.
- **One world that grows:** (C_f) = 0.2(x+3)(x−1)(x−4) on one plane. The parts above the x-axis turn yellow and stay, the parts below turn red and flip up (y = f(x)·cos πp), the x-axis becomes a mirror. Then the cases formula with B(−1;4) (stays) and A(2;−2) → A′(2;2), a replay of the flip, the rule (C_f) ⟹ (C_|f|), and a quiz on an interval where f < 0.
- No header strip, app footer on the quiz card.

## Reel 07 at a glance (قناة التلغرام)
- **A promo, not a lesson:** a 35s Darija voiceover inviting viewers to the Telegram channel. The look is new but on brand: a night sky and chalk line-art that draws itself, in place of the grid.
- **One world that grows:** a chalk classroom (the bell gets a 🚫, «الحصة كملت!» is struck out, the clock turns into ∞). The blackboard morphs into a phone that fills with posts (درس, حل, امتحان, تحدي), then avatars and a group chat. A paper plane lands on the logo («قناة التلغرام»), then a journey curve shows one lone dot joined by the whole group, ending on the CTA card with the app footer.
- **New SFX** in `render.js`: `bell` (a school-bell trill) and `notif` (a two-tone message chime), both synthesised.

## Reel 08 at a glance: the app promo
- **What it is:** a 39.5s promo for the app itself (Google Play, Google Ads, TikTok, Reels), timed to the owner's 37.9s Darija voiceover. Numbered 08 because other branches already use 03 to 07.
- **One world that grows:** «دالة» = a function, so the world is a graph of **مستواك against الوقت**. A pile of chapter cards collapses into it (the hook). The curve rises in class and crashes alone, then a phone carries the real app screens. The phone shrinks into a dot and the curve climbs to «نهار الباك», and the pile comes back so that one card («درس واحد») can be pulled out above an «ابدأ ←» button.
- **The hook, second version:** the first draft (an abstract red tangle and floating formulas) was too weak. Now it is concrete and relatable: the real chapter cards slamming into a tower, a 😰 student, and a hand that can't choose. Frame 0 is mid-action and the captions are bigger for the first 3s. `render.js` gained a `thud` sound (a synthesized low kick) for impacts.
- **Phone camera:** the app screenshots sit inside one phone. A keyframed camera (`CAM`: scale, focus point in screenshot pixels, target point on the frame) zooms onto each feature, and overlays (rings, taps, notes, masks) use screenshot coordinates. Pop-outs that leave the phone (the papers lifting out, the timer, confetti) use `camPt()` to stay glued to the screen.
- **Caption engine fix:** in reel 02 a chunk's end was computed before the next chunk's start existed (`next.a` was undefined). The second half of a `|` split never showed, and the next phrase could be late. Reel 08 computes every start first. Reel 02 still has the bug.
- **Screenshots:** cropped of the status bar and nav bar. The "time used 00:11" card was removed from the result screen (see `reels/08-promo/script.md`).

## Reel 09 at a glance (المعادلات التفاضلية)
- **Voice first again:** a 99.6s Darija voiceover. Whisper small through `tools/align.py` gave the segments, but its Darija was too rough on the math («ي فتح» for y′, «أسعى إكس» for e^{ax}). Running the **same segments through Whisper large-v3** (also from the sherpa-onnx GitHub releases, about 1.7 GB, roughly 25 CPU-minutes on 4 cores) recovered the worked example (f′ = f, f(0) = −3) and the quiz (f′ = 2f, f(0) = 3). `silencedetect` at −30 dB / 0.08s splits the formula segments into words («a» in «aC e^{ax}» is a 0.16s blip).
- **One world that grows:** a Petri dish where each bacterium splits every minute (1 → 128). Its counts become the points (0;1), (1;2), (2;4), (3;8), which lie exactly on Ce^{ax} with C = 1 and a = ln 2. A tangent rides the curve (slope = a × height), the curve fans out into the family Ce^{ax}, and then the plane slides up so the condition f(0) = −3 can pick one curve.
- **No header strip:** only the progress bar, with the captions starting at the top. A caption that is only math is laid out left to right, so «y′ = ay» doesn't come out reversed.
- **Numbering:** other branches already hold reels 03 to 08, so this one is 09.

## Reel 10 at a glance (تمرين الدوال = نفس الأسئلة)
- **An answer to a competitor reel:** they claim the same questions come back every year and show statistics we can't check. We prove it live: all 7 questions solved on one function, f(x) = x − 2 + e⁻ˣ. Every number is checked in `reels/10-fn-scenario/script.md`.
- **Voice first:** the 75.5s recording has 7 questions (no ⑧ المناقشة البيانية) and no spoken CTA, so an on-screen CTA («واش من رقم يحبسك؟» + the ①–⑦ chips + the app footer) holds 3.5s at the end. `tools/align.py` gave 47 segments.
- **One world that grows:** the exam sheet's formula spins like a slot machine while the questions lock 🔒. It lands on f, and the questions fold into a ①–⑦ checklist. The curve is sketched piece by piece (limits, variations), then the asymptote, the shaded position, the tangent, β and α (with a zoom lens on α), then drawn for real. It morphs into another function while the ✓ stay lit, then the real app screens (reused from reel 08).

## Reel 13 at a glance (السينوس والكوسينوس)
- **Voice first:** a 67.5s Darija voiceover; `tools/align.py` gave 35 segments. Whisper small heard «4.93» for the height; Whisper medium on that clip alone heard «يساوي تقريباً 4.33 متر», which is the right value (5 × sin 60° ≈ 4.330).
- **One world that grows:** sin/cos slam in among half-remembered formulas, then a 5 m ladder stands up, leans on a wall at 60°, and its right triangle answers the two questions (yellow height = sin, cyan ground = cos). The foot becomes the centre of a wheel, the ladder its radius; the point spins and a pen traces its height over time into a sine wave (sound, AC current, signals). The world shrinks to the top for a summary card with the app footer.
- The voice ends on «ابعثلو هاذ الفيديو خطركش…» with no quiz, so the last card is a summary + «ابعثها لصاحبك» instead; the pinned comment asks the 30° version of the question.

## Reel 14 at a glance (الاشتقاق والتكامل: علاه نقراوهم؟)
- **Built on reel 10's model**, at the owner's request, because reel 10 gets the most views:
  - a relatable BAC-sheet hook with a red stamp («علاه؟ 🤔»);
  - checklist chips at the top that light up yellow, then turn into a green ✓ (here two: ① ⏱ السرعة في لحظة؟ → الاشتقاق, ② 📏 المسافة كاملة؟ → التكامل);
  - one plane built piece by piece, with cards revealed in parts;
  - a CTA card that ends on the app footer.
- **Voice first:** a 90.1s Darija voiceover. `tools/align.py` gave 42 segments. A second silencedetect pass (−30 dB / 0.06 s), with Whisper small on each sub-phrase, gave word pins («60», «120», «كل فترة», «التكامل»…).
- **One trip, checked numbers:** v(t) = 240t(2−t)((t−1)²+¼) km/h over 2 h.
  - x(t) = −48t⁵+240t⁴−420t³+300t², so x(0,5) = 36 km, v(0,5) = 90 km/h, and the distance is exactly 144 km.
  - The left Riemann sums go 120 → 137,8 → 142,4 → 143,9 for n = 4, 8, 16, 64.
- **One world that grows:**
  1. A top-down road is the position axis, with the car and a speedometer, and a pen traces x(t) (the trace trick of reel 13).
  2. A secant locks into the tangent (90 km/h).
  3. The road shrinks into the speed axis: the 60 km/h rectangle, then the real curve, the rectangles and ∫.
  4. x on top and v below, with one time cursor, for x′ = v and ∫v = Δx.
  5. Three panels (planets, bridges, epidemics), then the CTA: «كومنتي دالة», a typed comment, a reply, and three real app screens from reel 10's `shots/`.
- Colour code: yellow = the rate (speed, derivative, tangent), cyan = the accumulation (distance, area, integral).

## Reel 15 at a glance (المناقشة البيانية)
- **Built on reels 10 and 05**, at the owner's request:
  - from 10: the BAC-sheet hook, the checklist chips (① المجال ② النهايات ③ التغيرات ④ النقاط ⑤ الرسم ⑥ المناقشة), one plane built piece by piece with dashed sketch pieces and yellow arrows, the variation table, cards revealed in parts;
  - from 05: the glowing line y = m with its «m» tag, the green intersection dots, the live counter «عدد الحلول: N» (red 0 / yellow 1 / green 2), the quiz card with ①②③ and the footer.
- **Voice first:** a 113.8s Darija voiceover (user's WAV → FLAC). `tools/align.py`, then a second pass (−30 dB / 0.06 s) with Whisper small on each sub-phrase for the word pins.
- **One function, checked numbers:** f(x) = x²/(x − 1). D_f = ℝ − {1}, (Δ): y = x + 1, x = 1, f′ = x(x − 2)/(x − 1)², max f(0) = 0, min f(2) = 4, (T): y = ¾x + ¼ at A(−1 ; −½). The sweep of y = m shows 2 / 1 / 0 / 1 / 2 solutions at m = −2, 0, 2, 4, 6.
- **The x² test:** the card morphs x²/(x − 1) → x², the view zooms, and the three cases fill a summary card. Then «لاحظ!»: the algebra x² = m ⇒ x = ±√m is struck through, «غير المنحنى ✓».
- **Quiz:** a minimum of 3, m < 3 → answer ① (no solution). The quiz graph q(x) = 3 + ½(x − 1)²e^{(x − 1)/4} makes the minimum global.

## All reels in `main` (session 10)
- Each Claude session had worked on its own branch, and only reels 01 and 02 had been merged, so `main` showed 2 reels out of 12. All the reel branches were merged into `main`. Each reel's folder and video are exactly as they were on its branch.
- Three reels were numbered 02. The one already in `main` (المتتاليات) kept 02, `02-ln` became **11** and `02-arith` became **12** (folders, videos and script titles).
- `render.js` keeps every branch's additions: the `bell`, `notif` and `thud` sounds, plus the older voice settings of reels 11, 12 and 03 (`VOICE` as a plain path, `SFX_GAIN` as `'1dB'`, `VOICE.sfxDb`, `VOICE.db`), so any reel can be re-rendered.
- Known issue from the notes of reels 04 and 08: reel 02's caption engine reads a chunk's start before computing it, so the second half of a `|` split never shows. Reel 02 needs that fix and a re-render.

## Roadmap
1. **Voice sync:** ~~your phone recording → Whisper timestamps~~ done as `tools/align.py` (segment-level). Next: word-level timestamps, so that captions land on every word exactly.
2. **Reusable scene kit** (`lib/`): axes, curve plotter, tangent, asymptote, limit point, counter pills, KaTeX cards, quiz card, caption engine.
3. **More reels:** الاشتقاقية (secant → tangent), الاستمرارية (holes and jumps), المتتاليات (convergence), اللوغاريتم (the mirror of eˣ), TVI.
4. **Claude skill:** «اعمل ريل على …» → a script in Darija → a scene → a render → the MP4, a caption and a pinned comment.
5. **Branding:** done for reel 01 (header and quiz footer). Next: a cover frame for the Instagram grid, and a brand-blue "grid paper" light theme option.

## Instagram data and reel 16 (Dec 15)
- **The data:** connected Instagram through the Windsor.ai connector (Instagram Login, 30-day trial). The per-reel stats, findings and rules are in [`instagram-insights-2026-12.md`](instagram-insights-2026-12.md).
  - Two reels took 87% of views: 10 (98.6k) and 05 (36k). Both are exam-payoff angles, with saves and shares ≥ 3.9% of reach.
  - Average watch time is 11–15 s on every reel.
  - The pinned «رابط» comment on reel 10 got 44 link requests.
- **Scriptwriting skill:** the user's skill, updated with these results, now lives in `.claude/skills/bac-math-reels-script/SKILL.md`. It loads in every session of this repo.
- **Reel 16 (`reels/16-suites-scenario`):** a remake of reel 02, which had winner-level save and share rates on only 175 reach.
  - It uses reel 10's format on one sequence, u₀ = 0, uₙ₊₁ = 5uₙ + 1, with three questions: induction (uₙ ∈ ℕ), the auxiliary sequence vₙ = uₙ + ¼ (q = 5), and the sum (n + 1 terms).
  - The script and the full post package are ready.
- **Reel 16 rendered (Dec 16):** `renders/16-suites-scenario_95s.mp4` (95.5 s; voice 92.3 s), cover `reels/16-suites-scenario/cover.png`.
  - The user's recording changed the script slightly: «كي الدومينو», «المتتالية الهندسية» instead of «المساعدة», and a new last line «…وإذا حاب تتهنى من الرياضيات فالباكلوريا، اكتب «دالة» ونبعثلك التطبيق». So the reel's CTA keyword is «دالة», not «رابط», everywhere (pill, end card, pinned comment, caption).
  - New tool `tools/cover.js`: one frame of a scene plus a big title inside the 3:4 profile-grid crop, saved as the reel's `cover.png`.
  - The dominoes now rest on each other when they fall (computed resting angles), instead of all lying flat through each other.
- **Merged into `main` (Dec 16):** reels 15 (`claude/elegant-knuth-33wrv6`) and 16 (`claude/funny-einstein-umvpjf`). Every reel, 01–16, is now in `main`. The next reel is 17.

## Reel 17 at a glance (إشارة 1 − ln x فثواني)
- **From a script review:** the first draft found the sign by plugging in values (1 and 3) and only mentioned the domain at the end. The review moved the domain first, made the inequality with «ln متزايدة» the proof (the test values are only a check), swapped 3 (1 − ln 3 ≈ −0.099, too close to 0) for e², and added a lettered quiz and the CTA. The owner recorded that version (59 s).
- **Voice first:** `tools/align.py` gave 29 segments; Whisper medium on the hook, the quiz and the CTA recovered the exact wording («كي يطلبو منك…», «أرواح تدّي نقطتها فثواني», «فيها قاع واش تحتاج…»).
- **One world that grows:** the BAC sheet (f(x) = x(2 − ln x), so f′ = 1 − ln x), a 4-step checklist (التعريف, تنعدم, الإشارة, الجدول), then one plane with y = ln x and y = 1 and a sign table under it that fills step by step (0 with ‖, e, ?, then + / −).
- **Caption gotcha:** a `$…$` caption word must not contain a space (the tokenizer splits on spaces), so write `\ln{x}`, not `\ln x`.
- **Cover gotcha:** in `tools/cover.js` titles, wrap Latin math in U+2066…U+2069 (LRI…PDI), or the right-to-left title shows «ln x − 1».
- The next reel is 18.


## Reel 18 at a glance (معادلة المماس بثلاث أرقام)
- **Topic choice, from the owner's feedback:** a first draft on the complex numbers exercise (4 questions) was dropped. In mid-December 3AS students are at the end of the first term or the start of the second, so complex numbers come too early, and one reel can't carry four questions. The reel became one idea on something everyone has studied: the tangent is three numbers, a, f(a) and f′(a), in y = f′(a)(x − a) + f(a).
- **Voice rule from the owner:** f′ is read «f فتحة» (or «مشتقة f»), never «f بريم». Added to the scriptwriting skill.
- **Voice first:** the owner's 61.1 s recording follows the script word for word. `tools/align.py` gave 44 segments; a silencedetect pass at −30 dB / 0.06 s gave the word pins.
- **One world that grows:** the BAC sheet (its function and abscissa spin like slot machines while the tangent question stays lit), then three boxes a / f(a) / f′(a) that fill with 3, 3 and 4 and act as the checklist. On one plane with f(x) = x² − 2x: a dot climbs to (3 ; 3), a slope triangle shows 1 → 4, the numbers fly from the boxes into y = 4(x − 3) + 3, and a line turns onto the curve as (T): y = 4x − 9.
- **Quiz:** f(x) = x², a = −1. Answer أ) y = −2x − 1; ب) is the sign trap (x − 1), ج) swaps f(a) and f′(a).
- **CTA keyword: «رابط»**, back to reel 10's keyword while reel 16's «دالة» test is being read.
- **Canvas gotcha:** the page is right-to-left, so canvas text drew «−1» as «1−». Set `ctx.direction = 'ltr'` before drawing axis numbers.
- **Container gotcha:** `node_modules` may be missing in a fresh container. Install `katex` and `@fontsource/cairo` outside the repo and link them; don't install another Playwright.
- The next reel is 19.

## Lesson video mt_func_l2 at a glance (مبرهنة الحصر والنهاية الشهيرة)
- **Second lesson video**, in the app's order (`math_tech` unit 1, lesson 2). Content read from Supabase on Dec 19: hook text, formula card `fc_mt_func_sinx`, worked example (2 + sin x)/x at +∞, five questions. The video uses other examples: sin x / x at +∞ and at 0, sin 3x / x.
- **Voice first:** the owner's 85.2 s recording (WAV → FLAC). `tools/align.py` gave 48 segments; silencedetect at −30 dB / 0.06 s gave the word pins. The recording adds «يطلبو منك» and stops right after «احصر»: the draft's last sentence (1 at 0, 0 at ∞) is carried by a silent pill on the summary.
- **One world that grows:** one plane, one curve. A pen draws sin x between the rails y = ±1; the rails bend into ±1/x (a morph r(x) = 1/(1 + m(x − 1)), m: 0 → 1) while the wave becomes sin x / x; the view zooms out to x = 40 and the band closes. Two 👮 ride the bounds (one standing on the upper curve, one hanging under the lower), labelled g and h for the theorem. Back to ±1 for the trap, then the view moves to [−8 ; 8] around the hole at (0 ; 1); a trigonometric-circle lens gives sin x ≤ x ≤ tan x, and cos x and y = 1 close on the hump.
- **Timeline gotcha:** two keys of the `T` object had the same name (`k2`, `k3` for the trap and for step 4), so the later one won and the trap card stayed empty. Keep `T` keys unique.
- **Container note:** `fonts-noto-color-emoji` was already installed (the 👮 and 🔧 render); `node_modules` was missing, so `katex` and `@fontsource/cairo` were installed outside the repo and linked.

## Lesson video mt_func_l3 at a glance (الاستمرارية ومبرهنة القيم المتوسطة)
- **Third lesson video**, in the app's order (`math_tech` unit 1, lesson 3). Content read from Supabase on Dec 20: hook text, formula card `fc_mt_func_ivt`, worked example x³ − 3x − 1 on [1.8;2], five questions. The video uses x³ + x − 1 on [0;1] and the bracket 0,6 < α < 0,7.
- **Voice first:** the owner's 89.8 s recording (WAV → FLAC) follows the script, adding «يقولك» at the start. `tools/align.py` gave 60 segments; silencedetect at −30 dB / 0.06 s gave the word pins. Whisper (small and medium) writes «حل واحد» for «حل وحيد»; cut a phrase out with ffmpeg and transcribe it alone when a word is in doubt.
- **One world that grows:** one plane, the x-axis in bold cyan as the line to cross, one curve from (0 ; −1) to (1 ; 1). The same curve breaks into a jump (f + 1.4(1 − x) on the right half), morphs into a wave with the same ends (roots 0.1, 0.5, 0.9) and comes back; then the view zooms into [0.5 ; 0.8]. The docked hook (question tag) has three parts that tick one by one: موجود, وحيد, the bracket.
- **Chips out of order:** the story goes sign → continuity → monotony → bracket, but the chips read like the BAC answer (مستمرة first). The scene sets each chip's [lights, done] times in `CH` instead of one sequential `Q` list.
- **Timeline gotcha, again:** two `T` keys named `s2` (the hook's «؟» and a summary line) made the «؟» invisible. The scene now uses `u1…u5` for the summary. Check `T` for duplicate keys before the first preview.

## Lesson video mt_func_l4 at a glance (الاشتقاقية، إشارة المشتقة، والقيم الحدّية)
- **Fourth lesson video**, in the app's order (`math_tech` unit 1, lesson 4). Content read from Supabase on Dec 20: hook text, formula card `fc_mt_func_var`, worked example ⅓x³ − 2x² + 3x + 1, five questions. The video uses f(x) = x³ − 3x² + 2 (f′ = 3x(x − 2), max f(0) = 2, min f(2) = −2) and leaves f″ / the inflection point (question 5) to the app.
- **Voice first:** the owner's 100.1 s recording (WAV → FLAC). `tools/align.py` gave 57 segments; silencedetect at −30 dB / 0.06 s gave the word pins; the unclear phrases were cut out and run through Whisper medium (a small script that imports `model_files` from `tools/align.py`). The recording says «والحل كامل» where the script had «والسر كامل»; the captions follow the recording.
- **One world that grows, plus a table:** the hook's empty variation table (every cell a red «؟») docks at the bottom and fills as the voice goes: 0 and 2, the zeros of f′, the signs, the arrows (SVG lines drawn with `stroke-dashoffset`), the values, then a yellow / cyan frame around «+ 0 −» and «− 0 +» for the extrema. The table is built in JS (`fillCell` / `qCell`), so each cell has its own time.
- **The definition on the curve:** a secant from A(1 ; 0) with h going 1 → 0,5 → 0,1 → 0 (slope h² − 3, shown live on a card) locks into the tangent; the same tangent then rides the curve (keyframes in `RIDE`) and its tag (f′ > 0 / < 0 / = 0) stays in the plane's corner so it never sits on the axis.
- **The trap:** the curve morphs into 0,35(x − 1)³ (flat at 1, + 0 +), no formula on screen.
- **Caption gotcha:** two math tokens next to each other in an Arabic phrase («و $f(2)$ $=-2$») come out in the wrong order; write them as one token («و $f(2)=-2$»).
- **CSS gotcha:** `.qc span{opacity:.8}` also hit KaTeX's nested spans in the chips, so f′ was almost invisible; use `.qc>span`.


## Lesson video mt_func_l5 at a glance (المماس والمقاربات والوضع النسبي)
- **Fifth and last lesson video of unit 1** (`math_tech`, `mt_func_l5`, a practice lesson; then the unit test `mt_func_boss`, which has no video). Content read from Supabase on Dec 21: hook text, formula card `fc_mt_func_asymptote`, worked example (x² − x + 2)/(x − 1), five questions. The video uses f(x) = 2x + 1 − 2/(x + 1) (x = −1, y = 2x + 1, below on the right / above on the left) and the tangent y = 4x − 1 at 0.
- **Voice first:** the owner's 107.2 s recording (WAV → FLAC), aligned with `tools/align.py` (57 segments) and silencedetect at −30 dB / 0.06 s. The owner rewrote the opening («ارواح نشوفو الحالات كامل، في مثال واحد وفأقل من دقيقتين»), so the hook shows a «؟» and a pill instead of an early asymptote.
- **A view that zooms:** `setView(s)` rescales the plane each frame; for the oblique asymptote a dot runs along the curve to x = 1000 while s grows (and back on a log scale), with a live gap readout. Axis ticks and labels fade as soon as s > 1.
- **The horizontal case without a fake asymptote:** y = 3 is drawn only in a small inset with a generic curve, never on the real plane, so the video never suggests this f has one.

## Lesson video mt_seq_l1 at a glance (تعريف المتتاليات وحساب حدودها)
- **First lesson video of unit 2** (`math_tech`, `mt_seq`). Content read from Supabase on Dec 23: hook text, formula card `fc_mt_seq_defs`, worked example −2uₙ + 5 from 1, five questions. The video uses u₀ = 2, uₙ₊₁ = 3uₙ − 2 (= 3ⁿ + 1) and vₙ = √(n − 4).
- **A new hook (the owner's request: stop repeating the BAC-sheet opening):** a mouse, numbered boxes, and a real mousetrap whose cheese is marked 4, the wrong u₃. It snaps on «أربعة» (9.42 s). The rule is now in CLAUDE.md («Hook: a new idea every time»).
- **One world that grows:** the row of boxes (`drawBox`, `OPEN` for when each window opens), the mouse (`MOVES` keyframes, `mouse()` vector drawing with moods happy / love / shock / tired), a camera (`CAM` keyframes: centre box and zoom). `trap()` is a small oblique projection, so the bar really swings over.
- **Accuracy choice:** when uₙ + 1 is explained, box 2 keeps its 10 and the sum sits on a tag, because u₂ doesn't become 11.
- **Captions:** an expression with a minus must be one `$…$` token. Split in two, the right-to-left line shows «−2 3×2».
- **render.js:** `JOBS=4` draws the frames in 4 browsers at once.

## Lesson video mt_seq_l2 at a glance (رتابة المتتاليات وتحديدها)
- **Second lesson video of unit 2.** Content read from Supabase on Dec 24: hook text, formula card `fc_mt_seq_mono`, worked example 2n² − 5n, five questions. The video uses n²(4 − n), (3n + 1)/(n + 1) and (n + 1)/3ⁿ.
- **The scene came before the voice**, with estimated times. The recording (130.2 s) was slower than the estimate (93 s), and only the times in `V` had to change.
- **Named words:** `word{#name}` in the `V` list gives `M.name`, the moment that word is said, and the whole animation is written with those names. A new recording only needs new times in `V` (`word{#name}@12.3` pins a word).
- **The hook changed after the draft:** the first version had a goat leaping to a missing pillar; the owner asked for another one, so the whole world became a roller coaster.
- **One world that grows:** `VIEW` describes each sequence (spacing, heights, labels, range of the rail), `SHOW` says when each one starts, and the towers blend from one to the next. `railH` is a monotone cubic through the tower tops, so the rail never overshoots a term. The cart (`MOVES`, `cartAt()`, `cart()`) keeps both wheels on the rail.
- **Audio edit:** the CTA started 0.2 s after the summary, too tight to cut the app's copy there, so 1.7 s of silence was added at 116.27 s.
- **App tour outro:** reel 10's phone with the screens of `reels/08-promo/shots/`, plus the leaderboard of reel 19 saved in `assets/app-screens/`.

## Lesson video mt_seq_l3 at a glance (الحسابية والهندسية)
- **One world:** bricks. `VF` / `VP` / `VA` are views of the same staircase (spacing, width, px per brick, floor) and `mix()` blends them; `flip()` is the copy that turns over, used for the sum and again in the summary.
- **Built from `mt_seq_l2`:** same `V` list with named words, chips, cards and app outro.
- **The app's lesson screen comes from the app's code,** not from a phone: a widget test draws `LessonVideoIntro` twice, with a black and a white video background, and the difference gives a transparent video area. Flutter 3.35.6 from `storage.googleapis.com` works in the cloud session.

## Lesson video mt_seq_l4 at a glance (نهاية المتتاليات)
- **One world:** the sky, drawn on the canvas. `balloon()`, `dolphin()`, `sea()`, `sky()` and `dot()` are the pieces; each part (`hook`, `idea`, `geometric`, `example`, `fraction`, `squeeze`, `mono`, `recap`) has its own scale, with the sea at 0 where 0 is in view.
- **The q axis is live:** `QK` lists the values of q over time and the terms are q^n for that q. `axisQ()` then zooms in around 1 to tell 0,99 from 1,01.
- **The app's lesson screen without Flutter:** `tools/lesson-screen.js` redraws the app's layout in Chromium with this lesson's title and hook text (sizes from `LessonVideoIntro`), and prints where the video goes.

## Unit compilation mt_func (YouTube, 16:9)
- **Why 16:9:** past 3 minutes YouTube treats a video as a regular one, not a Short, and long videos are mostly watched in landscape. The 9:16 lessons sit in a 594×1056 window in the middle of a 1920×1080 frame.
- **One frame, not five clips:** the right panel is the unit's roadmap (read first in RTL): the playing lesson highlighted with «الآن ▶», finished ones ✓ on a green rail. The left panel shows «في هذا الدرس» (three bullets, no spoilers) and a permanent app badge. Cards before lessons 2–5 tick the previous lesson, move the highlight and announce the next one; the outro carries the app footer.
- **How it's built:** `compilations/mt_func/index.html` holds `window.UNIT` (lessons, cuts, bullets) and draws every part from `?part=intro|card&i=k|outro|panel&i=k|thumb`. `tools/compile_unit.js` screenshots the panels with a transparent window (`omitBackground`), renders the animated parts with `render.js`, lays each lesson under its panel with ffmpeg, then joins all segments with `xfade` / `acrossfade` (0.5 s) and a progress bar (`overlay` with `eval=frame`).
- **render.js options added:** `window.SIZE` sets the frame size (default 1080×1920) and `window.LOUDNORM = false` skips the loudness pass, so sfx-only title cards aren't pushed up to −14 LUFS between voiced lessons.

## Reel 20 at a glance (تمرين المتتاليات, the fraction type)
- **From a source video:** the owner gave a teacher's transcript. We kept the order of the questions, used our own numbers (ratio ½ instead of 8/9) and named no BAC year, because the teacher's list isn't checked.
- **One world that grows:** one plane, uₙ against n. `view(t)` rescales it: [0,78 ; 2,2] for questions 1–5, then a zoom-out where the terms stack into Sₙ above y = 2n.
- **Voice:** 2.45 s cut around a repeated word; the original stays as `voice-raw.flac`.
- **The owner dropped the quiz** from the recording, so the reel ends on the map of the six questions and the «رابط» end card. The quiz idea moved to the 24 h comment and the story.

## Reel 22 at a glance (sin x / x, the first shareable reel)
- **The voice is sped up:** the owner found the recording slow. `voice.flac` is `voice-raw.flac` through `atempo=1.2`; `atempo` kept the tone closer to the original than `rubberband` (0.28 dB against 0.48 dB on the average spectrum). Every time in the scene is a time in the fast file.
- **The recording wasn't the last draft:** the owner recorded the first draft with their own changes. Always transcribe before building. `tools/align.py --model medium` on a whole file is too slow for the cloud session (over 9 minutes): run small on everything, then medium only on the unclear phrases.
- **One world:** a stage drawn on the canvas. `student()` draws one student (face, arms, glasses, scale); `studentState()` says what each of the ten does at a given time; `ANS` holds their answers, in the real proportions.
- **The loop:** after `T.loop` the stage runs at `t − DUR`, behind the end card, so the last frame is the frame before frame 0.

## Reel 23 at a glance (every curve through one crossroads, the second shareable reel)
- **The voice says «a» where the script said «m».** Check the letters of every recording: Whisper writes "A", and a real «èm» ends with a nasal murmur (more energy under 400 Hz than between 500 and 2,500 Hz). The letter on screen follows the voice. In the scene, `P` is the letter and every `§` becomes it.
- **Whisper turbo** (`tools/align.py --model turbo`) is close to medium and quick enough for the cloud session: about 4 s per clip. The slow part is unpacking the archive: with `lbzip2` the download and the unpacking take 15 s, `curl -sL <url> | lbzip2 -dc | tar x --wildcards '*int8*' '*tokens*'` in `~/.cache/dalla-shorts`.
- **One world:** a city drawn once on its own canvas (`CITY`), whose streets are the grid of the plane. The crossroads is the point (1 ; 1), so nothing moves between the hook and the example: two streets light up as the axes. `roads(list)` draws the real parabolas in passes (borders, asphalt, dashes), so the crossroads is one surface; `along(a, s, dir)` puts a car s px from the point on road a.
- **The loop:** the cars of the hook (`RUN`) are placed by the time `tt`, which is negative after `T.loop`, so they are already on their way behind the end card. The order and directions of the cars were searched so that two are never closer than 155 px.
- New sounds in `render.js`: `horn` and `pass` (a car going by).
- **Faster than 1.2× (the owner's request on the second cut):** shorten the pauses first, then raise the tempo. Pauses over 0.34 s were cut to 0.34 s + 35% of the rest and the tempo raised from 1.2 to 1.38: the reel is 1.25× faster, the words only 1.15×. Cut with a time map (old time → new time) and run every time of the scene through it.
- **The hook can change without a new recording:** the words stayed, only the picture did.

## Reel 24 at a glance (the BAC league table, the third shareable reel)
- **People are young adults from now on (the owner's rule):** the first draft had round-headed little players. `head()` (jaw, brows, stubble or beard, three haircuts, front or back) and `player()` (about 6.5 heads tall, run cycle, kick, arms up, number on the shirt) are the ones to reuse; `LOOKS` holds the five men.
- **The counts are data in the scene:** `CH[i].miss` lists the papers a chapter isn't in, `YEARS` the 17 papers. The race, the «غايب» signs, the table cells and the numbers all come from them, so a new count changes everything at once. Count in the text of the questions: the app's skill tags miss some.
- **One world:** the pitch is drawn once on its own canvas (`PITCH`, on the first frame, when Cairo is loaded), 17 stripes, `YP(n)` is the line after paper n. The big screen is one HTML box (`#board`) that grows into the table, then into the 20 lamps (drawn on the front canvas, `drawLamps`).
- **The loop:** paper 6 is played at t = 0, so papers 1 to 5 are played behind the end card.
- **The voice, faster on request:** pauses over 0.30 s cut to 0.30 s + 35% of the rest, then `atempo=1.18`: 27.3 s → 21.7 s. The owner said «شعبة علوم» and «من عشرين», and left out the last line; the captions follow the recording.
- New sounds in `render.js`: `ref` (the referee's whistle), `crowd`, `kick`.

## The reel studio (31 Dec 2026)
- **The owner's request:** the same routine every day (script, voice, video, posting, answering «رابط») should run from the Telegram bot. The bot and the worker are in `jac73/dalla` (`docs/reel_studio.md`); this repository got the part a Claude session does: the skills `reel-studio` and `next-lesson-video`, `tools/studio.mjs` and `tools/tighten.mjs`.
- **Why a tool and not only instructions:** the same git steps and checks run every day with nobody watching. `studio.mjs` hands nothing in that isn't pushed, that breaks a rule of `CLAUDE.md`, or that the voice or the phone can't play.
- **`tighten.mjs` is the method of reel 24, written down:** on its raw voice it gives 21.8 s, against the 21.7 s the owner approved.
