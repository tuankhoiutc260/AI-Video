// Scene 2: a log cabin in the autumn forest. The 2D character stands behind the -X window (same window geometry as the locomotive cab),
// a lantern hangs beside it and smoke rises from the stone chimney. Local coordinates are the same as the loco (z around -3.5, +RAIL_Y).
// It reuses terrain/trees/grass/leaves/DOF/captions/Pixi unchanged: only this builder is new.
import * as THREE from 'three';
import { RAIL_Y } from '../../../config/scene.config.js';
import { pbr } from '../terrain.js';
import { loadTex, rng } from '../util.js';

export function buildNhaGo(scene, loader) {
  const G = new THREE.Group(); G.position.y = RAIL_Y; scene.add(G);
  const sh = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
  const box = (sx, sy, sz, mat, x, y, z) => { const m = sh(new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat)); m.position.set(x, y, z); G.add(m); return m; };
  const wood = pbr(loader, 'planks', [1.6, 1.2], { color: '#e0bf94' });
  const woodDark = pbr(loader, 'planks', [1, 1], { color: '#8a6a4a' });
  const stone = pbr(loader, 'cobble', [1.5, 1], { color: '#8d8579' });
  const brick = pbr(loader, 'brick', [1, 2], { color: '#a68a78' });
  const slate = pbr(loader, 'slate', [3, 2], { color: '#8f929a' });
  const dark = new THREE.MeshStandardMaterial({ color: '#1a1410', roughness: 1 });

  const X0 = -1.6, X1 = 1.6, Z0 = -5.2, Z1 = -1.8, FLOOR = 0.45, TOP = 3.1, T = 0.16;
  const WZ0 = -4.15, WZ1 = -2.85, WY0 = FLOOR + 1.0, WY1 = FLOOR + 1.9;           // window opening (character feet at FLOOR + 0.1)
  box(X1 - X0 + 0.5, FLOOR + 0.3, Z1 - Z0 + 0.5, stone, 0, (FLOOR - 0.3) / 2, (Z0 + Z1) / 2);   // stone foundation
  box(X1 - X0, 0.08, Z1 - Z0, wood, 0, FLOOR, (Z0 + Z1) / 2);                                    // floor
  // -X wall with the window opening
  box(T, WY0 - FLOOR, Z1 - Z0, wood, X0, (FLOOR + WY0) / 2, (Z0 + Z1) / 2);
  box(T, TOP - WY1, Z1 - Z0, wood, X0, (WY1 + TOP) / 2, (Z0 + Z1) / 2);
  box(T, WY1 - WY0, WZ0 - Z0, wood, X0, (WY0 + WY1) / 2, (Z0 + WZ0) / 2);
  box(T, WY1 - WY0, Z1 - WZ1, wood, X0, (WY0 + WY1) / 2, (WZ1 + Z1) / 2);
  // other walls
  box(T, TOP - FLOOR, Z1 - Z0, wood, X1, (FLOOR + TOP) / 2, (Z0 + Z1) / 2);
  box(X1 - X0, TOP - FLOOR, T, wood, 0, (FLOOR + TOP) / 2, Z0);
  box(X1 - X0, TOP - FLOOR, T, wood, 0, (FLOOR + TOP) / 2, Z1);
  // corner posts + wall bands (log-cabin feel)
  for (const [x, z] of [[X0, Z0], [X0, Z1], [X1, Z0], [X1, Z1]]) box(0.26, TOP - FLOOR + 0.1, 0.26, woodDark, x, (FLOOR + TOP) / 2, z);
  for (const y of [FLOOR + 0.5, WY1 + 0.35]) { box(0.08, 0.1, Z1 - Z0 + 0.1, woodDark, X0 - 0.09, y, (Z0 + Z1) / 2); box(0.08, 0.1, Z1 - Z0 + 0.1, woodDark, X1 + 0.09, y, (Z0 + Z1) / 2); }
  // window frame + sill
  const frame = new THREE.MeshStandardMaterial({ color: '#d4a233', roughness: 0.35, metalness: 0.9 });
  for (const [cy, sy] of [[WY0 + 0.025, 0.05], [WY1 - 0.025, 0.05]]) box(0.05, sy, WZ1 - WZ0 + 0.1, frame, X0 - 0.07, cy, (WZ0 + WZ1) / 2);
  for (const cz of [WZ0 - 0.025, WZ1 + 0.025]) box(0.05, WY1 - WY0, 0.05, frame, X0 - 0.07, (WY0 + WY1) / 2, cz);
  box(0.3, 0.07, WZ1 - WZ0 + 0.3, woodDark, X0 - 0.14, WY0 - 0.04, (WZ0 + WZ1) / 2);
  // interior: dark back panel so the character reads against it, warm lamp
  box(0.05, 2.4, Z1 - Z0 - 0.3, dark, X1 - 0.15, 1.7, (Z0 + Z1) / 2);
  box(0.05, 2.4, 2.4, dark, -0.4, 1.7, Z0 + 0.12).rotation.y = Math.PI / 2;
  const lamp = new THREE.PointLight('#ffb064', 5, 6, 2); lamp.position.set(0.5, 2.7, -3.5); G.add(lamp);
  // gable roof along Z, overhanging
  const rise = 1.35, half = (X1 - X0) / 2 + 0.45, slope = Math.hypot(half, rise), ang = Math.atan2(rise, half), len = Z1 - Z0 + 0.9;
  for (const s of [-1, 1]) {
    const p = sh(new THREE.Mesh(new THREE.BoxGeometry(slope, 0.12, len), slate));
    p.position.set(s * half / 2, TOP + rise / 2 + 0.06, (Z0 + Z1) / 2); p.rotation.z = -s * ang; G.add(p);
  }
  box(0.2, 0.16, len + 0.05, woodDark, 0, TOP + rise + 0.1, (Z0 + Z1) / 2);
  const gab = new THREE.Shape(); gab.moveTo(X0 - 0.1, 0); gab.lineTo(X1 + 0.1, 0); gab.lineTo(0, rise); gab.closePath();
  for (const z of [Z0, Z1]) { const m = sh(new THREE.Mesh(new THREE.ShapeGeometry(gab), wood)); m.position.set(0, TOP, z); if (z === Z1) m.rotation.y = Math.PI; G.add(m); }
  // stone chimney on the far side
  box(0.7, 3.4, 0.7, brick, 0.9, TOP + 0.4, -4.3); box(0.85, 0.15, 0.85, stone, 0.9, TOP + 2.15, -4.3);
  // lantern on a bracket beside the window
  const LZ = -2.35, LY = 1.95;
  box(0.4, 0.05, 0.05, woodDark, X0 - 0.2, LY + 0.25, LZ);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 12), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); glass.position.set(X0 - 0.36, LY, LZ); G.add(glass);
  for (const [dx, dz] of [[0.1, 0], [-0.1, 0], [0, 0.1], [0, -0.1]]) box(0.02, 0.3, 0.02, woodDark, X0 - 0.36 + dx, LY, LZ + dz);
  box(0.26, 0.04, 0.26, woodDark, X0 - 0.36, LY + 0.16, LZ); box(0.26, 0.04, 0.26, woodDark, X0 - 0.36, LY - 0.15, LZ);
  const lanternLight = new THREE.PointLight('#ffb55a', 3.2, 5.5, 2); lanternLight.position.set(X0 - 0.5, LY, LZ); G.add(lanternLight);
  // woodpile against the -X wall + a step
  const R = rng(55), bark = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/bark_diff.jpg', { repeat: [1, 1] }), color: '#8a6a4a', roughness: 1 });
  for (let row = 0; row < 3; row++) for (let i = 0; i < 6 - row; i++) {
    const l = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.15, 10), bark));
    l.rotation.x = Math.PI / 2; l.position.set(X0 - 0.35 - row * 0.02, 0.4 + 0.2 * row + (R() - 0.5) * 0.02, -5.05 + i * 0.21 + row * 0.1); l.rotation.z = 0; l.rotation.x = Math.PI / 2; G.add(l);
  }
  box(0.7, 0.18, 1.0, woodDark, X0 - 0.5, 0.35, -3.5);
  return { root: G, update(f) {
    const fl = 0.8 + 0.12 * Math.sin(f * 0.8) + 0.06 * Math.sin(f * 2.1 + 1);
    lamp.intensity = 5 * fl; lanternLight.intensity = 3.2 * fl;
  } };
}
