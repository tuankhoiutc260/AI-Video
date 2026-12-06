// Small brick station on the +X side of the track: platform, building, canopy, lamps, clock, benches, crates; telegraph line on the -X side.
import * as THREE from 'three';
import { RAIL_Y } from '../../config/scene.config.js';
import { groundY, makeCanvas, loadTex, rng } from './util.js';
import { pbr } from './terrain.js';

function textTex(lines, w, h, bg, fg, font) {
  const cv = makeCanvas(w, h), g = cv.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((t, i) => g.fillText(t, w / 2, (h * (i + 1)) / (lines.length + 1)));
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function buildStation(scene, loader, q) {
  const G = new THREE.Group(); scene.add(G);
  const sh = (m, c = true, r = true) => { m.castShadow = c; m.receiveShadow = r; return m; };
  const box = (x, y, z, mat, px, py, pz) => { const m = sh(new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat)); m.position.set(px, py, pz); G.add(m); return m; };

  const brick = pbr(loader, 'brick', [3, 1.5], { color: '#c9b09b' });
  const brickPlat = pbr(loader, 'brick', [14, 1], { color: '#b8a290' });
  const cobble = pbr(loader, 'cobble', [3, 12], { color: '#a39b8c' });
  const slate = pbr(loader, 'slate', [6, 4], { color: '#7e8088' });
  const wood = pbr(loader, 'planks', [2, 2], { color: '#6b5a49' });
  const ironGreen = new THREE.MeshStandardMaterial({ color: '#2a4a3a', roughness: 0.5, metalness: 0.5 });
  const cream = new THREE.MeshStandardMaterial({ color: '#d9cfae', roughness: 0.7 });
  const warm = new THREE.MeshBasicMaterial({ color: '#ffcf86' });

  // ---- platform (x 2.1..7.4, z 6..50), top at PH
  const PH = 1.0, z0 = 6, z1 = 50, x0 = 2.1, x1 = 7.4;
  box(x1 - x0, PH, z1 - z0, brickPlat, (x0 + x1) / 2, PH / 2, (z0 + z1) / 2);
  const top = sh(new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.1, z1 - z0), cobble.clone()), false, true);
  top.rotation.x = -Math.PI / 2; top.position.set((x0 + x1) / 2, PH + 0.005, (z0 + z1) / 2); G.add(top);
  top.material.map = top.material.map.clone(); top.material.map.repeat.set(2, 9); top.material.map.needsUpdate = true;
  box(0.25, 0.1, z1 - z0, new THREE.MeshStandardMaterial({ color: '#d8d2c0', roughness: 0.8 }), x0 + 0.12, PH + 0.05, (z0 + z1) / 2); // coping edge
  box(0.07, 0.01, z1 - z0, new THREE.MeshStandardMaterial({ color: '#e0b33a', roughness: 0.6 }), x0 + 0.5, PH + 0.012, (z0 + z1) / 2); // safety line

  // ---- station building (x 7.4..13.4, z 14..34)
  const bx0 = 7.4, bx1 = 13.4, bz0 = 13, bz1 = 35, bh = 3.8;
  const walls = box(bx1 - bx0, bh, bz1 - bz0, brick, (bx0 + bx1) / 2, PH + bh / 2, (bz0 + bz1) / 2);
  walls.material.map = walls.material.map.clone(); walls.material.map.repeat.set(5, 2); walls.material.map.needsUpdate = true;
  box(bx1 - bx0 + 0.2, 0.25, bz1 - bz0 + 0.2, cream, (bx0 + bx1) / 2, PH + 0.12, (bz0 + bz1) / 2);
  box(bx1 - bx0 + 0.25, 0.2, bz1 - bz0 + 0.25, cream, (bx0 + bx1) / 2, PH + bh + 0.05, (bz0 + bz1) / 2);
  // gable roof along Z
  const roofShape = new THREE.Shape(); roofShape.moveTo(-3.6, 0); roofShape.lineTo(3.6, 0); roofShape.lineTo(0, 2.6); roofShape.closePath();
  const roofG = new THREE.ExtrudeGeometry(roofShape, { depth: bz1 - bz0 + 1.2, bevelEnabled: false });
  const ruv = roofG.attributes.uv; for (let i = 0; i < ruv.count; i++) ruv.setXY(i, ruv.getX(i) * 0.4, ruv.getY(i) * 0.4);
  const roof = sh(new THREE.Mesh(roofG, slate)); roof.position.set((bx0 + bx1) / 2, PH + bh + 0.15, bz0 - 0.6); G.add(roof);
  for (const z of [17.5, 30.5]) { // chimneys
    box(0.8, 2.4, 0.8, brick, bx0 + 2.0, PH + bh + 1.9, z);
    box(1.0, 0.15, 1.0, cream, bx0 + 2.0, PH + bh + 3.15, z);
  }
  // front face (towards the track, -X side of the building) details
  const faceX = bx0 - 0.02;
  for (const z of [16, 22, 28.5, 32.5]) {
    box(0.1, 1.6, 1.15, cream, faceX, PH + 2.1, z);
    box(0.12, 1.45, 1.0, warm, faceX - 0.01, PH + 2.1, z);
    for (const dz of [-0.5, 0, 0.5]) box(0.14, 1.5, 0.045, cream, faceX - 0.02, PH + 2.1, z + dz);
    box(0.14, 0.04, 1.1, cream, faceX - 0.02, PH + 2.1, z);
  }
  box(0.12, 2.5, 1.5, wood, faceX - 0.01, PH + 1.3, 25.2); // door
  box(0.15, 0.08, 1.9, cream, faceX - 0.02, PH + 2.62, 25.2);
  // sign board over the door
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.95), new THREE.MeshStandardMaterial({ map: textTex(['GOLDEN LINE'], 1024, 232, '#17382c', '#e1b84a', 'bold 120px Georgia, serif'), roughness: 0.6 }));
  sign.rotation.y = -Math.PI / 2; sign.position.set(faceX - 0.14, PH + 3.25, 25.2); sh(sign, false, false); G.add(sign);
  // clock
  const clockTex = (() => { const cv = makeCanvas(256, 256), g = cv.getContext('2d'); g.fillStyle = '#f2ead3'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 10; g.stroke(); g.lineWidth = 6;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); g.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112); g.stroke(); }
    g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(2.2) * 60, 128 - Math.cos(2.2) * 60); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 20, 128 - 95); g.stroke();
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const clock = new THREE.Mesh(new THREE.CircleGeometry(0.55, 32), new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.5 }));
  clock.rotation.y = -Math.PI / 2; clock.position.set(faceX - 0.5, PH + 3.4, 21.0); G.add(clock);
  box(0.12, 0.16, 0.16, ironGreen, faceX - 0.25, PH + 3.4, 21.0);

  // ---- platform canopy (iron posts + roof) over x 2.8..6.9, z 12..38
  const cz0 = 12, cz1 = 38;
  for (let z = cz0; z <= cz1; z += 6.5) {
    for (const x of [3.2]) {
      const p = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 3.6, 12), ironGreen)); p.position.set(x, PH + 1.8, z); G.add(p);
      box(0.3, 0.3, 0.3, ironGreen, x, PH + 0.15, z);
      const br = sh(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 0.07), ironGreen)); br.position.set(x + 0.45, PH + 3.3, z); br.rotation.z = -0.5; G.add(br);
    }
  }
  box(0.2, 0.25, cz1 - cz0 + 0.8, ironGreen, 3.2, PH + 3.65, (cz0 + cz1) / 2);
  const canopy = sh(new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.1, cz1 - cz0 + 1.5), new THREE.MeshStandardMaterial({ color: '#2e5a47', roughness: 0.55, metalness: 0.2 })));
  canopy.position.set(5.4, PH + 3.85, (cz0 + cz1) / 2); canopy.rotation.z = 0.075; G.add(canopy);
  box(0.06, 0.2, cz1 - cz0 + 1.5, cream, 3.1, PH + 3.72, (cz0 + cz1) / 2);

  // ---- lamp posts (emissive glass; no real light for speed)
  const lampPost = (x, z) => {
    const p = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 2.7, 10), ironGreen)); p.position.set(x, PH + 1.35, z); G.add(p);
    const head = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.36, 8), warm)); head.position.set(x, PH + 2.9, z); G.add(head);
    const cap = sh(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 8), ironGreen)); cap.position.set(x, PH + 3.18, z); G.add(cap);
  };
  for (const z of [10, 24, 42]) lampPost(2.6, z);

  // ---- props on the platform: benches, crates, barrels, suitcases, a trolley
  const bench = (x, z, ry) => {
    const g = new THREE.Group(); g.position.set(x, PH, z); g.rotation.y = ry;
    const seat = sh(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.45), wood)); seat.position.y = 0.46; g.add(seat);
    const back = sh(new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.4, 0.05), wood)); back.position.set(0, 0.8, -0.2); back.rotation.x = -0.15; g.add(back);
    for (const dx of [-0.75, 0.75]) { const l = sh(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.4), ironGreen)); l.position.set(dx, 0.23, 0); g.add(l); }
    G.add(g);
  };
  bench(6.7, 18, Math.PI / 2); bench(6.7, 32, Math.PI / 2);
  const crate = (x, z, s, ry) => { const m = sh(new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.8, s), wood)); m.position.set(x, PH + s * 0.4, z); m.rotation.y = ry; G.add(m); };
  crate(5.7, 38.5, 0.8, 0.3); crate(5.7, 39.5, 0.65, 0.9); crate(6.1, 38.6, 0.55, 0.1);
  const barrel = (x, z) => { const m = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.9, 16), wood)); m.position.set(x, PH + 0.45, z); G.add(m); for (const y of [0.2, 0.7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.015, 6, 20), ironGreen); r.rotation.x = Math.PI / 2; r.position.set(x, PH + y, z); G.add(r); } };
  barrel(6.4, 41); barrel(6.9, 41.8); barrel(6.1, 42.2);
  const suit = (x, z, ry, c) => { const m = sh(new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.22), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }))); m.position.set(x, PH + 0.21, z); m.rotation.y = ry; G.add(m); };
  suit(4.4, 20.4, 0.5, '#6a3b2a'); suit(4.9, 20.7, -0.3, '#3f4b3a'); suit(3.5, 23.5, 1.2, '#8a5a30');
  box(0.55, 0.06, 1.3, wood, 5.6, PH + 0.45, 27); // trolley
  for (const dz of [-0.5, 0.5]) for (const dx of [-0.25, 0.25]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 14), ironGreen); w.rotation.z = Math.PI / 2; w.position.set(5.6 + dx, PH + 0.22, 27 + dz); G.add(w); }

  // ---- telegraph poles on the -X side
  const poleX = -7.6;
  const wirePts = [[], [], []];
  for (let z = -60; z <= 100; z += 24) {
    const y0 = groundY(poleX, z);
    const p = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 7.2, 8), wood)); p.position.set(poleX, y0 + 3.6, z); G.add(p);
    const arm = sh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 2.2), wood)); arm.position.set(poleX, y0 + 6.7, z); arm.rotation.y = Math.PI / 2; G.add(arm);
    const arm2 = arm.clone(); arm2.position.y = y0 + 6.1; G.add(arm2);
    for (const [i, dx] of [[0, -0.9], [1, 0], [2, 0.9]]) {
      const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.14, 6), new THREE.MeshStandardMaterial({ color: '#7fb7a4', roughness: 0.2 })); ins.position.set(poleX + dx, y0 + 6.82, z); G.add(ins);
      wirePts[i].push(new THREE.Vector3(poleX + dx, y0 + 6.88, z));
    }
  }
  const wireMat = new THREE.LineBasicMaterial({ color: '#1c1a18' });
  for (const pts of wirePts) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k <= 12; k++) {
      const u = k / 12, p = pts[i].clone().lerp(pts[i + 1], u); p.y -= Math.sin(Math.PI * u) * 0.7; out.push(p);
    }
    G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(out), wireMat));
  }

  // ---- fence behind the platform
  for (let z = 6; z <= 50; z += 0.45) box(0.04, 1.0, 0.07, cream, 7.35, PH + 0.5, z).castShadow = false;
  return G;
}
