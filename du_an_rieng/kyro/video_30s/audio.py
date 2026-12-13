"""Soundtrack of the 30 s cut, synthesised with numpy (nothing to license). python audio.py out.wav"""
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


FLOAT = [(S('moon', .25), S('moon', 3.2)), (S('plutoJump', .15), S('plutoReveal') - .6), (S('rockJump', .2), S('ending', 3.0))]
STOP = [(S('plutoReveal') - .5, S('plutoReveal')), (S('rockJump') - .2, S('rockJump', .2))]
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

for s in SHOTS[1:]:
    if s['id'] not in ('plutoStack', 'plutoReveal'):
        cue(s['id'], -.07, whoosh(.3), .4)

# hook: hit on the first frame, rising slide, three answer pops
cue('hook', 0, impact(1.1), .8, verb=.3)
cue('hook', 0, boing(260, .5), .6)
cue('hook', .05, slide(400, 1300, 3.0, .03), .14, verb=.5)
for i, f in enumerate((660, 830, 990)):
    cue('hook', .35 + i * .3, pop(f), .55, pan=-.5 + .5 * i)
cue('hook', 2.6, bell(1760, 1.0), .2, verb=.5)

# jumps
cue('moon', .25, boing(300, .35), .55)
cue('moon', .3, slide(300, 900, 1.4, .015), .15, verb=.4)
cue('moon', .25 + 1.52, bell(1318.5, 1.2), .25, verb=.6)
cue('moon', .25 + 3.03, kick(), .8)
cue('moon', .25 + 3.03, noise(.18, 200, 3000) * np.exp(-tt(.18) * 30), .4)

cue('plutoIn', .35, riser(1.2), .5, verb=.2)
cue('plutoIn', .9, pop(520), .5)
cue('plutoJump', .15, impact(1.4), 1.0, verb=.3)
cue('plutoJump', .2, flutter(1.6), .35)
cue('plutoJump', .25, slide(300, 900, 3.5, .015), .15, verb=.4)
cue('plutoJump', 1.4, slide(700, 900, 1.5, .08), .1, pan=.5, verb=.4)

cue('plutoReveal', 0, impact(1.9), 1.05, verb=.4)
for k, f in enumerate((880, 1108.7, 1318.5, 1760)):
    cue('plutoReveal', k * .05, bell(f, 1.6), .26, pan=-.6 + .4 * k, verb=.6)
cue('plutoReveal', 1.1, pop(1200), .35, verb=.4)
for k in range(3):
    cue('plutoStack', .17 + k * .3, pop(420 * 1.26 ** k), .7, verb=.3)
    cue('plutoStack', .17 + k * .3, kick(), .35)

cue('rockIn', 0, impact(.9), .6, verb=.5)
cue('rockIn', 1.0, splat(), .5)
cue('rockIn', 1.5, slide(330, 180, .65), .3)
cue('rockJump', .2, impact(1.3), .95, verb=.4)
cue('rockJump', .2, boing(220, .5), .6)
cue('rockJump', .25, slide(260, 1100, 5.0, .02), .14, verb=.6)
cue('rockJump', .4, flutter(2.0), .3)
cue('rockJump', 3.6, pad([220, 233.08, 329.63], 2.0), .35, verb=.6)
cue('rockJump', 3.6, bell(440, 2.0), .3, verb=.7)
cue('ending', .1, impact(.8), .5, verb=.5)
cue('ending', .8, bell(1318.5, 1.6), .3, verb=.6)

master(sys.argv[1], STOP, fade=.15)
print('audio ok', round(acc, 2), 's')
