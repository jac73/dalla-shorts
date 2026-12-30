#!/usr/bin/env python3
"""Find where each phrase is spoken in a voiceover, for timing a reel's captions.

No Hugging Face: pauses come from ffmpeg's silencedetect, and each speech segment is
transcribed by Whisper through sherpa-onnx. The model is downloaded from the
k2-fsa/sherpa-onnx GitHub releases.

    pip install sherpa-onnx soundfile numpy
    python3 tools/align.py reels/02-suites/voice.flac            # prints one line per speech segment
    python3 tools/align.py voice.wav --json segments.json         # also writes them as JSON

Each line is `start-end  text`. Whisper's Darija is rough, but it is enough to tell
which sentence of your script sits in which segment. Copy the times into the scene's `V`
list: [start, end, 'caption words'].
"""
import argparse, json, os, re, subprocess, sys, tarfile, urllib.request

MODEL_URL = 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-{size}.tar.bz2'
CACHE = os.path.expanduser('~/.cache/dalla-shorts')


def silences(path, noise_db, min_dur):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', f'silencedetect=noise={noise_db}dB:d={min_dur}', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
    return list(zip(starts, ends))


def speech_segments(sil, total, min_speech=0.18):
    segs, prev = [], 0.0
    for a, b in sil:
        if a - prev >= min_speech:
            segs.append((prev, a))
        prev = b
    if total - prev >= min_speech:
        segs.append((prev, total))
    return segs


def model_files(size):
    d = os.path.join(CACHE, f'sherpa-onnx-whisper-{size}')
    enc, dec, tok = (os.path.join(d, f'{size}-{n}') for n in ('encoder.int8.onnx', 'decoder.int8.onnx', 'tokens.txt'))
    if not all(os.path.exists(f) for f in (enc, dec, tok)):
        os.makedirs(CACHE, exist_ok=True)
        print(f'downloading whisper-{size} from GitHub releases…', file=sys.stderr)
        with urllib.request.urlopen(MODEL_URL.format(size=size)) as r, tarfile.open(fileobj=r, mode='r|bz2') as tf:
            for m in tf:
                if m.isfile() and ('int8' in m.name or 'tokens' in m.name):
                    tf.extract(m, CACHE)
    return enc, dec, tok


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('audio')
    ap.add_argument('--model', default='small', choices=['tiny', 'base', 'small', 'medium', 'turbo'])
    ap.add_argument('--lang', default='ar')
    ap.add_argument('--noise', default=-35, type=float, help='silence threshold in dB (default -35)')
    ap.add_argument('--pause', default=0.2, type=float, help='shortest pause that splits segments, in seconds')
    ap.add_argument('--json', help='also write the segments to this file')
    args = ap.parse_args()

    import numpy as np, soundfile as sf, sherpa_onnx
    audio, sr = sf.read(args.audio, dtype='float32')
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    total = len(audio) / sr
    segs = speech_segments(silences(args.audio, args.noise, args.pause), total)

    enc, dec, tok = model_files(args.model)
    rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=enc, decoder=dec, tokens=tok, language=args.lang,
                                                     task='transcribe', num_threads=os.cpu_count() or 4)
    rows = []
    for a, b in segs:
        x = audio[max(0, int((a - .08) * sr)):int((b + .08) * sr)]
        s = rec.create_stream()
        s.set_option('max_tokens_per_second', '25')  # the default (6) truncates fast speech
        s.accept_waveform(sr, np.ascontiguousarray(x)); rec.decode_stream(s)
        rows.append({'start': round(a, 2), 'end': round(b, 2), 'text': s.result.text.strip()})
        print(f"{a:7.2f}-{b:7.2f}  {rows[-1]['text']}", flush=True)
    print(f'duration {total:.2f}s, {len(rows)} segments', file=sys.stderr)
    if args.json:
        json.dump(rows, open(args.json, 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
