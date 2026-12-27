# App screenshots without a phone

Draws the app's own screens (chapters, lesson with its video, question, exam tab, leaderboard) at 900×1805 for the outro's app tour, in a throwaway checkout of `jac73/dalla`. Nothing here is committed to the app. The names and scores are invented; the lessons, papers and question are the live ones (Dec 27, 2026).

1. `git -C ../dalla worktree add --detach /tmp/dalla-shots <commit of the released version>`, then `flutter pub get` there (the Flutter version is in its workflows).
2. `git apply` `app.patch` there, and copy `shots_test.dart` and `shots.json` into its `test/`. In `shots.json`, put the lesson's title and hook text; in the test, the lessons already passed (`done`), the lesson id and the length of the app's copy.
3. `FLUTTER_ROOT=<flutter folder> flutter test test/shots_test.dart` (needs the DejaVu fonts, for the arrows). The pictures land in `shots/`. The `video` test fails on a missing image-cache plugin: its pictures are still right.
4. `python3 post.py /tmp/dalla-shots/shots assets/app-screens/v<version>` crops them and gives the lesson screens a transparent video area (13.3 % / 20.42 %, 73.41 % × 65.07 % of the screen when the title takes two lines and the hook text four; the test prints it as `VIDEO`). `mcq-0.png` is the question before the answer (`mcq-ask.jpg`).
