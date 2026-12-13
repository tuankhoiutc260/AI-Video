"""Cuts a voice take into lines, puts each on its moment in the video and ducks music and effects under it.
    python tron_giong.py <voice.mp3> <lines.json> <bed.wav> <out.wav>
lines.json: [[from, to, start_in_video, whisper], ...]  (seconds)"""
import json, subprocess, sys, wave
import numpy as np

SR = 44100


def decode(path, ch):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(float).reshape(-1, ch)


voice_file, lines_file, bed_file, out_file = sys.argv[1:5]
LINES = json.load(open(lines_file, encoding='utf-8'))
src = decode(voice_file, 1)[:, 0]
bed = decode(bed_file, 2)
voice = np.zeros(len(bed))
for n, (a, b, at, soft) in enumerate(LINES, 1):
    s = src[int(max(0, a - .06) * SR):int((b + .14) * SR)].copy()
    fade = int(.02 * SR)
    s[:fade] *= np.linspace(0, 1, fade)
    s[-fade:] *= np.linspace(1, 0, fade)
    # even out the lines: whispers stay softer than shouts, but must be heard over the music
    loud = np.sqrt(np.mean(np.sort(s ** 2)[len(s) // 2:]))
    target = 10 ** ((-19 if soft else -15.5) / 20)
    s *= min(target / loud, 10)
    i = int(max(0, at - .06) * SR)
    voice[i:i + len(s)] += s[:len(voice) - i]
    print(f'line {n:2d}  {at:5.2f} -> {at + b - a:5.2f}')
voice = np.tanh(voice * 1.1) / 1.1

# duck the bed while there is speech (quick down, slower back up)
win = int(.01 * SR)
level = np.array([np.abs(voice[i:i + win]).max() for i in range(0, len(voice), win)])
want = np.where(level > .02, .32, 1.0)
want = np.minimum.reduce([np.roll(want, -k) for k in range(8)])      # start 80 ms early
g, cur = np.empty_like(want), 1.0
for i, w in enumerate(want):
    cur += (w - cur) * (.35 if w < cur else .06)
    g[i] = cur
duck = np.interp(np.arange(len(bed)), np.arange(len(g)) * win, g)

mix = bed * duck[:, None] + voice[:, None]
mix *= .84 / np.abs(mix).max()
with wave.open(out_file, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype('<i2').tobytes())
