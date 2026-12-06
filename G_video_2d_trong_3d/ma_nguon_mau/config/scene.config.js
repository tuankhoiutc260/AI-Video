// Central configuration for GOLDEN LINE 10 s demo. Everything tweakable lives here.
// World: right-handed, Y up, metres. Track runs along Z (x = 0). The locomotive faces +Z.
// The "camera side" of the track is -X, the station platform is on the +X side.

export const VIDEO = { width: 1080, height: 1920, fps: 30, durationInFrames: 300 };

// Quality presets (selected with the `quality` prop). `preview` is cheap enough for an i7-8565U.
export const QUALITY = {
  preview: { shadowMap: 1024, grass: 8000, groundLeaves: 2500, treeDensity: 0.55, farTrees: 0, antialias: false, hdriSize: 0 },
  final: { shadowMap: 2048, grass: 26000, groundLeaves: 7000, treeDensity: 1.0, farTrees: 0, antialias: true, hdriSize: 0 },
};

export const LOCO_PATH = { z0: -7.0, v0: 0.5, accel: 0.1 }; // z(t) = z0 + v0 t + accel t^2 / 2   (m, s)
export const RAIL_Y = 0.3;                                    // height of rail head above ground

// Expression timeline for Character (existing kit presets only).
export const EXPRESSION = [
  { id: 'neutral', from: 0, to: 163 },
  { id: 'surprised', from: 164, to: 198 },
  { id: 'happy_wave', from: 199, to: 299 },
];

// Camera shots. mode 'world' = world coordinates; 'loco' = offset from the locomotive origin (follows it).
// pos/target: [from, to] interpolated with smooth ease over the shot. fov = vertical degrees.
export const SHOTS = [
  { id: 'S1_wide', from: 0, to: 74, dof: 12, shake: 0.012,
    pos: { mode: 'world', a: [-13.5, 2.2, -22.0], b: [-9.5, 2.5, -15.0] },
    target: { mode: 'loco', a: [-0.4, 2.9, 0.0], b: [-1.0, 3.3, -3.0] }, fov: [58, 40] },
  { id: 'S2_wheels', from: 75, to: 149, dof: 30, shake: 0.02,
    pos: { mode: 'world', a: [-7.6, 1.0, -4.4], b: [-7.0, 1.1, -2.4] },
    target: { mode: 'loco', a: [-0.8, 1.35, 0.7], b: [-0.8, 1.4, 1.9] }, fov: [50, 48] },
  { id: 'S3_character', from: 150, to: 224, dof: 26, shake: 0.008,
    pos: { mode: 'loco', a: [-7.4, 3.5, -2.0], b: [-6.4, 3.5, -2.7] },
    target: { mode: 'loco', a: [-1.2, 3.45, -3.4], b: [-1.2, 3.45, -3.4] }, fov: [36, 32] },
  { id: 'S4_push', from: 225, to: 299, dof: 34, shake: 0.006,
    pos: { mode: 'loco', a: [-5.9, 3.45, -3.0], b: [-4.3, 3.5, -3.35] },
    target: { mode: 'loco', a: [-1.2, 3.55, -3.4], b: [-1.2, 3.6, -3.4] }, fov: [30, 25] },
];

// Character's window position in locomotive-local coordinates.
export const CHARACTER = { pos: [-0.65, 2.15, -3.5], height: 1.77, width: 1.095, pixel: { w: 672, h: 1088 } };

// Station extras (2D kit presets) standing on the platform: [file, x, z, height m]
export const EXTRAS = [];   // extra flat 2D characters standing in the scene: ['file', x, z, height]

export const SUN = { elevationDeg: 23, azimuthDeg: 215, color: '#ffc58a', intensity: 3.4 }; // azimuth measured from +X toward +Z, degrees
export const FOG = { color: '#d8c3a2', density: 0.0105 };
export const EXPOSURE = 0.8;

export const PATHS = { smokeFrames: 'render/smoke', frames: 'render/frames', output: 'output/DEMO_10S.mp4', audio: 'assets/audio/ambience.wav' };

// ---- script-driven timeline (see scripts/bien-dich-kich-ban.mjs). Arrays/objects are mutated in place so every importer sees it.
import ACTIVE from './timeline.active.js';
export const SCENE = { id: 'ga_tau', smoke: { mode: 'chuff' }, noTrees: null };
export const CAPTIONS = [];
export function applyTimeline(tl) {
  if (!tl || tl.default) { SCENE.noTrees = [[[-9.5, -16.5], [0, -9]], [[-7.0, -12.5], [0, -4]]]; return; }
  VIDEO.durationInFrames = tl.totalFrames;
  SHOTS.splice(0, SHOTS.length, ...tl.shots); EXPRESSION.splice(0, EXPRESSION.length, ...tl.expression); CAPTIONS.splice(0, CAPTIONS.length, ...tl.captions);
  Object.assign(LOCO_PATH, tl.loco); CHARACTER.pos.splice(0, 3, ...tl.character.pos);
  SCENE.id = tl.scene; SCENE.smoke = tl.smoke; SCENE.noTrees = tl.noTrees;
}
applyTimeline(ACTIVE);
