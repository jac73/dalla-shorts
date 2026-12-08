#!/usr/bin/env python3
"""Word timestamps for a Darija/Arabic voiceover, the one way that works here.

Usage:  HF_HUB_DISABLE_XET=1 python3 tools/transcribe.py reels/NN-x/voice.wav
Writes  reels/NN-x/voice.words.json  ([{"w","s","e"}...]) and prints a line view.

Why this exact setup (each was a failure once):
- HF_HUB_DISABLE_XET=1: the Xet CDN is blocked by the proxy; plain HF download works.
- audio decoded by ffmpeg into numpy: PyAV inside faster-whisper chokes on some WAVs.
- model "medium", int8, language "ar": small/base mangle Darija; large is too slow on CPU.
"""
import json, os, subprocess, sys
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
import numpy as np
from faster_whisper import WhisperModel

src = sys.argv[1]
out = os.path.splitext(src)[0] + ".words.json"
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                     check=True, capture_output=True).stdout
audio = np.frombuffer(pcm, np.int16).astype(np.float32) / 32768.0
model = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=os.cpu_count())
segs, _ = model.transcribe(audio, language="ar", word_timestamps=True, beam_size=5, vad_filter=False)
words = []
for s in segs:
    for w in s.words:
        words.append({"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)})
    print(f"{s.start:6.2f}-{s.end:6.2f} {s.text.strip()}", flush=True)
json.dump(words, open(out, "w"), ensure_ascii=False, indent=0)
print("wrote", out, len(words), "words")
