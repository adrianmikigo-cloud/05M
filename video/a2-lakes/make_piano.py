# Spokojne pianino generowane lokalnie (własna kompozycja, bez cudzych nagrań).
import numpy as np
import wave

SR = 44100


def note(freq, dur, amp=0.25):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 2.2) * (1 - np.exp(-t * 80))  # szybki atak, długie wybrzmienie
    sig = sum((1 / k) * np.sin(2 * np.pi * freq * k * t) for k in range(1, 5))
    return amp * env * sig / 2


def f(midi):
    return 440 * 2 ** ((midi - 69) / 12)


# progresja C – Am – F – G, arpeggio ósemkowe, ~72 BPM
chords = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]]
step = 0.42
total = 30.0
out = np.zeros(int(SR * (total + 3)))
pos = 0.0
bar = 0
while pos < total:
    ch = chords[bar % 4]
    for i in range(8):
        midi = ch[[0, 1, 2, 3, 2, 1, 2, 3][i]] + (12 if i >= 4 and bar % 2 else 0)
        s = int(SR * (pos + i * step))
        n = note(f(midi), 3.0, 0.22 if i % 4 == 0 else 0.14)
        out[s:s + len(n)] += n[: len(out) - s]
    pos += 8 * step
    bar += 1

out = out[: int(SR * total)]
fade = int(SR * 2.5)
out[-fade:] *= np.linspace(1, 0, fade)
out = out / max(1e-6, np.abs(out).max()) * 0.7
pcm = (out * 32767).astype(np.int16)
with wave.open("piano.wav", "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("ok", len(out) / SR)
