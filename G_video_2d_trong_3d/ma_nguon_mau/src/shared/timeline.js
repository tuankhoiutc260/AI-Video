// Deterministic helpers shared by Three.js, Pixi, Babylon and Remotion: everything is a pure function of the frame.
import { LOCO_PATH, SHOTS, EXPRESSION, VIDEO, RAIL_Y } from '../../config/scene.config.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => t * t * (3 - 2 * t);
export const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// ---- locomotive motion --------------------------------------------------------------------
export const locoZ = (f) => {
  const t = f / VIDEO.fps;
  return LOCO_PATH.z0 + LOCO_PATH.v0 * t + 0.5 * LOCO_PATH.accel * t * t;
};
export const DRIVER_R = 0.95;
export const wheelAngle = (f, r) => (locoZ(f) - LOCO_PATH.z0) / r;
export const CHUFF_SPACING = 1.5; // metres travelled between exhaust beats
export const isChuffFrame = (f) => f > 0 && Math.floor((locoZ(f) - LOCO_PATH.z0) / CHUFF_SPACING) > Math.floor((locoZ(f - 1) - LOCO_PATH.z0) / CHUFF_SPACING);
export const chuffFrames = () => Array.from({ length: VIDEO.durationInFrames }, (_, f) => f).filter(isChuffFrame);
export const chuffAt = (f) => Math.floor((locoZ(f) - LOCO_PATH.z0) / CHUFF_SPACING) > Math.floor((locoZ(f - 1) - LOCO_PATH.z0) / CHUFF_SPACING);
export const chimneyWorld = (f) => [0, RAIL_Y + 4.6, locoZ(f) + 4.35];
export const toWorld = (local, f) => [local[0], local[1] + RAIL_Y, local[2] + locoZ(f)];

// ---- camera ---------------------------------------------------------------------------------
const noise = (f, s) => Math.sin(f * 0.173 + s) + 0.6 * Math.sin(f * 0.311 + s * 2.1) + 0.35 * Math.sin(f * 0.57 + s * 3.7);
export function shotAt(f) {
  const frame = clamp(Math.round(f), 0, VIDEO.durationInFrames - 1);
  return SHOTS.find((s) => frame >= s.from && frame <= s.to) || SHOTS[SHOTS.length - 1];
}
const resolve = (spec, u, f) => {
  const v = lerp3(spec.a, spec.b, u);
  return spec.mode === 'loco' ? toWorld(v, f) : v;
};
export function cameraAt(f) {
  const s = shotAt(f);
  const u = ease(clamp((f - s.from) / Math.max(1, s.to - s.from)));
  const pos = resolve(s.pos, u, f);
  const target = resolve(s.target, u, f);
  const k = s.shake;
  const j = [noise(f, 1) * k, noise(f, 5) * k * 0.7, noise(f, 9) * k];
  return {
    shot: s.id,
    pos: [pos[0] + j[0], pos[1] + j[1], pos[2] + j[2]],
    target: [target[0] + j[0] * 0.4, target[1] + j[1] * 0.4, target[2] + j[2] * 0.4],
    fov: lerp(s.fov[0], s.fov[1], u),
    dof: s.dof ?? 0,
    focus: Math.hypot(pos[0] - target[0], pos[1] - target[1], pos[2] - target[2]),
  };
}

// ---- 2D character expression -----------------------------------------------------------------------
export function expressionAt(f) {
  const idx = EXPRESSION.findIndex((e) => f >= e.from && f <= e.to);
  const i = idx < 0 ? EXPRESSION.length - 1 : idx;
  const cur = EXPRESSION[i];
  const prev = EXPRESSION[i - 1];
  const x = f - cur.from;
  const fade = prev ? clamp(x / 4) : 1; // 4-frame cross-fade
  return { id: cur.id, prev: prev ? prev.id : null, fade, sinceChange: x, index: i };
}
