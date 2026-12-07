#!/usr/bin/env python3
"""Word-level timing for a voiceover (used to sync a reel's captions and animation to the voice).

Usage:  python3 tools/voice_timing.py voice.mp3 > words.json
Output: [[start_seconds, word], ...]  (Arabic word as recognised by Whisper)

Whisper's word times are rough around pauses, so each start is snapped to the moment speech
actually resumes (ffmpeg silencedetect). Install once:  pip install faster-whisper numpy
The model (~460 MB, 'small') downloads from huggingface.co the first time.
"""
import json, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

src = sys.argv[1]
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", src, "-ar", "16000", "-ac", "1", "-f", "s16le", "-"],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

sd = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-"],
                    capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", sd)]
ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", sd)]
silences = list(zip(starts, ends))

def snap(t):
    for s, e in silences:
        if s - 0.1 <= t < e:
            return e
    return t

model = WhisperModel("small", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="ar", word_timestamps=True)
words = [[round(snap(w.start), 2), w.word.strip()] for seg in segments for w in seg.words]
json.dump(words, sys.stdout, ensure_ascii=False)
