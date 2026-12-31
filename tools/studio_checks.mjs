// What a reel must pass before it is handed to the owner (tools/studio.mjs).
// Each function returns the problems found, in words. Pure: no files, no
// network.

const KINDS = {
  viral: { words: [30, 90], seconds: [12, 60] },
  lesson: { words: [110, 380], seconds: [50, 210] },
};

const words = (text) => text.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

/** Signs, digits and Latin letters: the voice reads words, not maths. */
const SIGNS = /[A-Za-z]+|[\d٠-٩]+|[=+*/^_<>√∞×÷²³≤≥≠±−→%|{}\\]/g;

export function scriptProblems(data, kind) {
  const problems = [];
  const script = (data.script ?? '').trim();
  const [least, most] = KINDS[kind].words;
  const count = words(script);
  if (!script) problems.push('"script" is empty: the words to be said, and nothing else.');
  else if (count < least || count > most) problems.push(`"script" has ${count} words; a ${kind} reel needs ${least} to ${most}.`);
  if (script.length > 3000) problems.push(`"script" has ${script.length} characters; the voice takes 3000 at most.`);
  const signs = [...new Set(script.match(SIGNS) ?? [])];
  if (signs.length) problems.push(`Write the maths of "script" the way it is said (أُو آن، إيكس مربع، سبعطاش), not: ${signs.slice(0, 12).join(' ')}`);
  if (/https?:|[#@«»]/.test(script)) problems.push('"script" is only what the voice says: no link, hashtag, @ or «».');
  for (const field of ['title', 'hook']) {
    if (!(data[field] ?? '').trim()) problems.push(`"${field}" is empty.`);
  }
  return [...problems, ...postProblems(data, kind)];
}

export function postProblems({ caption = '', first_comment = '' }, kind) {
  const problems = [];
  const tags = caption.match(/#[\p{L}\p{N}_]+/gu) ?? [];
  if (!caption.trim()) problems.push('"caption" is empty.');
  const text = caption.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim();
  if (text.length > 200) problems.push(`"caption" has ${text.length} characters before its hashtags: the owner posts one short sentence, 200 at most.`);
  if (tags.length < 3 || tags.length > 5) problems.push(`"caption" has ${tags.length} hashtags; use 3 to 5.`);
  if (kind === 'viral' && /رابط/.test(caption)) problems.push('«رابط» goes in "first_comment", not in the caption (docs/shareable-reels.md).');
  if (!/رابط/.test(first_comment)) problems.push('"first_comment" must ask for the comment «رابط».');
  if (first_comment.length > 1000) problems.push('"first_comment" is longer than 1000 characters.');
  return problems;
}

/** [info]: ffprobe's JSON (streams and format). */
export function videoProblems(info, kind) {
  const problems = [];
  const video = info.streams?.find((s) => s.codec_type === 'video');
  const audio = info.streams?.find((s) => s.codec_type === 'audio');
  const seconds = +(info.format?.duration ?? 0);
  const megabytes = +(info.format?.size ?? 0) / 1e6;
  const [least, most] = KINDS[kind].seconds;
  if (!video || video.codec_name !== 'h264' || video.pix_fmt !== 'yuv420p') problems.push('The picture must be H.264, yuv420p (render.js makes it).');
  if (video && (video.width !== 1080 || video.height !== 1920)) problems.push(`The picture is ${video.width}×${video.height}, not 1080×1920.`);
  if (!audio || audio.codec_name !== 'aac') problems.push('The sound must be AAC: is there a voice in the render?');
  if (seconds < least || seconds > most) problems.push(`The video is ${seconds.toFixed(1)} s; a ${kind} reel is ${least} to ${most} s.`);
  if (megabytes > 49) problems.push(`The file is ${megabytes.toFixed(0)} MB; Telegram and the storage take 50. Encode it again with a higher -crf.`);
  return problems;
}

/** [files]: { name: text } of the reel's folder. The two rules of CLAUDE.md. */
export function sceneProblems(files, kind) {
  const problems = [];
  const scene = files['index.html'];
  if (!scene) return ['index.html is missing.'];
  if (/id="hdr"/.test(scene)) problems.push('index.html has a header strip (id="hdr"): new reels have none.');
  if (/تابع/.test(scene)) problems.push('index.html has the old footer («تابع دالة…»): use templates/quiz-footer.html.');
  if (kind === 'lesson' && !/\bAPP_END\s*=\s*[\d.]+/.test(scene)) problems.push('index.html has no APP_END: where the app\'s copy stops.');
  return problems;
}

/** Is this folder right for this reel, and is its number free? */
export function folderProblems(folder, { kind, lesson, taken = [] }) {
  if (kind === 'lesson') {
    return folder === `lessons/${lesson.id}` ? [] : [`The folder of this lesson is lessons/${lesson.id}, not ${folder}.`];
  }
  const number = /^reels\/(\d\d)-[a-z0-9-]+$/.exec(folder ?? '')?.[1];
  if (!number) return [`"folder" must look like reels/25-birthday, not ${folder}.`];
  const other = taken.find((name) => name !== folder && name.startsWith(`reels/${number}-`));
  return other ? [`Number ${number} is taken by ${other}: use the next free one.`] : [];
}
