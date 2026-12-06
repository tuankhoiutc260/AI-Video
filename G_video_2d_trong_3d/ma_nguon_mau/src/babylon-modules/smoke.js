// Babylon.js module (independent of the Three.js scene): chimney smoke + cylinder-cock steam as a transparent frame sequence.
// Why Babylon here: its CPU particle system gives gradient-driven, depth-tested smoke with manual burst emission, so every
// exhaust beat is an exact event tied to the locomotive's wheel travel. The loco is only represented by invisible depth proxies
// so the smoke is correctly hidden behind the boiler/cab. Camera + loco motion come from the same shared/timeline.js as Three.js.
import { cameraAt, locoZ, chuffAt, toWorld } from '../shared/timeline.js';
import { VIDEO, RAIL_Y, SCENE } from '../../config/scene.config.js';

const B = window.BABYLON;
const canvas = document.getElementById('c');
canvas.width = VIDEO.width; canvas.height = VIDEO.height;

// deterministic randomness (Babylon particles call Math.random)
let seed = 20261206;
Math.random = () => { seed = (seed + 0x6d2b79f5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const engine = new B.Engine(canvas, true, { preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false, stencil: false }, false);
const scene = new B.Scene(engine);
scene.useRightHandedSystem = true;                  // same handedness / axes as Three.js
scene.clearColor = new B.Color4(0, 0, 0, 0);
scene.useConstantAnimationDeltaTime = true;
const cam = new B.FreeCamera('cam', new B.Vector3(0, 2, -10), scene);
cam.fovMode = B.Camera.FOVMODE_VERTICAL_FIXED; cam.minZ = 0.1; cam.maxZ = 600;

// ---- invisible depth proxies of the locomotive ------------------------------------------------------------------
const occ = new B.StandardMaterial('occ', scene); occ.disableColorWrite = true; occ.disableLighting = true;
const loco = new B.TransformNode('loco', scene);
const proxy = (m) => { m.material = occ; m.parent = loco; return m; };
const LOCO_SCENE = SCENE.id === 'ga_tau';
if (LOCO_SCENE) {
const boiler = proxy(B.MeshBuilder.CreateCylinder('boiler', { diameter: 1.74, height: 6.2, tessellation: 24 }, scene));
boiler.rotation.x = Math.PI / 2; boiler.position.set(0, RAIL_Y + 2.75, 0.7);
const smokebox = proxy(B.MeshBuilder.CreateCylinder('sb', { diameter: 1.76, height: 1.15, tessellation: 24 }, scene));
smokebox.rotation.x = Math.PI / 2; smokebox.position.set(0, RAIL_Y + 2.75, 4.35);
proxy(B.MeshBuilder.CreateBox('cab', { width: 2.4, height: 2.8, depth: 2.3 }, scene)).position.set(0, RAIL_Y + 2.95, -3.5);
proxy(B.MeshBuilder.CreateBox('roof', { width: 2.9, height: 0.2, depth: 3.0 }, scene)).position.set(0, RAIL_Y + 4.35, -3.6);
proxy(B.MeshBuilder.CreateBox('tender', { width: 2.3, height: 2.0, depth: 4.4 }, scene)).position.set(0, RAIL_Y + 2.2, -7.2);
proxy(B.MeshBuilder.CreateBox('frame', { width: 2.3, height: 1.2, depth: 8.0 }, scene)).position.set(0, RAIL_Y + 1.4, -0.3);
proxy(B.MeshBuilder.CreateCylinder('chim', { diameterTop: 0.62, diameterBottom: 0.36, height: 1.25, tessellation: 14 }, scene)).position.set(0, RAIL_Y + 4.15, 4.35);
proxy(B.MeshBuilder.CreateSphere('dome', { diameter: 0.9, segments: 10 }, scene)).position.set(0, RAIL_Y + 3.65, 1.3);
} else {
  proxy(B.MeshBuilder.CreateBox('cabin', { width: 3.3, height: 3.4, depth: 3.5 }, scene)).position.set(0, RAIL_Y + 1.4, -3.5);
  proxy(B.MeshBuilder.CreateBox('croof', { width: 4.0, height: 1.5, depth: 4.2 }, scene)).position.set(0, RAIL_Y + 3.9, -3.5);
  proxy(B.MeshBuilder.CreateBox('chimney', { width: 0.7, height: 3.4, depth: 0.7 }, scene)).position.set(0.9, RAIL_Y + 3.5, -4.3);
}

// ---- particle texture: soft puff with a little lumpiness ----------------------------------------------------------
const tex = new B.DynamicTexture('puff', { width: 256, height: 256 }, scene, true);
{
  const g = tex.getContext(); g.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * 6.283, r = Math.random() * 34, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, s = 28 + Math.random() * 26;
    const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, 'rgba(255,255,255,0.22)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  }
  // fade everything to zero toward the quad edge so no particle shows a hard rectangle
  g.globalCompositeOperation = 'destination-in';
  const m = g.createRadialGradient(128, 128, 0, 128, 128, 120); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(0.55, 'rgba(0,0,0,0.8)'); m.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = m; g.fillRect(0, 0, 256, 256); g.globalCompositeOperation = 'source-over';
  tex.update(); tex.hasAlpha = true;
}

function system(name, capacity, cfg) {
  const ps = new B.ParticleSystem(name, capacity, scene);
  ps.particleTexture = tex; ps.emitter = new B.Vector3(0, 0, 0);
  ps.isLocal = false; ps.updateSpeed = 1 / VIDEO.fps; ps.targetStopDuration = 0; ps.blendMode = B.ParticleSystem.BLENDMODE_STANDARD;
  ps.emitRate = cfg.rate ?? 0; ps.manualEmitCount = cfg.rate ? -1 : 0;
  ps.minLifeTime = cfg.life[0]; ps.maxLifeTime = cfg.life[1];
  ps.minEmitPower = cfg.power[0]; ps.maxEmitPower = cfg.power[1];
  ps.minSize = cfg.size[0]; ps.maxSize = cfg.size[1];
  ps.minAngularSpeed = -0.5; ps.maxAngularSpeed = 0.5; ps.minInitialRotation = 0; ps.maxInitialRotation = 6.28;
  ps.gravity = new B.Vector3(...cfg.gravity);
  ps.createBoxEmitter(new B.Vector3(...cfg.dir1), new B.Vector3(...cfg.dir2), new B.Vector3(-0.08, 0, -0.08), new B.Vector3(0.08, 0.1, 0.08));
  cfg.size.length && cfg.sizeGrad.forEach(([k, v]) => ps.addSizeGradient(k, v));
  cfg.colors.forEach(([k, c]) => ps.addColorGradient(k, new B.Color4(...c)));
  ps.start();
  return ps;
}

// dark puffs that turn grey-white and fade: gradient-driven colour/size over the particle lifetime
const puff = system('puff', 3200, {
  life: [3.6, 6.0], power: [2.4, 4.0], size: [0.5, 1.0], gravity: [0.28, -0.8, -0.3],
  dir1: [-0.12, 1, -0.12], dir2: [0.14, 1, 0.12],
  sizeGrad: [[0, 0.45], [0.25, 1.1], [1, 3.4]],
  colors: [[0, [0.14, 0.13, 0.13, 0]], [0.05, [0.2, 0.19, 0.18, 0.5]], [0.35, [0.5, 0.47, 0.43, 0.36]], [0.7, [0.72, 0.68, 0.62, 0.17]], [1, [0.82, 0.78, 0.72, 0]]],
});
const wisp = system('wisp', 900, {
  rate: 9, life: [2.4, 4.0], power: [1.2, 2.2], size: [0.3, 0.6], gravity: [0.25, -0.5, -0.25],
  dir1: [-0.1, 1, -0.1], dir2: [0.1, 1, 0.1],
  sizeGrad: [[0, 0.5], [1, 2.4]],
  colors: [[0, [0.3, 0.29, 0.28, 0]], [0.1, [0.38, 0.36, 0.34, 0.28]], [1, [0.8, 0.77, 0.72, 0]]],
});
const jetL = system('jetL', 500, { life: [0.7, 1.3], power: [1.6, 2.6], size: [0.12, 0.24], gravity: [0, -0.4, 0.2], dir1: [-1, -0.35, 0.05], dir2: [-0.6, 0.05, 0.4], sizeGrad: [[0, 0.6], [1, 2.6]], colors: [[0, [1, 1, 1, 0]], [0.1, [0.97, 0.97, 0.98, 0.28]], [1, [0.95, 0.95, 0.97, 0]]] });
const jetR = system('jetR', 500, { life: [0.7, 1.3], power: [1.6, 2.6], size: [0.12, 0.24], gravity: [0, -0.4, 0.2], dir1: [0.6, -0.35, 0.05], dir2: [1, 0.05, 0.4], sizeGrad: [[0, 0.6], [1, 2.6]], colors: [[0, [1, 1, 1, 0]], [0.1, [0.97, 0.97, 0.98, 0.28]], [1, [0.95, 0.95, 0.97, 0]]] });

let burst = 0;
function step(f, draw) {
  const c = cameraAt(Math.max(0, f));
  cam.position.set(c.pos[0], c.pos[1], c.pos[2]); cam.fov = (c.fov * Math.PI) / 180; cam.setTarget(new B.Vector3(c.target[0], c.target[1], c.target[2]));
  loco.position.set(0, 0, locoZ(f));
  const sm = LOCO_SCENE ? [0, RAIL_Y + 4.78, locoZ(f) + 4.35] : [SCENE.smoke.pos[0], RAIL_Y + SCENE.smoke.pos[1], SCENE.smoke.pos[2]];
  puff.emitter = new B.Vector3(sm[0], sm[1], sm[2]);
  wisp.emitter = new B.Vector3(sm[0], sm[1] + 0.02, sm[2]);
  jetL.emitter = new B.Vector3(-1.25, RAIL_Y + 0.45, locoZ(f) + 3.55);
  jetR.emitter = new B.Vector3(1.25, RAIL_Y + 0.45, locoZ(f) + 3.55);
  if (LOCO_SCENE ? chuffAt(f) : (((f % 40) + 40) % 40) === 0) burst = 8;
  if (burst > 0) { puff.manualEmitCount = -1; puff.emitRate = LOCO_SCENE ? 620 : 150; burst--; } else { puff.manualEmitCount = 0; puff.emitRate = 0; }
  if (LOCO_SCENE && chuffAt(f)) {
    if (f < 160) { jetL.manualEmitCount = 9; jetR.manualEmitCount = 9; }   // cylinder cocks open while pulling away
  }
  scene.render();
  return draw ? canvas.toDataURL('image/png') : null;
}

// Must be called with consecutive frame numbers; negative frames pre-roll the simulation.
window.smokeReady = true;
window.preroll = (n) => { for (let f = -n; f < 0; f++) step(f, false); return true; };
window.renderSmokeFrame = (f) => step(f, true);
