// Ground cover: grass blades (wind in the vertex shader), leaf litter, rocks, stumps, fallen logs, bushes, falling leaves.
import * as THREE from 'three';
import { rng, groundY, fbm, makeCanvas, loadTex, smoothstep } from './util.js';
import { buildVariant, leafSprayTexture } from './trees.js';

export const windUniform = { value: 0 };

function bladeGeometry() {
  // a clump of 5 tapered blades (3 segments each), vertex colours dark base -> straw tip
  const segs = 3, pos = [], col = [], idx = [], c = new THREE.Color();
  const R = rng(5);
  for (let b = 0; b < 5; b++) {
  const ox = (R() - 0.5) * 0.22, oz = (R() - 0.5) * 0.22, hh = 0.55 + R() * 0.55, ang = R() * 3.14, ca = Math.cos(ang), sa = Math.sin(ang), base = pos.length / 3;
  for (let i = 0; i <= segs; i++) {
    const u = i / segs, w = 0.05 * (1 - u * 0.9), y = u, z = u * u * 0.18;
    const lx = -w, rx = w, zz = z * hh, yy = y * hh;
    pos.push(ox + lx * ca - 0 * sa, yy, oz + lx * sa + zz * ca, ox + rx * ca, yy, oz + rx * sa + zz * ca);
    c.set('#4a3a1c').lerp(new THREE.Color('#d9b45a'), Math.pow(u, 0.8));
    col.push(c.r, c.g, c.b, c.r, c.g, c.b);
    if (i < segs) { const a = base + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

export function buildGrass(scene, q, locoHint) {
  const R = rng(42), n = Math.round(q.grass / 3);
  const geo = bladeGeometry();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = windUniform;
    sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', `
      vec3 transformed = vec3(position);
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.45;
      #else
        float ph = 0.0;
      #endif
      float bend = position.y * position.y;
      transformed.x += (sin(uWind * 2.3 + ph) * 0.12 + sin(uWind * 5.1 + ph * 1.7) * 0.04) * bend;
      transformed.z += cos(uWind * 1.9 + ph * 0.8) * 0.06 * bend;`).replace('void main() {', 'uniform float uWind;\nvoid main() {');
  };
  const im = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color();
  let k = 0;
  for (let t = 0; t < n * 4 && k < n; t++) {
    const side = R() < 0.5 ? -1 : 1;
    const x = side * (2.0 + Math.pow(R(), 1.7) * 26), z = -60 + R() * 140;
    const ax = Math.abs(x);
    if (ax < 2.3 || (x > 0 && x < 8 && z > 5 && z < 52)) continue;        // ballast / platform
    if (x > 7 && x < 14 && z > 12 && z < 36) continue;                    // building
    const dens = fbm(x * 0.2, z * 0.2, 3) * 1.4 - 0.15;
    if (R() > dens) continue;
    const h = (0.25 + R() * 0.4) * (1 + fbm(x * 0.1, z * 0.1, 2) * 0.5);
    o.position.set(x, groundY(x, z) - 0.02, z); o.rotation.set(0, R() * 6.28, (R() - 0.5) * 0.25); o.scale.set(1, h, 1); o.updateMatrix();
    im.setMatrixAt(k, o.matrix); c.setScalar(0.75 + R() * 0.5); c.r *= 1.05; im.setColorAt(k, c); k++;
  }
  im.count = k; im.frustumCulled = false; im.receiveShadow = true; scene.add(im);
}

// ground leaf litter ---------------------------------------------------------------------------------
export function buildGroundLeaves(scene, q) {
  const tex = leafSprayTexture('maple', 901);
  const cv = makeCanvas(128, 128), g = cv.getContext('2d'), R0 = rng(7);
  // single leaf sprite
  g.translate(64, 64); g.beginPath();
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = (i % 2 === 0 ? 1 : 0.45) * 58; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3; g.stroke();
  g.beginPath(); g.moveTo(0, -20); g.lineTo(0, 60); g.stroke();
  const lt = new THREE.CanvasTexture(cv); lt.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: lt, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.9 });
  const geo = new THREE.PlaneGeometry(0.32, 0.32).rotateX(-Math.PI / 2);
  const n = q.groundLeaves, im = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color(), R = rng(99);
  const pal = ['#b8321c', '#d4521f', '#e8862a', '#d8a82a', '#9a2a18', '#c9761f', '#e8c44a'];
  let k = 0;
  for (let t = 0; t < n * 3 && k < n; t++) {
    const x = (R() - 0.5) * 2 * (R() < 0.7 ? 12 : 34), z = -50 + R() * 120;
    if (Math.abs(x) < 1.2 || (x > 2 && x < 8 && z > 6 && z < 50)) continue;
    const onPlat = x > 2.1 && x < 7.4 && z > 6 && z < 50;
    const y = (onPlat ? 1.02 : groundY(x, z) + 0.02) + (Math.abs(x) < 1.9 ? 0.3 : 0);
    o.position.set(x, y + R() * 0.03, z); o.rotation.set((R() - 0.5) * 0.3, R() * 6.28, (R() - 0.5) * 0.3); o.scale.setScalar(0.6 + R() * 1.0); o.updateMatrix();
    im.setMatrixAt(k, o.matrix); c.set(pal[(R() * pal.length) | 0]).multiplyScalar(0.8 + R() * 0.4); im.setColorAt(k, c); k++;
  }
  im.count = k; im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
}

// rocks, stumps, fallen logs -------------------------------------------------------------------------
export function buildRocksAndWood(scene, loader, q) {
  const R = rng(2024);
  const rockGeos = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let j = 0; j < p.count; j++) {
      const x = p.getX(j), y = p.getY(j), z = p.getZ(j), n = fbm(x * 1.7 + i * 9, y * 1.7 + z * 1.3, 3);
      const r = 0.75 + n * 0.55; p.setXYZ(j, x * r * 1.2, y * r * 0.75, z * r);
      const top = Math.max(0, y); c.setRGB(0.5 - top * 0.1, 0.48 + top * 0.12, 0.44 - top * 0.1); // moss on top
      col.set([c.r, c.g, c.b], j * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); rockGeos.push(g);
  }
  const rockMat = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/gravel_diff.jpg', { repeat: [2, 2] }), vertexColors: true, roughness: 0.95, color: '#d8c4a6' });
  const rocks = rockGeos.map((g) => new THREE.InstancedMesh(g, rockMat, 70));
  const counts = rocks.map(() => 0), o = new THREE.Object3D();
  for (let t = 0; t < 600; t++) {
    const x = (R() < 0.5 ? -1 : 1) * (2.6 + Math.pow(R(), 1.8) * 26), z = -50 + R() * 110;
    if ((x > 0 && x < 8 && z > 5 && z < 52) || (x > 7 && x < 14 && z > 12 && z < 36)) continue;
    const gi = (R() * 4) | 0; if (counts[gi] >= 70) continue;
    const s = 0.12 + Math.pow(R(), 3) * 0.9;
    o.position.set(x, groundY(x, z) + s * 0.1, z); o.rotation.set(R() * 0.5, R() * 6.28, R() * 0.5); o.scale.setScalar(s); o.updateMatrix();
    rocks[gi].setMatrixAt(counts[gi]++, o.matrix);
  }
  rocks.forEach((im, i) => { im.count = counts[i]; im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); });

  // stumps and logs (tubes with bark)
  const bark = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/bark_diff.jpg', { repeat: [2, 2] }), normalMap: loadTex(loader, 'textures/bark_nor.jpg', { srgb: false }), color: '#857462', roughness: 1 });
  const cutMat = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/planks_diff.jpg'), color: '#a58b6a', roughness: 0.9 });
  const stump = (x, z, r, h) => {
    const g = new THREE.Group(); g.position.set(x, groundY(x, z) - 0.05, z);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r, h, 14, 1, true), bark); m.position.y = h / 2; g.add(m);
    const top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.85, 14), cutMat); top.rotation.x = -Math.PI / 2; top.position.y = h; g.add(top);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.28 + R(); const rt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, r * 0.35, r * 1.6, 6), bark); rt.position.set(Math.cos(a) * r * 1.05, h * 0.12, Math.sin(a) * r * 1.05); rt.rotation.set(Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15); g.add(rt); }
    g.traverse((m2) => { if (m2.isMesh) { m2.castShadow = true; m2.receiveShadow = true; } }); scene.add(g);
  };
  stump(-8.8, -3.8, 0.42, 0.55); stump(-10.2, 7.5, 0.5, 0.7); stump(-6.4, 11.5, 0.33, 0.4); stump(11.5, -3.0, 0.45, 0.6);
  const log = (x, z, len, r, ry) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r, len, 12), bark); m.rotation.set(0, ry, Math.PI / 2 + (R() - 0.5) * 0.1);
    m.position.set(x, groundY(x, z) + r * 0.7, z); m.castShadow = true; m.receiveShadow = true; scene.add(m);
    const moss = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 1.02, len * 0.5, 12, 1, true, 0, Math.PI), new THREE.MeshStandardMaterial({ color: '#566a2a', roughness: 1 }));
    moss.rotation.set(0, ry, Math.PI / 2); moss.position.copy(m.position); moss.position.y += 0.01; scene.add(moss);
  };
  log(-9.6, -1.4, 4.2, 0.28, 0.5); log(-7.9, 9.5, 3.4, 0.22, 2.4); log(10.2, 3.0, 3.8, 0.26, 1.1);
}

// bushes with real stems and leaf cards -------------------------------------------------------------
export function buildBushes(scene, loader, q) {
  const bark = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/bark_diff.jpg'), color: '#6b5a4a', roughness: 1 });
  const tex = leafSprayTexture('rust', 313);
  const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.9 });
  const R = rng(55), spots = [[-6.4, -6.5], [-5.6, 2.0], [-6.8, 8.5], [-5.9, -12], [-6.2, 16], [9.5, -8], [10.5, 0], [-5.0, 4.5]];
  const plane = new THREE.PlaneGeometry(1, 1);
  const cards = [];
  for (const [x, z] of spots) {
    const base = new THREE.Vector3(x, groundY(x, z), z);
    for (let i = 0; i < 9; i++) {
      const a = R() * 6.28, len = 0.7 + R() * 0.8, tip = new THREE.Vector3(Math.cos(a) * len * 0.55, len, Math.sin(a) * len * 0.55);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.02, len, 5), bark);
      m.position.copy(base).addScaledVector(tip, 0.5); m.lookAt(base.clone().add(tip)); m.rotateX(Math.PI / 2); m.castShadow = true; scene.add(m);
      for (let k = 0; k < 3; k++) cards.push({ p: base.clone().add(tip).add(new THREE.Vector3((R() - 0.5) * 0.35, (R() - 0.5) * 0.25, (R() - 0.5) * 0.35)), s: 0.6 + R() * 0.55 });
    }
  }
  const im = new THREE.InstancedMesh(plane, mat, cards.length), o = new THREE.Object3D(), c = new THREE.Color();
  cards.forEach((cd, i) => { o.position.copy(cd.p); o.rotation.set((R() - 0.5) * 2, R() * 6.28, (R() - 0.5) * 1.4); o.scale.setScalar(cd.s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); c.setScalar(0.7 + R() * 0.5); im.setColorAt(i, c); });
  im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
}

// falling leaves: closed-form motion, deterministic per frame ---------------------------------------
export function buildFallingLeaves(scene, q) {
  const N = Math.round(500 * Math.max(0.5, q.treeDensity));
  const cv = makeCanvas(64, 64), g = cv.getContext('2d'); g.translate(32, 32); g.beginPath();
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * 6.283 - 1.57, r = (i % 2 === 0 ? 1 : 0.45) * 29; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = '#fff'; g.fill();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8, emissive: new THREE.Color('#2a1206'), emissiveIntensity: 0.6 });
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.2), mat, N);
  const R = rng(321), seeds = [], pal = ['#c9341a', '#e08a24', '#e8c040', '#b04a1a', '#d46a20'], c = new THREE.Color();
  for (let i = 0; i < N; i++) { seeds.push({ x: R() * 36 - 22, z: R() * 60 - 25, y0: R() * 12, ph: R() * 6.28, sp: 0.5 + R() * 0.7, sz: 0.7 + R() * 0.9, sw: 0.5 + R() * 1.2, rt: R() * 4 }); im.setColorAt(i, c.set(pal[(R() * 5) | 0])); }
  const o = new THREE.Object3D();
  // ---- collision world: surfaces a leaf can land on (descending by height) and solids it must slide around ----
  const BASE = 0.33, PH = 1.0;
  const roofY = (x) => 5.0 + 2.6 * Math.max(0, 1 - Math.abs(x - 10.4) / 3.6);       // station gable roof
  const floors = [   // [test(x,z) -> top y | null]
    (x, z) => (x > 7.2 && x < 13.6 && z > 12.8 && z < 35.2 ? roofY(x) : null),
    (x, z) => (x > 2.8 && x < 6.9 && z > 11 && z < 39.5 ? PH + 3.95 + (x - 5.4) * -0.075 : null),
    (x, z) => (x > 2.1 && x < 7.4 && z > 6 && z < 50 ? PH : null),
    (x, z) => (Math.abs(x) < 1.9 ? null : BASE),
  ];
  const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const pathAt = (s, t, ref) => {
    const x = s.x + t * 0.9 + Math.sin(t * s.sw + s.ph) * 0.7, z = s.z + Math.cos(t * s.sw * 0.8 + s.ph) * 0.8 + t * 0.2;
    return [ref[0] + ((((x - ref[0]) % 36) + 36) % 36) - 22, ref[2] + ((((z - ref[2]) % 60) + 60) % 60) - 30];
  };
  function update(f, ref) {
    const t = f / 30, lz = ref[2];
    for (let i = 0; i < N; i++) {
      const s = seeds[i], k = 0.55 * s.sp * 1.6;
      let yr = (s.y0 - t * k) % 12; if (yr < 0) yr += 12;
      let [wx, wz] = pathAt(s, t, ref), y = yr + 0.1, rest = false, scale = s.sz;
      // landing: the leaf rests on the highest surface it crossed (position frozen at the moment it touched down)
      for (const fl of floors) {
        const top = fl(wx, wz); if (top === null || yr + 0.1 >= top) continue;
        const tl = t - (top - (yr + 0.1)) / k, [lx, lz2] = pathAt(s, tl, ref), t2 = fl(lx, lz2);
        if (t2 === null) continue;
        wx = lx; wz = lz2; y = t2 + 0.012; rest = true;
        scale *= sm(0, 0.35, yr) * sm(0, 0.5, t - tl) ; break;      // fades out before the cycle restarts
      }
      if (!rest) {
        // slide around the locomotive (box x +-1.55, z [lz-9.6, lz+5.1], top 5.1): push sideways, eased in near its envelope
        const wz2 = sm(-1.8, 0.6, wz - (lz - 9.6)) * sm(-1.8, 0.6, (lz + 5.1) - wz), wy = sm(7.0, 5.0, y) * sm(-0.2, 0.2, y - 0.1);
        const w = wz2 * wy;
        if (w > 0 && Math.abs(wx) < 1.95) {
          const dir = Math.max(-1, Math.min(1, wx / 0.7 + (Math.abs(wx) < 0.7 ? s.sw - 1 : 0)));
          wx = wx + (dir >= 0 ? 1 : -1) * Math.max(0, 1.95 - Math.abs(wx)) * w;
        }
        // station building / platform edge are walls: slide along them
        if (wz > 12.8 && wz < 35.2 && y < 5.2 && wx > 7.2) wx = Math.min(wx, 7.2);
        if (wz > 6 && wz < 50 && y < PH && wx > 2.0 && wx < 4.8) wx = 2.0;
        if (y < BASE) y = BASE;
      }
      if (rest && Math.abs(wx) < 1.95 && y < 1) scale = 0;   // never lie under the locomotive
      o.position.set(wx, y, wz);
      if (rest) o.rotation.set(-Math.PI / 2 + Math.sin(s.ph * 3) * 0.25, s.ph, 0);
      else o.rotation.set(Math.sin(t * 2 * s.sw + s.ph) * 1.2, t * s.rt + s.ph, Math.cos(t * 1.7 * s.sw) * 1.1);
      o.scale.setScalar(scale); o.updateMatrix();
      im.setMatrixAt(i, o.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
  }
  im.frustumCulled = false; scene.add(im);
  return { update };
}

// a few big leaves drifting close to the lens (camera-attached, deterministic): strong parallax + defocus cue
export function buildNearLeaves(camera) {
  const cv = makeCanvas(64, 64), g = cv.getContext('2d'); g.translate(32, 32); g.beginPath();
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * 6.283 - 1.57, r = (i % 2 === 0 ? 1 : 0.45) * 29; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fillStyle = '#fff'; g.fill();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const pal = ['#c9341a', '#e08a24', '#b04a1a', '#d46a20', '#e8c040'];
  const R = rng(777), items = [];
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.06), new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, color: pal[i % 5] }));
    m.frustumCulled = false; camera.add(m);
    items.push({ m, x: R() - 0.5, ph: R() * 6.28, sp: 0.25 + R() * 0.3, d: 0.9 + R() * 1.6, rt: 1 + R() * 2 });
  }
  return (f) => {
    const t = f / 30;
    for (const s of items) {
      const y = 0.6 - (((t * s.sp + s.ph) % 1.2) + 1.2) % 1.2 * 1.0 - 0.0;       // drifts down through the frame
      s.m.position.set(s.x * s.d * 0.9 + Math.sin(t * 1.3 + s.ph) * 0.25, y * s.d * 0.8, -s.d);
      s.m.rotation.set(t * s.rt, t * s.rt * 0.7 + s.ph, t * 0.5);
    }
  };
}
