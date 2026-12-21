# TikTok strategy for دالة (Dec 21, 2026)

Instagram @dalla.rf.gd is growing. TikTok @dalla.rf.gd is not, even with the same videos. This note covers why that probably happens, what to change on TikTok, which accounts to study, and a 3-week test with a way to judge it.

**Caveats:**
- No TikTok numbers were read for this note: TikTok isn't on this environment's network allowlist, and Windsor's TikTok connector (`tiktok_organic`) isn't connected yet. Every TikTok cause below is a hypothesis to check in TikTok Studio. Section 7 says how.
- What's known about TikTok's algorithm comes from TikTok's own help pages plus marketing blogs that often disagree. Rules marked *(official)* come from TikTok. The rest is practitioner advice.

## 1. The short answer

1. **Instagram and TikTok decide who sees a video in different ways.**
   - TikTok's For You feed is driven by interest: it tests each video on people who like that topic, whoever posted it.
   - Reels lean more on relationships, past behaviour and the account itself.
2. **Your TikTok account has a history that works against you:** random promo edits, then paid boosts.
   - TikTok says Promote doesn't penalize other videos *(official)*.
   - But the followers and viewers it brought aren't BAC students. They are the first people TikTok tests each new video on, and they don't watch math.
3. **The videos are cut for Instagram.** TikTok also works as a search engine for students. It reads the caption, the on-screen text and the speech, and it ranks watch time. Hashtag-only captions and 80–117 s videos watched for 11–15 s leave both doors half-shut.
4. **This gap is normal for this style.** @ramzibuild, the faceless Darija animation creator these reels are modelled on, reports about 28.9M Instagram views against 10.7M on TikTok: Instagram is about 2.7× bigger for him too. TikTok can work, but it needs its own packaging, and it takes longer.

## 2. What the numbers say (Instagram, Dec 7–21)

Pulled through Windsor on Dec 21.
- **24 posts, about 327,000 views.** The six above 20k are all exam-payoff reels or the first lesson video:

| Post | Views | Avg watch | Skipped in 0–3 s |
|---|---|---|---|
| 10 تمرين الدوال (Dec 12) | 118,963 | 11.3 s | 63% |
| 05 نقطة الدوران (Dec 9) | 54,347 | 15.7 s | 51% |
| lesson `mt_func_l1` النهايات وحالات عدم التعيين (Dec 18) | 34,330 | **17.4 s** | 56% |
| 16 تمرين المتتاليات (Dec 16) | 24,561 | 9.3 s | 67% |
| 15 المناقشة البيانية (Dec 15) | 22,863 | 12.3 s | 59% |
| 18 معادلة المماس (Dec 17) | 21,156 | 10.1 s | 65% |
| lesson `mt_func_l3` القيم المتوسطة (Dec 20) | 13,654 | 15.1 s | 56% |

- **The new finding: lesson videos work too.** `mt_func_l1` has the best watch time of any post so far (17.4 s), with no exam-scenario hook and no keyword CTA, just the owner's voice and a clean lesson.
  - The other lesson videos are lower. `l2` (4.0k) and `l4` (4.1k) are older than a day. `l5` (1.6k) was only a few hours old.
  - TikTok rewards total watch time, so lessons like `l1` and `l3` are strong TikTok candidates.

## 3. Why the same videos do worse on TikTok: likely causes and how to check each

Ranked by how likely each one is. Each has a check you can do in TikTok Studio (Analytics → Content → open a video).

1. **The account's history (most likely).**
   - Promote and the old promo edits brought viewers and followers who aren't BAC students.
   - **Check:** on 3–5 of the recent math videos, look at *Traffic source* (For You / Following / Profile / Search) and *Viewers* (age, gender, country).
   - Healthy: most views from For You, viewers in Algeria and aged 13–24.
   - A problem: views stall early, and the viewers are older, outside Algeria or mostly existing followers.
2. **The file and the packaging.**
   - TikTok keeps out of For You any content that's "unoriginal or reproduced… without any new or creative changes" *(official)*.
   - Your own videos are original. A copy downloaded from Instagram is still a weak upload, and a TikTok watermark gets the same video held back on Instagram.
   - **Check:** upload the original mp4 from `renders/` to each platform, never a copy downloaded from the other app.
3. **No search signal.**
   - Captions posted on Instagram were often hashtags only («#رياضيات #باك #دالة»).
   - TikTok indexes the caption, the on-screen text and the speech, and students type exact phrases («تمرين الدوال باك», «المتتاليات العددية», «النهايات حالات عدم التعيين»).
   - **Check:** the *Search* share in Traffic source. If it's close to 0%, search isn't working for you yet.
4. **Length against watch time.**
   - The reels are 62–117 s and most viewers leave by 11–15 s. That's a low share of the video watched.
   - Blog data suggests 1–3 minute videos get the most total views when the hook holds, but completion falls as length grows.
   - **Check:** *Average watch time* and *Watched full video %* on your TikTok posts, against these Instagram numbers.
5. **Judging too early.** TikTok often keeps sending a video for days, while a Reel that stalls early rarely recovers. Judge TikTok posts at 7 days, not 48 h.
6. **Culture.** Algerian student TikTok is more face-to-camera, humour, BAC-stress trends and «التصحيح النموذجي» moments than polished lessons. A pure lesson can still win, but a TikTok-native opening helps (section 4).

## 4. What to post on TikTok

All of this is content and growth work: it's allowed under the app's feature freeze.

### Formats, best bets first

1. **«تمرين … مفكوك» as a numbered series (Part 1 / 2 / 3).**
   - TikTok viewers follow to get part 2, and that drives follows on TikTok much more than on Reels.
   - First candidate: reel 10, «تمرين الدوال: 7 أسئلة هوما هوما». Split it into 3 parts:
     - questions 1–3 (limits, derivative, asymptote),
     - questions 4–5 (position, tangent),
     - questions 6–7 (the intermediate value theorem, drawing the curve).
   - Each part opens with «الجزء 2 من 3: …» on screen and in the voice, and ends on «الجزء الجاي: …».
2. **Lesson videos as they are** (`mt_func_l1` … `l5`, then the next units), with TikTok packaging:
   - the search title in frame 0,
   - a caption that starts with the topic.
   - These carry the best watch time you have.
3. **«… فثواني», 20–40 s.** One shortcut each: center of symmetry, the tangent in three numbers (reel 18), the sign of a quadratic, the inflection point. Short means a high share of the video watched.
4. **Photo carousels** of unit summaries and formula sheets («كل قوانين النهايات في 6 صور»).
   - Blogs agree that educational carousels are saved more than videos, and TikTok indexes the text on the slides.
   - It costs almost nothing: the unit summaries already exist in the app repo (formula cards, `tool/telegram_pdfs`).
   - Post 9:16 slides, 6–10 per carousel.
5. **Past BAC papers, one exercise per video** («باك 2025 رياضيات علوم تجريبية الموضوع الأول التمرين 1»).
   - People search for these by year and stream. They match what the app sells (official BAC papers) and stay useful all season.
   - The solutions already exist on https://dalla-dz.netlify.app/bac/.
6. **Reply to a comment with a video.** Answer the best question under a post; the reply also becomes a new video *(official)*.
   - It gives you a free hook («سؤالك: علاش …؟»), and the commenter usually shares it.
   - Do 2 a week.
7. **BAC-moment hooks, the first 2 s only, then straight to the math:**
   - «باقي X يوم للباك»,
   - «POV: الأستاذ قال هذا ما يجيش فالباك»,
   - «الغلطة لي تخسرك 3 نقاط».
   - In June, a fast «التصحيح النموذجي» of the math paper is the biggest search moment of the year. Prepare the template before then.
8. **LIVE** once the account reaches TikTok's follower threshold: a weekly «نحلّو موضوع باك مع بعض».

### Checklist for every TikTok post

- [ ] Upload the original mp4 from `renders/`, never a copy saved from Instagram.
- [ ] **Frame 0** shows the topic as students would search it, in big text: «تمرين الدوال – باك 2027». Also add it once with TikTok's own text tool: it's cheap to test, since one guide claims TikTok only reads in-app text.
- [ ] **Say the topic and «الباك» in the first 3 s.** The existing rule from the Instagram data applies here too.
- [ ] **The caption's first line is the search phrase,** spelled correctly, then one sentence of promise, then 3–5 hashtags: `#باك_2027 #bac2027 #bacalgerie #رياضيات` + the topic (`#الدوال_العددية`, `#المتتاليات`…). Before choosing the phrase, type the topic into TikTok's search bar and copy the wording its suggestions use.
- [ ] **Pinned comment:** a question students answer («أي سؤال يحبسك؟ 1–7») or the quiz, with letters (أ / ب / ج).
- [ ] **CTA:** TikTok has no comment-to-DM tool like Instagram's.
  - Say «ابحث على **دالة** في Google Play» in the voice and on the end card.
  - Put the tagged Play link in the bio if your account offers a website field (TikTok only gives it to some accounts).
  - Use `utm_source=tiktok` so GA4 and Play Console count TikTok installs separately.
  - Check now what a Play Store search for «دالة» shows.
- [ ] **Reply to every comment in the first hour.** Comments and replies count on TikTok.
- [ ] **Cadence:** 1–2 posts a day, at least 6 h apart, never 3 a day (the same rule as on Instagram). Start in the 18:00–21:00 Algeria slot, then move to the hours TikTok Studio → *Followers* shows as most active.

### Money

- **Stop using Promote to buy views.** It brings viewers who aren't students. That's the problem in section 3.1.
- If you spend later, boost only an organic winner (one that has already beaten the account's median) as a **Spark Ad with an app-install goal**, on a small budget, and judge it by installs (Play Console, `utm_source=tiktok_ads`), not views.

## 5. Keep this account or start a new one?

Decide with data, after the 3-week test (section 6). Use this rule of thumb (my judgment, not a TikTok rule):
- **Keep it** if natively uploaded, TikTok-packaged posts get most of their views from For You, and the viewers are young and in Algeria, even if the totals are still small.
- **Start fresh** if, after about 10 such posts, most still stall early and Studio shows the views coming from non-student, non-Algerian or follower-only audiences.
  - Make the new account only about BAC math from the first post (for example @dalla.bac), and never Promote it.
  - Don't upload the same files to both accounts: post new edits (the part splits, the carousels) on the new one.

## 6. The 3-week test (Dec 22 – Jan 11)

| Week | Post | Purpose |
|---|---|---|
| 1 | One TikTok-packaged native upload a day of the Instagram winners not yet on TikTok (lesson `l1`, `l3`, reels 05, 15, 16, 18), plus 1 carousel. Already on TikTok? Don't repost the same file: use a new edit (a part split or a short cut). | Packaging and search alone, with proven content |
| 2 | Reel 10 as Parts 1–3 (three days in a row, part 2 announced at the end of part 1), 1 carousel, 1 reply-with-video | The series and follows |
| 3 | Two «فثواني» shorts (20–40 s), two past-paper exercises, the next lesson videos | Short against long, and search-driven papers |

**Score every post at 7 days** in TikTok Studio. Log each post's metrics in the table below:
- views,
- average watch time,
- watched full video %,
- For You % and Search % of traffic,
- new followers,
- favorites (saves) per view,
- shares per view.

Starting bars to recalibrate after week 2 (guesses, not benchmarks):
- favorites ≥ 2% of views and shares ≥ 1%,
- For You ≥ 70% of traffic,
- a post counts as a winner at 3× the account's median views.

| Post | Format | Posted | Views (7 d) | Avg watch | Full % | FYP % | Search % | Favs/views | Shares/views | Follows |
|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | |

## 7. Getting the TikTok numbers here

Either of these lets a session read TikTok numbers properly:
- **Connect TikTok to Windsor** (connector `tiktok_organic`, the same Windsor account as Instagram). A session can then pull every post's numbers itself.
- **Or send screenshots** from TikTok Studio of 3–5 recent math videos: the Overview, *Traffic source* and *Viewers* tabs. Add the account's overview with follower count and age, gender and country.

Profiles can't be opened from the cloud environment: `www.tiktok.com` isn't on the allowed hosts.

## 8. Accounts to study

Follower counts weren't checked (TikTok can't be opened from here). For each account: open it, sort by *Popular*, and note the top 5 videos' length, first 2 seconds, on-screen title and caption.

**Algerian BAC math (your direct peers):**

| Account | What it is | What to take from it |
|---|---|---|
| @maths_prof_dz (الأستاذ محمد برو) | Math teacher, a mock BAC for every stream | How a teacher frames a full BAC exercise |
| @prof.zeroualimath (الأستاذ زروالي) | Topic lessons (differential equations, BAC 2025) | Topic-level titles that match searches |
| @profyounesmath (الأستاذ يونس) | BAC 2026 lessons, Oran and Tlemcen tags | Local tags and the stream named in the title |
| @prof_rania_ (الأستاذة رانيا) | Posted the BAC 2026 model correction | The June «التصحيح النموذجي» moment |
| @bacdzair | BAC math revision with a teacher | Revision-series format |
| @math_with_anis | Tips and tricks for BAC math | Closest to the «فثواني» format |
| @bac_2026_with_mee | Arabic quizzes and revision for the science stream | Quiz posts |
| [@maths_settaouti](https://www.tiktok.com/@maths_settaouti/video/7428635193570839840) | A small Oran teacher account | A baseline: what a teacher's account gets without a format |
| [@prof_bourenane](https://www.tiktok.com/@prof_bourenane/video/7619090572162223380) | BAC news and updates | News hooks («جديد بكالوريا…») |

**The same students, a different subject (partners, not rivals):**
- [@physique_laidani](https://www.tiktok.com/@physique_laidani/video/7537327422119660807) (الأستاذ خالد, physics for the math stream).
- Ask physics and science BAC creators for a collab or a shout-out swap: «للرياضيات: دالة».

**The same style:**
- **@ramzibuild:** the faceless Darija animation these reels follow, and proof the style works on TikTok. Compare which of his videos win on TikTok and which on Instagram.
- **@math.animations:** Manim-style clips, small. Visual ideas only.
- **VideoTutor:** AI-generated animated lessons; it reports passing 50M TikTok views (a company press release).

**Big math-teacher accounts (formats only):**
- [@lucasmaths4](https://www.tiktok.com/@lucasmaths4/video/7381841121745407264) (Lucas-Maths, France, about 2.4M followers). He reacts to BAC papers, including Algeria's and Morocco's: «Bac Maths Algérie… tu en penses quoi?».
  - Make that format your own: «نحلّو تمرين باك 2025 في دقيقة».
  - Don't duet him or link to him: he has been under an inquiry by the Aix-Marseille education authority since 2026, over accusations from former students.
- **@hedacademyofficiel** (France): 60-second notions and «the mistake to avoid».

**Edtech brands:**
- **Duolingo:** a mascot, trends and a slightly unhinged tone. The lesson: a recurring character and humour, not tutorials.
- **Gauth (ByteDance):** "a student is stuck, then it gets solved live", plus paid student creators.

**YouTube names to check for a TikTok presence:**
- الأستاذ جوفر في الرياضيات (about 1.3M YouTube subscribers, BAC prep).

## Sources

- TikTok, For You eligibility and integrity rules: https://www.tiktok.com/community-guidelines/en/integrity-authenticity/
- TikTok, reply to comments with video: https://newsroom.tiktok.com/en-us/product-tutorial-reply-to-comments-with-video
- TikTok on Promote and organic reach, as cited: https://sagum.com/2026/05/05/does-running-tiktok-ads-affect-the-organic-reach-of-my-tiktok-account-2/ , https://www.hookstudio.ai/guides/does-tiktok-promote-ruin-your-account
- Algorithm overviews: https://sproutsocial.com/insights/tiktok-algorithm/ , https://www.post2all.com/blog/tiktok-algorithm
- Reels vs TikTok: https://metricool.com/instagram-vs-tiktok/ , https://nestscale.com/blog/tiktok-vs-instagram-reels.html
- TikTok search: https://metricool.com/tiktok-seo/ , https://www.capcut.com/create/tiktok-caption-keywords-search-seo
- Video length: https://www.socialinsider.io/blog/how-long-are-tiktok-videos/ , https://buffer.com/resources/longer-tiktoks-get-more-views-data/
- Carousels: https://buffer.com/resources/tiktok-carousel/ , https://ttcalculator.net/learn/tiktok-photo-carousel-engagement/
- Algeria audience: https://algeriatech.news/algeria-ecommerce-brand-digital-advertising-programmatic-2026/ , https://affectgroup.com/blog/tiktok-ads-audience-in-algeria-2026-breakdown/
- Edtech on TikTok: https://sproutsocial.com/insights/duolingo-tiktok-success/ , https://www.quorra.agency/case-studies/gauth-math-influencer-marketing-case-study
- Lucas-Maths: https://fr.headtopics.com/news/il-a-2-4-millions-d-abonnes-sur-tiktok-lucas-maths-90827338 , https://www.jeanmarcmorandini.com/article-660180-lucas-maths-le-rectorat-d-aix-marseille-ouvre-une-enquete-sur-le-professeur-de-maths-star-de-tiktok-vise-par-de-nouvelles-accusations-de-racisme-de-sexisme-et-de-harcelement.html
- VideoTutor: https://www.manilatimes.net/2026/05/01/tmt-newswire/globenewswire/videotutor-surpasses-50-million-tiktok-views-signals-shift-in-ai-education-from-giving-answers-to-generating-instruction/2333561
- BAC teachers on YouTube: https://www.dzexams.com/ar/channels/OSt3SXlKTE9qMmxaamo4QmVPOVhIQT09
- @ramzibuild's claimed numbers: `docs/ramzi-buildz-analysis.md`
