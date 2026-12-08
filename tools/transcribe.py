"""Word timestamps for a voiceover, to time a scene's captions (PH list) to the voice.

Usage: HF_HUB_DISABLE_XET=1 python3 tools/transcribe.py voice.wav words.json [model] [start_s end_s]
Needs: pip install faster-whisper, ffmpeg, and huggingface.co reachable.
HF_HUB_DISABLE_XET=1 avoids the Xet CDN, which the cloud environment blocks.
Whisper sometimes skips the first seconds: transcribe that part again with start/end.
"""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else "medium"
a, b = (float(sys.argv[4]), float(sys.argv[5])) if len(sys.argv) > 5 else (0.0, None)
# decode with ffmpeg (avoids PyAV version issues)
raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", src, "-ar", "16000", "-ac", "1", "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(raw, dtype=np.float32)[int(a * 16000): None if b is None else int(b * 16000)]
m = WhisperModel(model, device="cpu", compute_type="int8")
segs, _ = m.transcribe(audio, language="ar", word_timestamps=True, vad_filter=False,
                       initial_prompt="الدالة اللوغارتمية ln الدالة الأسية e^x")
words = []
for s in segs:
    print(f"[{s.start + a:.2f}-{s.end + a:.2f}] {s.text}")
    words += [[round(w.start + a, 2), round(w.end + a, 2), w.word.strip()] for w in s.words]
json.dump(words, open(out, "w"), ensure_ascii=False)
# silences help correct Whisper's word starts (they drift to the end of the previous pause)
sil = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", "silencedetect=n=-35dB:d=0.25", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
print("silences:", " ".join(l.split("silence_")[1].strip() for l in sil.splitlines() if "silence_" in l))
