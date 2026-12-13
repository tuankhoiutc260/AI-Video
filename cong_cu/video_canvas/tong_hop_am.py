"""Sound effects and music synthesised with numpy: nothing to license.
    import tong_hop_am; tong_hop_am.setup(seconds); from tong_hop_am import *
then place() sounds on the `music` / `fx` buses and call master()."""
import wave
import numpy as np

SR = 44100
N, rng, music, fx, send = 0, None, None, None, None


def setup(seconds):
    global N, rng, music, fx, send
    N = int(SR * seconds)
    rng = np.random.default_rng(7)
    music, fx, send = np.zeros((N, 2)), np.zeros((N, 2)), np.zeros(N)


def place(bus, start, mono, gain=1.0, pan=0.0, verb=0.0):
    i = int(start * SR)
    if i >= N or i < 0:
        return
    m = mono[:N - i] * gain
    bus[i:i + len(m), 0] += m * np.sqrt((1 - pan) / 2) * 1.414
    bus[i:i + len(m), 1] += m * np.sqrt((1 + pan) / 2) * 1.414
    send[i:i + len(m)] += m * verb


tt = lambda d: np.arange(int(d * SR)) / SR
tone = lambda f: np.sin(2 * np.pi * np.cumsum(f) / SR)       # f = frequency per sample


def band(x, lo, hi):
    s = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    s *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    return np.fft.irfft(s, len(x))


def noise(d, lo, hi):
    x = band(rng.standard_normal(int(d * SR)), lo, hi)
    return x / (np.abs(x).max() + 1e-9)


def kick():
    t = tt(.32)
    return tone(48 + 120 * np.exp(-t * 34)) * np.exp(-t * 11) + noise(.32, 2000, 7000) * np.exp(-t * 300) * .4


def clap():
    t = tt(.22)
    env = sum(np.exp(-np.maximum(t - d, 0) * 90) * (t >= d) for d in (0, .011, .023)) / 2 + np.exp(-t * 18) * .5
    return noise(.22, 900, 6500) * env


def hat(open_=False):
    d = .2 if open_ else .05
    return noise(d, 7000, 16000) * np.exp(-tt(d) * (16 if open_ else 80))


def bass(f, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3))
    return np.tanh(x * 1.6) * np.minimum(1, t / .008) * np.exp(-t * 3.5) * np.minimum(1, (d - t) / .02)


def pluck(f, d=.35):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t + 1.8 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 18))) * np.exp(-t * 11)


def impact(big=1.0):
    t = tt(1.6)
    sub = np.tanh(tone(34 + 90 * np.exp(-t * 16)) * 2.4) * np.exp(-t * 2.8 / big)
    crack = noise(1.6, 200, 9000) * np.exp(-t * 22)
    tail = noise(1.6, 80, 1400) * np.exp(-t * 4) * .35
    return sub + crack * .7 + tail


def whoosh(d, up=True):
    t = tt(d)
    p = t / d
    a, b, c = noise(d, 150, 700), noise(d, 700, 2600), noise(d, 2600, 11000)
    k = p if up else 1 - p
    x = a * np.clip(1 - 2 * k, 0, 1) + b * (1 - np.abs(2 * k - 1)) + c * np.clip(2 * k - 1, 0, 1)
    return x * np.sin(np.pi * p ** (1.6 if up else .6)) ** 2


def riser(d):
    t = tt(d)
    p = t / d
    saw = lambda f: 2 * ((np.cumsum(f) / SR) % 1) - 1
    x = band(saw(110 * 2 ** (p * 2.5)) + saw(111.6 * 2 ** (p * 2.5)), 200, 5000) * .5
    x += noise(d, 1500, 12000) * p ** 2 * .9
    tremolo = .65 + .35 * np.sin(2 * np.pi * np.cumsum(6 + 18 * p) / SR)
    return x * p ** 1.7 * tremolo


def pop(f):
    t = tt(.09)
    return tone(f * (1 + .8 * np.exp(-t * 60))) * np.exp(-t * 42)


def bell(f, d=2.2):
    t = tt(d)
    return sum(np.sin(2 * np.pi * f * r * t) * a * np.exp(-t * (1.6 + r * .8)) for r, a in ((1, 1), (2.76, .45), (5.4, .2), (8.9, .08)))


def slide(f0, f1, d, wob=0.0):
    t = tt(d)
    f = f0 * (f1 / f0) ** (t / d) * (1 + wob * np.sin(2 * np.pi * 14 * t))
    return tone(f) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .04)


def boing(f, d=.4):
    t = tt(d)
    return tone(f * (1 + .55 * t / d + .22 * np.sin(2 * np.pi * 19 * t) * np.exp(-t * 7))) * np.exp(-t * 7)


def splat():
    t = tt(.3)
    return noise(.3, 120, 1800) * np.exp(-t * 16) + tone(220 * np.exp(-t * 14) + 40) * np.exp(-t * 9)


def flutter(d):
    t = tt(d)
    return noise(d, 250, 2500) * (.5 + .5 * np.sin(2 * np.pi * 9 * t)) ** 3 * np.minimum(1, t / .1) * np.minimum(1, (d - t) / .1)


def pad(freqs, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.003 * t) for f in freqs) / len(freqs)
    return x * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .6)


def master(path, STOP=(), fade=.6):
    """Mix the buses (STOP = silent windows for the music), add reverb, write a 16-bit wav."""
    gate, ramp = np.ones(N), int(.04 * SR)
    for a, b in STOP:
        i, j = int(a * SR), int(b * SR)
        gate[i:j] = 0
        gate[i - ramp:i] = np.linspace(1, 0, ramp)
    ir_t = tt(1.4)
    ir = noise(1.4, 250, 6000) * np.exp(-ir_t * 3.6)
    size = 1 << int(np.ceil(np.log2(N + len(ir))))
    wet = np.fft.irfft(np.fft.rfft(send, size) * np.fft.rfft(ir, size), size)[:N] * .03
    mix = music * gate[:, None] + fx + wet[:, None] * gate[:, None]
    mix = np.tanh(mix * 1.3)
    mix *= .66 / np.abs(mix).max()
    mix[-int(fade * SR):] *= np.linspace(1, 0, int(fade * SR))[:, None]
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((mix * 32767).astype('<i2').tobytes())
