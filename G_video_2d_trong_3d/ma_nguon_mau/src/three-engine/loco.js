// The steam locomotive (procedural, ~40 meshes). Local frame: origin on the track centre at rail-head height, front = +Z.
import * as THREE from 'three';
import { RAIL_Y } from '../../config/scene.config.js';
import { locoZ, wheelAngle, DRIVER_R } from '../shared/timeline.js';
import { rng, fbm, makeCanvas, loadTex } from './util.js';

// Weathered paint: base colour + large blotches + vertical rain streaks + soot in the lower part + rust speckles.
function paintTexture(base, seed, { rust = 0.25, soot = 0.35, size = 512 } = {}) {
  const cv = makeCanvas(size, size), g = cv.getContext('2d'), R = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, size, size);
  const img = g.getImageData(0, 0, size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4;
    const n = fbm(x * 0.012, y * 0.012, 4), n2 = fbm(x * 0.12, y * 0.015, 3); // n2 = vertical streaks
    let k = 0.86 + n * 0.3 - Math.max(0, n2 - 0.55) * 0.9;
    const bottom = Math.max(0, (y / size) - 0.55) * soot * 1.6;
    k *= 1 - bottom;
    d[i] *= k; d[i + 1] *= k; d[i + 2] *= k;
    const r = fbm(x * 0.035 + 20, y * 0.035 + 7, 4);
    if (r > 0.64 - rust * 0.25 && n2 > 0.42) {
      const a = Math.min(1, (r - (0.64 - rust * 0.25)) * 6) * 0.75;
      d[i] = d[i] * (1 - a) + 128 * a; d[i + 1] = d[i + 1] * (1 - a) + 62 * a; d[i + 2] = d[i + 2] * (1 - a) + 30 * a;
    }
  }
  g.putImageData(img, 0, 0);
  g.strokeStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 30; i++) { g.lineWidth = 1 + R() * 2; const x = R() * size; g.beginPath(); g.moveTo(x, R() * size * 0.5); g.lineTo(x + (R() - 0.5) * 8, size); g.stroke(); }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

function lettering(text, w, h, font, color, bg = null) {
  const cv = makeCanvas(w, h), g = cv.getContext('2d');
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.fillStyle = color; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, h / 2);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildLoco(scene, loader, q) {
  const root = new THREE.Group(); // positioned each frame
  const L = new THREE.Group(); L.position.y = RAIL_Y; root.add(L);
  const shadow = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
  const add = (m, parent = L) => { parent.add(m); return m; };

  const green = new THREE.MeshPhysicalMaterial({ map: paintTexture('#1d4b37', 11, { rust: 0.18, soot: 0.3 }), roughness: 0.45, metalness: 0.05, clearcoat: 0.35, clearcoatRoughness: 0.5 });
  green.map.repeat.set(2, 1);
  const greenB = new THREE.MeshPhysicalMaterial({ map: paintTexture('#1d4b37', 23, { rust: 0.3, soot: 0.5 }), roughness: 0.55, clearcoat: 0.2 });
  const black = new THREE.MeshStandardMaterial({ map: paintTexture('#1b1b1f', 31, { rust: 0.45, soot: 0.2 }), roughness: 0.6, metalness: 0.35 });
  const darkSteel = new THREE.MeshStandardMaterial({ color: '#2a2b2f', roughness: 0.5, metalness: 0.8 });
  const steel = new THREE.MeshStandardMaterial({ color: '#a7adb3', roughness: 0.35, metalness: 0.95 });
  const gold = new THREE.MeshStandardMaterial({ color: '#d4a233', roughness: 0.28, metalness: 1.0 });
  const red = new THREE.MeshStandardMaterial({ map: paintTexture('#9b231f', 41, { rust: 0.35, soot: 0.4 }), roughness: 0.55 });
  const wheelMat = new THREE.MeshStandardMaterial({ map: paintTexture('#26282c', 51, { rust: 0.35, soot: 0.5 }), roughness: 0.45, metalness: 0.7 });
  const floorMat = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/planks_diff.jpg', { repeat: [2, 2] }), color: '#5a4a3a', roughness: 0.9 });
  const coalMat = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.85, metalness: 0.2 });

  const cyl = (r, len, mat, seg = 40) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat); m.rotation.x = Math.PI / 2; return m; };
  const box = (x, y, z, mat) => new THREE.Mesh(new THREE.BoxGeometry(x, y, z), mat);

  // ---------------- boiler, smokebox, bands ----------------
  const boiler = shadow(cyl(0.85, 6.2, green)); boiler.position.set(0, 2.75, 0.7); add(boiler);
  const smoke = shadow(cyl(0.87, 1.15, black)); smoke.position.set(0, 2.75, 4.35); add(smoke);
  for (const z of [-1.6, 0.0, 1.6, 3.2]) { const b = shadow(cyl(0.865, 0.07, gold, 40)); b.position.set(0, 2.75, z); add(b); }
  const front = shadow(new THREE.Mesh(new THREE.SphereGeometry(0.87, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2.3), black));
  front.rotation.x = Math.PI / 2; front.position.set(0, 2.75, 4.88); add(front);
  const hinge = shadow(cyl(0.2, 0.08, gold, 24)); hinge.position.set(0, 2.75, 5.22); add(hinge);
  // headlamp
  const lamp = shadow(cyl(0.22, 0.34, darkSteel, 24)); lamp.position.set(0, 3.9, 4.6); add(lamp);
  const lampLens = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), new THREE.MeshBasicMaterial({ color: '#ffe2a1' }));
  lampLens.position.set(0, 3.9, 4.78); add(lampLens);

  // chimney (lathe)
  const chPts = [[0.26, 0], [0.2, 0.25], [0.16, 0.7], [0.17, 0.9], [0.3, 1.18], [0.33, 1.25], [0.28, 1.28]].map(([x, y]) => new THREE.Vector2(x, y));
  const chimney = shadow(new THREE.Mesh(new THREE.LatheGeometry(chPts, 28), black)); chimney.position.set(0, 3.55, 4.35); add(chimney);
  const chRim = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 28), gold)); chRim.rotation.x = Math.PI / 2; chRim.position.set(0, 4.84, 4.35); add(chRim);
  // domes
  const domePts = [[0.5, 0], [0.5, 0.12], [0.42, 0.3], [0.28, 0.5], [0.1, 0.62], [0.0, 0.65]].map(([x, y]) => new THREE.Vector2(x, y));
  const dome = shadow(new THREE.Mesh(new THREE.LatheGeometry(domePts, 32), gold)); dome.position.set(0, 3.55, 1.3); add(dome);
  const sand = shadow(new THREE.Mesh(new THREE.LatheGeometry(domePts, 32), green)); sand.scale.set(0.8, 0.8, 0.8); sand.position.set(0, 3.57, -0.55); add(sand);
  const valve = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.4, 14), gold)); valve.position.set(0, 3.75, -1.2); add(valve);
  const whistle = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.34, 12), gold)); whistle.position.set(0.0, 3.72, -2.3); add(whistle);

  // handrails + boiler pipes
  for (const sx of [-1, 1]) {
    const rail = shadow(cyl(0.025, 5.4, gold, 8)); rail.position.set(sx * 0.9, 3.15, 1.2); add(rail);
    for (const z of [-1.4, 0.5, 2.4, 4.0]) { const p = shadow(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 6), gold)); p.position.set(sx * 0.87, 3.0, z); p.rotation.z = sx * 0.4; add(p); }
    const pipe = shadow(cyl(0.05, 4.2, darkSteel, 8)); pipe.position.set(sx * 0.92, 2.25, 1.9); add(pipe);
  }

  // ---------------- running boards, frame, valances ----------------
  for (const sx of [-1, 1]) {
    const board = shadow(box(0.75, 0.08, 6.7, floorMat)); board.position.set(sx * 1.0, 2.05, 1.0); add(board);
    const val = shadow(box(0.05, 0.3, 6.7, green)); val.position.set(sx * 1.36, 1.9, 1.0); add(val);
    const edge = shadow(box(0.02, 0.04, 6.7, gold)); edge.position.set(sx * 1.38, 2.07, 1.0); add(edge);
  }
  const frame = shadow(box(1.3, 0.35, 8.2, black)); frame.position.set(0, 1.35, -0.3); add(frame);
  const buffBeam = shadow(box(2.5, 0.5, 0.18, red)); buffBeam.position.set(0, 1.45, 5.2); add(buffBeam);
  for (const sx of [-0.8, 0.8]) {
    const bs = shadow(cyl(0.09, 0.4, darkSteel, 14)); bs.position.set(sx, 1.45, 5.45); add(bs);
    const bd = shadow(cyl(0.2, 0.08, steel, 24)); bd.position.set(sx, 1.45, 5.7); add(bd);
  }
  const hook = shadow(box(0.08, 0.14, 0.4, darkSteel)); hook.position.set(0, 1.4, 5.55); add(hook);
  // steps
  for (const sx of [-1, 1]) for (const z of [-4.1, -3.2]) { const s = shadow(box(0.3, 0.05, 0.4, darkSteel)); s.position.set(sx * 1.18, 1.0, z); add(s); }

  // ---------------- cab ----------------
  const cab = new THREE.Group(); L.add(cab);
  const W = 1.15, z0 = -4.6, z1 = -2.4, y0 = 1.55, y1 = 4.3, w0 = 3.05, w1 = 3.95, wz0 = -4.15, wz1 = -2.85;
  const wall = (cx, cy, cz, sx, sy, sz, mat = green) => { const m = shadow(box(sx, sy, sz, mat)); m.position.set(cx, cy, cz); cab.add(m); return m; };
  for (const sx of [-1, 1]) {
    const x = sx * W;
    wall(x, (y0 + w0) / 2, (z0 + z1) / 2, 0.09, w0 - y0, z1 - z0);                    // lower panel
    wall(x, (w1 + y1) / 2, (z0 + z1) / 2, 0.09, y1 - w1, z1 - z0);                    // upper panel
    wall(x, (w0 + w1) / 2, (z0 + wz0) / 2, 0.09, w1 - w0, wz0 - z0);                  // rear post
    wall(x, (w0 + w1) / 2, (wz1 + z1) / 2, 0.09, w1 - w0, z1 - wz1);                  // front post
    // gold window frame
    const fx = x + sx * 0.06;
    for (const [cy, sy] of [[w0 + 0.025, 0.05], [w1 - 0.025, 0.05]]) wall(fx, cy, (wz0 + wz1) / 2, 0.03, sy, wz1 - wz0 + 0.1, gold);
    for (const cz of [wz0 - 0.025, wz1 + 0.025]) wall(fx, (w0 + w1) / 2, cz, 0.03, w1 - w0, 0.05, gold);
    // number plate "17" under the window
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.4), new THREE.MeshStandardMaterial({ map: lettering('17', 256, 160, 'bold 120px Georgia, serif', '#7a1010', '#cf9c2e'), metalness: 0.7, roughness: 0.35 }));
    plate.position.set(x + sx * 0.052, 2.35, -3.5); plate.rotation.y = sx * Math.PI / 2; cab.add(plate);
    // riveted lower trim
    wall(x + sx * 0.05, 1.7, (z0 + z1) / 2, 0.03, 0.06, z1 - z0, gold);
    wall(x + sx * 0.05, 2.9, (z0 + z1) / 2, 0.03, 0.04, z1 - z0, gold);
  }
  wall(0, (y0 + y1) / 2, z1, 2 * W, y1 - y0, 0.09);                                    // front wall (boiler backhead side)
  const portHole = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 10, 28), gold); portHole.position.set(0, 3.6, z1 + 0.05); portHole.rotation.y = Math.PI; cab.add(portHole);
  wall(0, y1 + 0.06, (z0 + z1) / 2 - 0.15, 2 * W + 0.55, 0.12, z1 - z0 + 0.7, new THREE.MeshStandardMaterial({ color: '#25282b', roughness: 0.6, metalness: 0.3 }));
  wall(0, y1 + 0.14, (z0 + z1) / 2 - 0.15, 2 * W + 0.25, 0.05, z1 - z0 + 0.4, greenB);
  wall(0, 1.5, (z0 + z1) / 2, 2 * W, 0.12, z1 - z0 + 0.2, floorMat);                  // floor
  wall(0, 2.4, (z0 + z1) / 2, 2 * W - 0.2, 0.06, z1 - z0 - 0.15, floorMat).position.y = 2.1; // coal box top (Character stands behind it)
  // dark interior panel (back wall seen through the window)
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, 2.6), new THREE.MeshStandardMaterial({ color: '#1a1512', roughness: 1 }));
  back.position.set(0, 2.9, z0 + 0.03); cab.add(back);
  // dark interior panel hung across the lower half of the far window so Character reads against it
  const shutter = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.9), new THREE.MeshStandardMaterial({ color: '#1a1511', roughness: 1 }));
  shutter.position.set(W - 0.1, 2.45, -3.5); shutter.rotation.y = -Math.PI / 2; cab.add(shutter);
  // firebox glow (emissive), flickers per frame
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.35), new THREE.MeshBasicMaterial({ color: '#ff8a2a' }));
  fire.position.set(0, 2.05, z1 + 0.06); fire.rotation.y = Math.PI; cab.add(fire);
  const fireLight = new THREE.PointLight('#ff8a3a', 4.5, 4.5, 2); fireLight.position.set(0, 2.35, z1 + 0.5); cab.add(fireLight);
  const gauge = new THREE.Mesh(new THREE.CircleGeometry(0.11, 20), new THREE.MeshBasicMaterial({ color: '#f1e3b5' })); gauge.position.set(-0.55, 3.2, z1 + 0.06); gauge.rotation.y = Math.PI; cab.add(gauge);

  // ---------------- tender ----------------
  const tender = shadow(box(2.3, 1.5, 4.4, new THREE.MeshPhysicalMaterial({ map: paintTexture('#1d4b37', 61, { rust: 0.25, soot: 0.4 }), roughness: 0.5, clearcoat: 0.25 }))); tender.position.set(0, 2.05, -7.2); add(tender);
  const tBase = shadow(box(2.1, 0.4, 4.3, black)); tBase.position.set(0, 1.2, -7.2); add(tBase);
  for (const sx of [-1, 1]) {
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshStandardMaterial({ map: lettering('GOLDEN LINE', 1024, 200, 'bold 120px Georgia, serif', '#d9a936'), transparent: true, roughness: 0.4, metalness: 0.6 }));
    lab.position.set(sx * 1.156, 2.15, -7.2); lab.rotation.y = sx * Math.PI / 2; add(lab);
  }
  // coal heap with noisy surface
  const coalG = new THREE.PlaneGeometry(2.1, 4.1, 24, 36); coalG.rotateX(-Math.PI / 2);
  const cp = coalG.attributes.position;
  for (let i = 0; i < cp.count; i++) {
    const x = cp.getX(i), z = cp.getZ(i);
    const hump = Math.max(0, 1 - Math.pow(x / 1.1, 2)) * Math.max(0, 1 - Math.pow(z / 2.15, 4));
    cp.setY(i, hump * 0.55 + (fbm(x * 3 + 5, z * 3, 3) - 0.5) * 0.28 * hump);
  }
  coalG.computeVertexNormals();
  const coal = shadow(new THREE.Mesh(coalG, coalMat)); coal.position.set(0, 2.8, -7.2); add(coal);
  const tRear = shadow(box(2.5, 0.5, 0.18, red)); tRear.position.set(0, 1.45, -9.5); add(tRear);
  const tFront = shadow(box(0.5, 0.2, 0.7, darkSteel)); tFront.position.set(0, 1.4, -4.85); add(tFront);   // drawbar / link to cab

  // ---------------- wheels ----------------
  const wheelParts = (R, thick, spokes) => {
    const gp = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.TorusGeometry(R - 0.04, 0.05, 8, 48), steel); tire.rotation.y = Math.PI / 2; gp.add(tire);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.06, R - 0.06, thick * 0.45, 40), wheelMat); disc.rotation.z = Math.PI / 2; gp.add(disc);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.2, R * 0.2, thick * 1.6, 20), steel); hub.rotation.z = Math.PI / 2; gp.add(hub);
    for (let i = 0; i < spokes; i++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(thick, R * 1.65, 0.11), wheelMat);
      s.rotation.x = (i / spokes) * Math.PI; gp.add(s);
    }
    const cw = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.62, R * 0.62, thick * 0.9, 20, 1, false, 0, Math.PI * 0.8), darkSteel); cw.rotation.z = Math.PI / 2; cw.position.y = 0.0; gp.add(cw);
    gp.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return gp;
  };
  const drivers = [], smalls = [];
  const DZ = [-0.7, 1.1, 2.9];
  for (const sx of [-1, 1]) for (const z of DZ) {
    const w = wheelParts(DRIVER_R, 0.12, 8); w.position.set(sx * 0.82, DRIVER_R, z); add(w); drivers.push(w);
  }
  const AX = [-1, 1];
  for (const sx of AX) for (const z of [3.95, 4.8]) { const w = wheelParts(0.48, 0.1, 6); w.position.set(sx * 0.82, 0.48, z); add(w); smalls.push({ w, r: 0.48 }); }
  for (const sx of AX) for (const z of [-5.9, -6.7, -7.7, -8.5]) { const w = wheelParts(0.56, 0.1, 6); w.position.set(sx * 0.84, 0.56, z); add(w); smalls.push({ w, r: 0.56 }); }
  for (const z of [-0.7, 1.1, 2.9, 3.95, 4.8, -5.9, -6.7, -7.7, -8.5]) { const ax = shadow(cyl(0.05, 1.8, darkSteel, 10)); ax.rotation.z = Math.PI / 2; ax.rotation.x = 0; ax.rotation.set(0, 0, Math.PI / 2); ax.position.set(0, z > 3 ? 0.48 : (z < -5 ? 0.56 : DRIVER_R), z); add(ax); }

  // ---------------- cylinders + rods (animated) ----------------
  const rodsL = [];
  for (const sx of [-1, 1]) {
    const cyln = shadow(cyl(0.2, 1.05, darkSteel, 18)); cyln.position.set(sx * 1.02, 1.2, 3.35); add(cyln);
    const cap = shadow(cyl(0.22, 0.08, steel, 18)); cap.position.set(sx * 1.02, 1.2, 3.9); add(cap);
    const pr = shadow(cyl(0.035, 1.6, steel, 8)); pr.position.set(sx * 1.02, 1.2, 2.55); add(pr);
    const cross = shadow(box(0.1, 0.16, 0.3, steel)); add(cross);
    const main = shadow(box(0.06, 0.12, 1, steel)); add(main);
    const side = shadow(box(0.05, 0.1, 3.6, steel)); add(side);
    const pins = [DZ[0], DZ[1], DZ[2]].map((z) => { const p = shadow(cyl(0.07, 0.12, gold, 12)); p.rotation.z = Math.PI / 2; add(p); return p; });
    // outer eccentric pivot
    rodsL.push({ sx, cross, main, side, pr, pins });
  }

  // ---------------- animation ----------------
  const tmpV = new THREE.Vector3();
  function update(f) {
    root.position.set(0, 0, locoZ(f));
    const th = wheelAngle(f, DRIVER_R);
    for (const w of drivers) w.rotation.x = th;
    for (const s of smalls) s.w.rotation.x = wheelAngle(f, s.r);
    const r = 0.36, yAx = DRIVER_R;
    for (const R of rodsL) {
      const ph = R.sx > 0 ? 0 : Math.PI / 2;          // quartering: right and left crank 90 degrees apart
      const a = th + ph;
      const py = yAx + r * Math.cos(a), pz = r * Math.sin(a);
      R.pins.forEach((p, i) => p.position.set(R.sx * 0.9, py, DZ[i] + pz));
      R.side.position.set(R.sx * 0.9, py, DZ[1] + pz);
      // crosshead moves on the cylinder axis y = 1.2; main rod runs from the middle crank pin to it
      const cy = 1.2, L = 2.1, dy = py - cy;
      const cz = DZ[1] + pz + Math.sqrt(L * L - dy * dy);
      R.cross.position.set(R.sx * 1.02, cy, cz);
      R.pr.position.set(R.sx * 1.02, cy, cz + 0.8); R.pr.scale.y = 1;
      tmpV.set(0, py - cy, DZ[1] + pz - cz);
      R.main.position.set(R.sx * 0.95, (py + cy) / 2, (DZ[1] + pz + cz) / 2);
      R.main.scale.z = tmpV.length();
      R.main.rotation.x = Math.atan2(-tmpV.y, tmpV.z);
    }
    // firebox flicker (deterministic)
    const fl = 0.8 + 0.2 * Math.sin(f * 0.9) + 0.1 * Math.sin(f * 2.3 + 1);
    fireLight.intensity = 4.5 * fl;
    fire.material.color.setRGB(1.0 * fl, 0.52 * fl, 0.15 * fl);
  }
  update(0);
  scene.add(root);
  return { root, update, fireLight };
}
