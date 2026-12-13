"""Soundtrack for the long video, all synthesised with numpy (nothing to license).
Cues are placed relative to the shots in timeline.json, so picture and sound share one timing."""
import json, os, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SHOTS = json.load(open(os.path.join(HERE, 'timeline.json')))
at, acc = {}, 0.0
for s in SHOTS:
    at[s['id']] = (acc, s['dur'])
    acc += s['dur']

sys.path.insert(0, os.path.join(HERE, '..', '..', '..', 'cong_cu', 'video_canvas'))
import tong_hop_am
tong_hop_am.setup(acc)
from tong_hop_am import *


def S(shot, off=0.0):
    return at[shot][0] + off


def cue(shot, off, sound, gain, **kw):
    place(fx, S(shot, off), sound, gain, **kw)


# ---- music: bouncy bed; it thins to a floating pad whenever Kyro is in the air ----
FLOAT = [(S('moonJump', .6), S('moonJump', 4.4)), (S('plutoJump', .25), S('plutoJump', 8.1)), (S('rockJump', .3), S('finale'))]
STOP = [(S('jupiterSlam') - .35, S('jupiterSlam', .45)), (S('plutoReveal') - .6, S('plutoReveal')), (S('rockJump') - .25, S('rockJump', .3))]
beat = .5
for i in range(int(acc / (beat / 2))):
    t = i * beat / 2
    if any(a <= t < b for a, b in STOP):
        continue
    root = [55.0, 55.0, 43.65, 49.0][int(t / 2) % 4]
    airy = any(a <= t < b for a, b in FLOAT)
    if i % 2 == 0 and not airy:
        place(music, t, kick(), .55)
        place(music, t, bass(root * 2, beat * .4), .3)
    elif not airy:
        place(music, t, hat(), .12, pan=.3)
    if i % 4 == 2 and not airy:
        place(music, t, clap(), .28, verb=.3)
    if not airy or i % 2 == 0:
        arp = [440, 659.25, 554.37, 880, 659.25, 739.99, 554.37, 987.77]
        place(music, t, pluck(arp[(i + int(t / 8) * 3) % 8] * (2 if airy else 1), .5 if airy else .22), .1 if airy else .11, pan=(-1) ** i * .45, verb=.6 if airy else .3)
for a, b in FLOAT:
    place(music, a, pad([220, 277.18, 329.63, 440], b - a), .16, verb=.5)

# ---- shot changes ----
for s in SHOTS[1:]:
    if s['id'] not in ('earthJump', 'jupiterJump', 'plutoStack', 'plutoReveal'):
        cue(s['id'], -.07, whoosh(.3), .4)

# ---- hook ----
cue('hook', 0, impact(1.0), .7, verb=.3)
cue('hook', 0, boing(260, .5), .6)
cue('hook', .05, slide(400, 1300, 2.8, .03), .16, verb=.5)
cue('hook', .1, flutter(1.6), .35)
cue('hook', 1.8, bell(880, 1.2), .3, verb=.6)

# ---- jumps ----
def jump(shot, start, air, pitch):
    cue(shot, start - .25, slide(420, 220, .22), .2)
    cue(shot, start, boing(pitch, .35), .55)
    cue(shot, start, whoosh(min(.5, air)), .3)
    if air > 1:
        up = min(air / 2, 4)
        cue(shot, start + .05, slide(300, 900, up, .015), .15, verb=.4)
        cue(shot, start + air / 2 + .1, slide(900, 320, up * .9, .015), .12, verb=.4)
        cue(shot, start + air / 2, bell(1318.5, 1.4), .25, verb=.6)
    cue(shot, start + air, kick(), .8)
    cue(shot, start + air, splat() if air < .3 else noise(.18, 200, 3000) * np.exp(-tt(.18) * 30), .4)


V = 2.4261
air = lambda g: 2 * V / g
for k in (.45, 1.75):
    jump('earthJump', k, air(9.8), 360)
for k in (.7, 1.6):
    jump('jupiterJump', k, air(23.1), 190)
for k in (.5, 2.1):
    jump('marsJump', k, air(3.7), 330)
jump('moonJump', .6, air(1.6), 300)
jump('plutoJump', .25, air(.62), 240)

# ---- world by world ----
cue('earthIn', .1, pop(700), .4)
cue('earthIn', .6, pop(990), .4)
cue('earthIn', 1.8, slide(520, 210, .5), .3, verb=.2)
for i in range(3):
    cue('earthOut', .1 + i * .5, boing(420 + 60 * i, .3), .35)
cue('earthOut', .05, bell(880, .8), .3, verb=.3)

cue('jupiterAsk', .1, slide(500, 250, .5), .25)
cue('jupiterAsk', .7, pop(880), .5)
cue('jupiterAsk', .9, pop(440), .5)
for i in range(3):
    cue('jupiterAsk', 1.0 + i, pluck(1318.5, .2), .5, verb=.3)
    cue('jupiterAsk', 1.0 + i, pop(2200), .2)
cue('jupiterSlam', 0, slide(1400, 200, .45), .45)
cue('jupiterSlam', .45, impact(1.7), 1.0, verb=.3)
cue('jupiterSlam', .46, splat(), .8)
cue('jupiterSlam', .5, noise(.6, 60, 900) * np.exp(-tt(.6) * 5), .6, verb=.4)
for k in range(9):
    cue('jupiterSlam', .5 + k * .035, pop(900 + 90 * k), .14, pan=.2)
cue('jupiterOut', .05, bell(440, 1.0), .3, verb=.3)
cue('jupiterOut', .25, splat(), .7)

cue('marsIn', .1, pop(660), .4)
cue('marsIn', .2, noise(1.6, 300, 2200) * np.hanning(int(1.6 * SR)), .2, pan=-.4)
cue('marsOut', .05, bell(987.77, .9), .3, verb=.3)
cue('moonIn', .1, bell(1174.66, 1.4), .25, verb=.6)
cue('moonOut', 0, slide(280, 900, 1.2, .03), .2, verb=.4)
cue('moonOut', .1, flutter(1.8), .25)
cue('moonOut', .05, bell(1318.5, 1.0), .3, verb=.4)

# ---- the Pluto guess ----
for i, f in enumerate((660, 830, 990)):
    cue('guess', .7 + i * .35, pop(f), .55, pan=-.5 + .5 * i)
for i in range(3):
    cue('guess', 2.0 + i, pluck(880, .2), .5, verb=.3)
    cue('guess', 2.5 + i, pluck(1108.7, .2), .35, verb=.3)
cue('guess', 3.6, riser(1.4), .4)
cue('guess', 5.0, impact(.7), .55, verb=.3)
cue('guess', 5.0, bell(1760, 1.0), .25, verb=.5)

cue('plutoIn', .9, riser(1.1), .55, verb=.2)
cue('plutoIn', .92, pop(520), .5)
cue('plutoJump', .25, impact(1.4), 1.0, verb=.3)
cue('plutoJump', .3, flutter(1.8), .35)
cue('plutoJump', 2.0, slide(700, 900, 1.5, .08), .12, pan=.5, verb=.4)
cue('plutoJump', .25 + 4.6, whoosh(.8), .5, verb=.3)
cue('plutoJump', 6.2, pop(2400), .2, pan=.6)

cue('plutoReveal', 0, impact(1.9), 1.05, verb=.4)
for k, f in enumerate((880, 1108.7, 1318.5, 1760)):
    cue('plutoReveal', k * .05, bell(f, 1.6), .26, pan=-.6 + .4 * k, verb=.6)
for k in range(6):
    cue('plutoReveal', .25 + k * .09, pop(1200 + 220 * k), .2, pan=(-1) ** k * .6, verb=.5)
for k in range(3):
    cue('plutoStack', .37 + k * .4, pop(420 * 1.26 ** k), .7, verb=.3)
    cue('plutoStack', .37 + k * .4, kick(), .35)
cue('plutoStack', 2.0, bell(1318.5, 1.2), .25, verb=.5)

# ---- the rock ----
cue('rockIn', 0, impact(.9), .6, verb=.5)
cue('rockIn', 0, pad([55, 82.4, 110], 4.0), .4, verb=.3)
cue('rockIn', 1.75, splat(), .5)
cue('rockIn', 3.2, slide(330, 180, .7), .3)
cue('rockJump', .3, impact(1.3), .95, verb=.4)
cue('rockJump', .3, boing(220, .5), .6)
cue('rockJump', .35, slide(260, 1100, 5.5, .02), .14, verb=.6)
cue('rockJump', .5, flutter(2.0), .3)
cue('rockJump', 2.9, bell(880, 1.6), .25, verb=.7)
cue('rockJump', 4.9, pad([220, 233.08, 329.63], 2.0), .35, verb=.6)
cue('rockJump', 4.9, bell(440, 2.0), .3, verb=.7)
cue('rockLater', .1, pop(600), .4)
cue('rockLater', .9, impact(1.0), .6, verb=.6)
cue('rockLater', 1.6, slide(1800, 900, .5), .15, verb=.7)

# ---- recap ----
for i, f in enumerate((440, 523.25, 587.33, 659.25, 783.99)):
    cue('finale', .2 + i * .45, pluck(f * 2, .6), .45, verb=.4)
    cue('finale', .2 + i * .45, pop(f), .4)
cue('finale', 2.6, slide(300, 1600, 1.6, .03), .18, verb=.6)
cue('finale', 3.6, impact(.8), .6, verb=.4)
cue('finale', 3.9, bell(1318.5, 1.6), .3, verb=.6)

master(sys.argv[1], STOP, fade=.6)
print('audio ok', round(acc, 2), 's')
