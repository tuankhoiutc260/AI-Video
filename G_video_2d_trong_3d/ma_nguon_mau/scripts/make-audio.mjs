// Synthesises a 10 s ambience (no external audio, so no licensing): wind, rustling leaves, distant steam chuffs locked to the wheel travel.
//   node scripts/make-audio.mjs   ->  assets/audio/ambience.wav (44.1 kHz stereo 16-bit)
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './common.mjs';
import { chuffFrames } from '../src/shared/timeline.js';
import { VIDEO } from '../config/scene.config.js';

const SR = 44100, N = SR * (VIDEO.durationInFrames / VIDEO.fps);
const L = new Float32Array(N), Rr = new Float32Array(N);
let s = 99; const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; };
let lp1 = 0, lp2 = 0, lpL = 0, lpR = 0, hp = 0, prev = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const gust = 0.5 + 0.5 * Math.sin(t * 0.9) * Math.sin(t * 0.37 + 1);
  const w = rnd(); lp1 += (w - lp1) * 0.012; lp2 += (lp1 - lp2) * 0.02;                // low wind
  const wind = lp2 * (3.2 + gust * 3.2);
  const n2 = rnd(); hp = n2 - prev; prev = n2;                                         // high band = leaves
  const rustle = hp * 0.012 * (0.2 + gust) * (0.6 + 0.4 * Math.sin(t * 13.0));
  const rumble = Math.sin(t * 2 * Math.PI * 41) * 0.012 + Math.sin(t * 2 * Math.PI * 63) * 0.006;
  L[i] = wind + rustle + rumble; Rr[i] = wind * 0.92 + rustle * 1.1 + rumble;
}
// chuffs: short noise bursts with a low thump, panned slightly
for (const f of chuffFrames()) {
  const t0 = Math.round((f / VIDEO.fps) * SR), len = Math.round(SR * 0.42);
  for (let k = 0; k < len && t0 + k < N; k++) {
    const e = Math.exp(-k / (SR * 0.09)), th = Math.sin(2 * Math.PI * 58 * (k / SR)) * Math.exp(-k / (SR * 0.14));
    lpL += (rnd() - lpL) * 0.35; lpR += (rnd() - lpR) * 0.3;
    L[t0 + k] += (lpL * 0.34 + th * 0.4) * e * 1.5; Rr[t0 + k] += (lpR * 0.34 + th * 0.4) * e * 1.5;
  }
}
// normalise + fade
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(Rr[i]));
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const fade = Math.min(1, i / (SR * 0.6), (N - i) / (SR * 0.9)), g = (0.7 / peak) * fade;
  buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[i] * g * 32767))), 44 + i * 4);
  buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(Rr[i] * g * 32767))), 46 + i * 4);
}
fs.mkdirSync(path.join(ROOT, 'assets/audio'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets/audio/ambience.wav'), buf);
console.log(`[audio] ${chuffFrames().length} chuffs, ${(N / SR).toFixed(1)} s -> assets/audio/ambience.wav`);
