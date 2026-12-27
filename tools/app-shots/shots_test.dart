import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:ui' as ui;

import 'package:bac_math/core/errors/failures.dart';
import 'package:bac_math/core/util/responsive.dart';
import 'package:bac_math/core/util/themes.dart';
import 'package:bac_math/features/chapters/presentation/screens/chapters_screen.dart';
import 'package:bac_math/features/content/data/models/content_models.dart';
import 'package:bac_math/features/content/data/repos/content_repo.dart';
import 'package:bac_math/features/content/presentation/cubit/content_cubit.dart';
import 'package:bac_math/features/home/presentation/screens/home_screen.dart';
import 'package:bac_math/features/leaderboard/data/models/leaderboard_models.dart';
import 'package:bac_math/features/leaderboard/data/repos/leaderboard_repo.dart';
import 'package:bac_math/features/leaderboard/presentation/screens/leaderboard_screen.dart';
import 'package:bac_math/features/lesson/data/lesson_video.dart';
import 'package:bac_math/features/lesson/presentation/cubit/quiz_cubit.dart';
import 'package:bac_math/features/lesson/presentation/screens/lesson_player_screen.dart';
import 'package:bac_math/features/lesson/presentation/screens/widgets/lesson_video_player.dart';
import 'package:bac_math/features/lesson_lock/data/lesson_lock_models.dart';
import 'package:bac_math/features/lesson_lock/data/lesson_lock_repo.dart';
import 'package:bac_math/features/lesson_lock/presentation/lesson_lock_cubit.dart';
import 'package:bac_math/features/notifications/data/repos/notification_repo.dart';
import 'package:bac_math/features/notifications/presentation/cubit/notification_cubit.dart';
import 'package:bac_math/features/profile/data/models/profile_models.dart';
import 'package:bac_math/features/profile/data/repos/profile_repo.dart';
import 'package:bac_math/features/profile/presentation/cubit/profile_cubit.dart';
import 'package:bac_math/features/simulation/data/models/simulation_models.dart';
import 'package:bac_math/features/simulation/presentation/screens/simulation_screen.dart';
import 'package:dartz/dartz.dart' hide State;
import 'package:easy_localization/easy_localization.dart' hide TextDirection;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter/services.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:video_player_platform_interface/video_player_platform_interface.dart';

import 'exam_fakes.dart';

final Map<String, dynamic> J = jsonDecode(File('test/shots.json').readAsStringSync());
Map<String, dynamic> m(Object? x) => Map<String, dynamic>.from(x as Map);

const done = {
  'mt_func_l1': 3, 'mt_func_l2': 3, 'mt_func_l3': 2, 'mt_func_l4': 3, 'mt_func_l6': 3, 'mt_func_l5': 2,
  'mt_func_boss': 3, 'mt_seq_l1': 3, 'mt_seq_l2': 2, 'mt_seq_l3': 3, 'mt_seq_l4': 3,
};

class _P extends Fake implements ProfileRepo {
  @override
  Future<Either<ServerFailure, ProfileModel>> getProfile() async => right(ProfileModel(
    displayName: 'أمين', stream: 'mathematics', legacyStream: 'math_tech', bacStream: 'mathematics',
    xp: 1240, streak: 9, streakLastDate: DateTime.now(), heartsRaw: 5, heartsLastRefill: DateTime.now(), xpToday: 40,
    premiumUntil: DateTime.now().add(const Duration(days: 150)),
  ));
  @override
  Future<Either<ServerFailure, Map<String, LessonProgress>>> getLessonProgress() async =>
      right({for (final e in done.entries) e.key: LessonProgress(completed: true, stars: e.value)});
  @override
  Future<Either<ServerFailure, DailyChallengeAttempt?>> getTodayChallengeAttempt() async => right(null);
}

class _C extends Fake implements ContentRepo {
  @override
  Future<Either<ServerFailure, List<UnitWithLessons>>> getStreamUnits({String? stream}) async => right([
    for (final u in J['units'] as List)
      UnitWithLessons.fromJson(m(u), [for (final l in u['lessons'] as List) LessonSummary.fromJson(m(l))]),
  ]);
}

class _L extends Fake implements LessonLockRepo {
  @override
  Future<Either<ServerFailure, LessonLocks>> getLocks() async => right(LessonLocks.none);
}

class _N extends Fake implements NotificationRepo {}

class _B implements LeaderboardRepo {
  _B(this.mine);
  final int mine;
  static const others = [('سارة', 1240), ('ياسين', 1105), ('إيناس', 980), ('أمين', 865), ('رانيا', 790), ('أيوب', 700), ('ملاك', 655), ('وليد', 610)];
  List<(String, int, bool)> get all =>
      [for (final (n, x) in others) (n, x, false), ('أنت', mine, true)]..sort((a, b) => b.$2.compareTo(a.$2));
  @override
  Future<Either<ServerFailure, List<LeaderboardEntry>>> getTop(LeaderTimeframe t) async => right([
    for (final (i, e) in all.indexed)
      LeaderboardEntry(rank: i + 1, userId: e.$3 ? 'me' : 'u${e.$1.hashCode}', displayName: e.$1, xp: e.$2),
  ]);
  @override
  Future<Either<ServerFailure, MyLeaderboardRank>> getMyRank(LeaderTimeframe t) async =>
      right(MyLeaderboardRank(rank: all.indexWhere((e) => e.$3) + 1, displayName: 'أنت', xp: mine, userId: 'me'));
}

class _Engine extends VideoPlayerPlatform {
  final e = StreamController<VideoEvent>();
  @override
  Future<void> init() async {}
  @override
  Future<int?> createWithOptions(VideoCreationOptions o) async {
    e.add(VideoEvent(eventType: VideoEventType.initialized, duration: const Duration(milliseconds: 97800), size: const Size(720, 1280)));
    return 1;
  }
  @override
  Stream<VideoEvent> videoEventsFor(int id) => e.stream;
  @override
  Future<void> play(int id) async => e.add(VideoEvent(eventType: VideoEventType.isPlayingStateUpdate, isPlaying: true));
  @override
  Future<void> pause(int id) async {}
  @override
  Future<void> seekTo(int id, Duration p) async {}
  @override
  Future<Duration> getPosition(int id) async => const Duration(seconds: 9);
  @override
  Future<void> setPlaybackSpeed(int id, double s) async {}
  @override
  Future<void> setVolume(int id, double v) async {}
  @override
  Future<void> setLooping(int id, bool l) async {}
  @override
  Future<void> dispose(int id) async {}
  @override
  Widget buildViewWithOptions(VideoViewOptions o) => ColoredBox(color: shotBg, child: const SizedBox.expand());
}

Future<void> font(String family, List<String> files) async {
  final l = FontLoader(family);
  for (final f in files) {
    l.addFont(File(f).readAsBytes().then((b) => ByteData.sublistView(b)));
  }
  await l.load();
}

SimulationCatalog catalog() => SimulationCatalog(
  stream: 'mathematics',
  papers: [
    for (final p in J['papers'] as List)
      PastPaper.fromJson(m(p), topics: [
        for (final t in (J['topics'] as List).where((t) => t['past_paper_id'] == p['id']))
          PaperTopic.fromJson(m(t), exercises: [
            for (final e in (J['exercises'] as List).where((e) => e['paper_topic_id'] == t['id']))
              SimExercise.fromJson(m(e), const []),
          ]),
      ]),
  ],
  themes: [for (final t in J['themes'] as List) ExamTheme.fromJson(m(t))],
);

final key = GlobalKey();

Future<void> shoot(WidgetTester t, String name) async {
  final b = key.currentContext!.findRenderObject()! as RenderRepaintBoundary;
  await t.runAsync(() async {
    final img = await b.toImage(pixelRatio: 900 / 393);
    final d = await img.toByteData(format: ui.ImageByteFormat.png);
    File('shots/$name.png').writeAsBytesSync(d!.buffer.asUint8List());
    print('$name ${img.width}x${img.height}');
  });
}

Future<void> open(WidgetTester t, Widget page, {double h = 788.2, double top = 0}) async {
  t.view.padding = FakeViewPadding(top: top * 2);
  t.view.physicalSize = Size(393 * 2, h * 2);
  t.view.devicePixelRatio = 2;
  addTearDown(t.view.reset);
  final profile = ProfileCubit(_P(), NoAnalytics());
  await profile.load();
  final content = ContentCubit(_C());
  await content.loadUnits(stream: 'math_tech');
  await t.runAsync(() async {
    await t.pumpWidget(EasyLocalization(
      supportedLocales: const [Locale('ar', 'DZ'), Locale('en', 'US')],
      startLocale: const Locale('ar', 'DZ'),
      path: 'assets/translations',
      child: MultiBlocProvider(
        providers: [
          BlocProvider.value(value: profile),
          BlocProvider.value(value: content),
          BlocProvider(create: (_) => QuizCubit(_C())),
          BlocProvider(create: (_) => LessonLockCubit(_L())),
          BlocProvider(create: (_) => NotificationCubit(_N(), NoAnalytics())),
        ],
        child: ResponsiveScreenUtilInit(
          builder: (_, _) => Builder(
            builder: (context) => MaterialApp.router(
              debugShowCheckedModeBanner: false,
              theme: Themes.light.copyWith(textTheme: Themes.light.textTheme.apply(fontFamilyFallback: const ['Fb'])),
              localizationsDelegates: context.localizationDelegates,
              supportedLocales: context.supportedLocales,
              locale: context.locale,
              builder: (_, child) => RepaintBoundary(key: key, child: child),
              routerConfig: GoRouter(routes: [GoRoute(path: '/', builder: (_, _) => page)]),
            ),
          ),
        ),
      ),
    ));
    await Future<void>.delayed(const Duration(milliseconds: 300));
  });
  for (var i = 0; i < 25; i++) {
    await t.pump(const Duration(milliseconds: 100));
  }
}

Widget tab(int i, Widget body) => Builder(
  builder: (_) => Scaffold(body: SafeArea(bottom: false, child: body), bottomNavigationBar: shotNav(i)),
);

Future<void> close(WidgetTester t) async {
  await t.pumpWidget(const SizedBox());
  await t.pump(const Duration(seconds: 5));
}

void main() {
  setUpAll(() async {
    SharedPreferences.setMockInitialValues({});
    Directory('shots').createSync();
    await EasyLocalization.ensureInitialized();
    final root = Platform.environment['FLUTTER_ROOT']!;
    await font('Cairo', ['assets/fonts/Cairo.ttf']);
    await font('Tajawal', ['assets/fonts/Tajawal-Regular.ttf', 'assets/fonts/Tajawal-Medium.ttf', 'assets/fonts/Tajawal-Bold.ttf']);
    await font('Fb', ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']);
    await font('serif', ['/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf']);
    await font('MaterialIcons', ['$root/bin/cache/artifacts/material_fonts/MaterialIcons-Regular.otf']);
    final cfg = jsonDecode(File('.dart_tool/package_config.json').readAsStringSync());
    final fm = (cfg['packages'] as List).firstWhere((p) => (p['name'] as String).startsWith('flutter_math'));
    final dir = Directory('${Uri.parse(fm['rootUri'] as String).toFilePath()}/lib/katex_fonts/fonts');
    final fam = <String, List<String>>{};
    for (final f in dir.listSync()) {
      final n = f.uri.pathSegments.last;
      if (n.endsWith('.ttf')) (fam[n.split('-').first] ??= []).add(f.path);
    }
    for (final e in fam.entries) {
      await font('packages/${fm['name']}/${e.key}', e.value);
    }
  });
  setUp(() => debugDisableShadows = false);
  tearDown(() => debugDisableShadows = true);

  testWidgets('chapters', (t) async {
    await open(t, tab(1, const ChaptersScreen()));
    await t.drag(find.byType(ListView).first, const Offset(0, -106));
    await t.pump(const Duration(seconds: 1));
    await shoot(t, 'chapters');
    await close(t);
    debugDisableShadows = true;
  });

  for (final (n, xp) in [('leaderboard-1', 760), ('leaderboard-2', 880)]) {
    testWidgets(n, (t) async {
      shotLeaderboard = _B(xp);
      await open(t, tab(3, const LeaderboardScreen()), top: 14);
      await shoot(t, n);
      await close(t);
      debugDisableShadows = true;
    });
  }

  testWidgets('exam', (t) async {
    final repo = FakeExams(catalog(), marks: [
      examMark('ex_mt_2024_t1_1', 2, day: 3), examMark('ex_mt_2023_t1_3', 2.5, day: 5), examMark('ex_mt_2024_t1_4', 5.5, day: 8),
      examMark('ex_mt_2023_t1_2', 3.25, day: 9), examMark('ex_mt_2024_t1_2', 3, day: 11), examMark('ex_mt_2025_t2_3', 4, day: 13),
    ])..attempts = [examAttempt(null, 14.5, paper: 'pp_mt_2024', topic: 'pt_mt_2024_t1'), examAttempt(null, 13.25, paper: 'pp_mt_2023', topic: 'pt_mt_2023_t1')];
    await open(t, tab(2, SimulationScreen(repo: repo)), top: 6);
    final list = t.getRect(find.byType(ListView).first);
    final pos = t.state<ScrollableState>(find.byType(Scrollable).first).position;
    print('EXAM list ${list.top} ${list.bottom} max ${pos.maxScrollExtent}');
    for (var i = 0; i < 6; i++) {
      final at = (i * 393).clamp(0, pos.maxScrollExtent).toDouble();
      pos.jumpTo(at);
      await t.pump(const Duration(milliseconds: 600));
      await shoot(t, 'exam-$i');
      print('EXAM$i $at');
      if (at >= pos.maxScrollExtent) break;
    }
    await close(t);
    debugDisableShadows = true;
  });

  testWidgets('mcq', (t) async {
    final q = QuestionModel.fromJson(m(J['q']));
    await open(t, Scaffold(body: SafeArea(child: LessonQuizView(
      lesson: const LessonSummary(id: 'mt_seq_l5', order: 5, type: 'theory', title: ''),
      questions: [q, q, q, q, q],
    ))));
    await shoot(t, 'mcq-0');
    await t.tap(find.text('الانتقال فقط'));
    await t.pump(const Duration(seconds: 1));
    await t.tap(find.text('تحقّق').evaluate().isEmpty ? find.textContaining('تحق').last : find.text('تحقّق'));
    for (var i = 0; i < 20; i++) {
      await t.pump(const Duration(milliseconds: 100));
    }
    await shoot(t, 'mcq');
    await close(t);
    debugDisableShadows = true;
  });

  for (final bg in [0, 255])
  testWidgets('video$bg', (t) async {
    shotBg = Color.fromARGB(255, bg, bg, bg);
    VideoPlayerPlatform.instance = _Engine();
    final u = m((J['units'] as List)[1]);
    final l = m((u['lessons'] as List)[4])..['hook_text'] = J['hook'];
    await open(t, Scaffold(body: SafeArea(child: LessonQuizView(
      lesson: LessonSummary.fromJson(l),
      questions: [QuestionModel.fromJson(m(J['q']))],
      video: LessonVideo(url: Uri.parse('https://v.test/v.mp4'), posterUrl: '', duration: const Duration(milliseconds: 98000), aspectRatio: 720 / 1280),
    ))), top: 10);
    final r = t.getRect(find.byType(LessonVideoPlayer));
    print('VIDEO left:${r.left / 3.93}% top:${r.top / 7.882}% width:${r.width / 3.93}% height:${r.height / 7.882}%');
    await shoot(t, 'video-poster-$bg');
    await t.tap(find.byIcon(Icons.play_arrow_rounded));
    for (var i = 0; i < 12; i++) {
      await t.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 20)));
      await t.pump(const Duration(milliseconds: 100));
    }
    await shoot(t, 'video-playing-$bg');
    await close(t);
    debugDisableShadows = true;
  });
}
