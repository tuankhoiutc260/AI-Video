// Procedural trees: real trunks, limbs, twigs and root buttresses (tubes with CC0 bark) carrying instanced leaf-spray cards.
// 5 species variants x many placements -> InstancedMesh (2 draw calls per variant). Far forest = instanced silhouettes.
import * as THREE from 'three';
import { rng, makeCanvas, groundY, loadTex, smoothstep, fbm } from './util.js';

const TONES = {
  maple: ['#b8321c', '#d4521f', '#e8862a', '#9a2a18', '#c9761f', '#6a7a2e'],
  gold: ['#d8a82a', '#e8c44a', '#c98f20', '#a8741a', '#dcb23a', '#b84a1e', '#6f7d30'],
  rust: ['#a85a22', '#c8742a', '#8a4a1c', '#d89a3a', '#b8321c', '#7a8032'],
  fir: ['#1f3b2a', '#27492f', '#2d5535', '#1b3425', '#35603c'],
};

function leafPath(g, size) {
  // maple-ish 5-lobe outline
  g.beginPath();
  const n = 5;
  for (let i = 0; i <= n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = (i % 2 === 0 ? 1 : 0.45) * size;
    const x = Math.cos(a) * r * (i % 2 === 0 ? 1 : 1), y = Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath();
}

export function leafSprayTexture(tone, seed, conifer = false) {
  const S = 512, cv = makeCanvas(S, S), g = cv.getContext('2d'), R = rng(seed);
  g.clearRect(0, 0, S, S);
  const pal = TONES[tone];
  if (conifer) {
    for (let i = 0; i < 26; i++) { // fir twig with needles
      const a = -Math.PI / 2 + (R() - 0.5) * 1.5, len = 140 + R() * 130, x0 = S / 2 + (R() - 0.5) * 90, y0 = S * 0.88 + R() * 20;
      g.strokeStyle = pal[(R() * pal.length) | 0]; g.lineWidth = 3;
      for (let k = 0; k < len; k += 3) {
        const x = x0 + Math.cos(a) * k, y = y0 + Math.sin(a) * k;
        for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a + s * 1.15) * 26, y + Math.sin(a + s * 1.15) * 26); g.stroke(); }
      }
    }
    return finish(cv);
  }
  const N = 120;
  for (let i = 0; i < N; i++) {
    // leaf positions fill a soft blob, denser at the centre
    const ang = R() * Math.PI * 2, rad = Math.sqrt(R()) * 0.42 * S;
    const x = S / 2 + Math.cos(ang) * rad, y = S / 2 + Math.sin(ang) * rad * 0.9;
    const size = 15 + R() * 14, col = pal[(R() * pal.length) | 0];
    g.save(); g.translate(x, y); g.rotate(R() * Math.PI * 2);
    leafPath(g, size);
    g.fillStyle = col; g.fill();
    g.strokeStyle = 'rgba(40,15,5,0.45)'; g.lineWidth = 1.5; g.stroke();
    g.beginPath(); g.moveTo(0, -size * 0.2); g.lineTo(0, size * 0.9); g.strokeStyle = 'rgba(60,25,8,0.55)'; g.lineWidth = 2; g.stroke();
    g.restore();
  }
  // a few twigs
  g.strokeStyle = '#3b2a1c'; g.lineWidth = 3;
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(S / 2, S / 2); g.lineTo(S / 2 + (R() - 0.5) * 360, S / 2 + (R() - 0.5) * 300); g.stroke(); }
  return finish(cv);
}
function finish(cv) {
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.premultiplyAlpha = false;
  return t;
}

// ---- tube geometry ------------------------------------------------------------------------------
function tube(curve, r0, r1, rings, radial, vScale = 0.5) {
  const pos = [], nor = [], uv = [], idx = [];
  const pts = curve.getPoints(rings), up = new THREE.Vector3(0, 1, 0);
  let prevN = null;
  const tan = curve.getTangent(0);
  prevN = Math.abs(tan.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3().crossVectors(up, tan).normalize();
  let len = 0;
  for (let i = 0; i <= rings; i++) {
    const u = i / rings, t = curve.getTangent(u);
    const B = new THREE.Vector3().crossVectors(t, prevN).normalize();
    const N = new THREE.Vector3().crossVectors(B, t).normalize();
    prevN = N;
    if (i > 0) len += pts[i].distanceTo(pts[i - 1]);
    const r = r0 + (r1 - r0) * Math.pow(u, 0.85);
    for (let j = 0; j <= radial; j++) {
      const a = (j / radial) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const nx = N.x * c + B.x * s, ny = N.y * c + B.y * s, nz = N.z * c + B.z * s;
      pos.push(pts[i].x + nx * r, pts[i].y + ny * r, pts[i].z + nz * r);
      nor.push(nx, ny, nz); uv.push((j / radial) * Math.max(1, r0 * 6), len * vScale);
    }
  }
  for (let i = 0; i < rings; i++) for (let j = 0; j < radial; j++) {
    const a = i * (radial + 1) + j, b = a + radial + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
function mergeSimple(list) {
  let nv = 0, ni = 0; for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const P = new Float32Array(nv * 3), Nn = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = new Uint32Array(ni);
  let vo = 0, io = 0;
  for (const g of list) {
    P.set(g.attributes.position.array, vo * 3); Nn.set(g.attributes.normal.array, vo * 3); U.set(g.attributes.uv.array, vo * 2);
    for (let i = 0; i < g.index.count; i++) I[io++] = g.index.array[i] + vo;
    vo += g.attributes.position.count;
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(Nn, 3)); o.setAttribute('uv', new THREE.BufferAttribute(U, 2)); o.setIndex(new THREE.BufferAttribute(I, 1));
  return o;
}

// ---- species -------------------------------------------------------------------------------------
const SPECIES = {
  broad: { h: 6.2, r: 0.34, limbs: 6, limbLen: 3.4, lift: 0.5, sub: 3, cards: 3, size: [1.5, 2.3], tone: 'maple' },
  oak: { h: 7.4, r: 0.42, limbs: 7, limbLen: 4.2, lift: 0.35, sub: 3, cards: 3, size: [1.7, 2.6], tone: 'gold' },
  birch: { h: 8.0, r: 0.2, limbs: 6, limbLen: 2.6, lift: 0.75, sub: 3, cards: 3, size: [1.3, 2.0], tone: 'gold', pale: true },
  rustoak: { h: 5.4, r: 0.38, limbs: 6, limbLen: 3.6, lift: 0.4, sub: 3, cards: 3, size: [1.5, 2.4], tone: 'rust' },
  fir: { h: 9.0, r: 0.28, conifer: true, tone: 'fir' },
};

export function buildVariant(kind, seed) {
  const S = SPECIES[kind], R = rng(seed);
  const geos = [], anchors = [];
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // trunk
  const lean = [(R() - 0.5) * 0.9, (R() - 0.5) * 0.9];
  const trunkPts = [];
  const nT = 6;
  for (let i = 0; i <= nT; i++) { const u = i / nT; trunkPts.push(V(lean[0] * u * u * 1.2 + Math.sin(u * 3 + seed) * 0.12, u * S.h * (S.conifer ? 1 : 0.62), lean[1] * u * u * 1.2 + Math.cos(u * 2.4 + seed) * 0.1)); }
  const trunkCurve = new THREE.CatmullRomCurve3(trunkPts);
  geos.push(tube(trunkCurve, S.r, S.r * (S.conifer ? 0.12 : 0.45), 18, 9, 0.35));
  // root buttresses
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + R() * 0.6, L = 1.0 + R() * 1.1;
    const c = new THREE.CatmullRomCurve3([V(Math.cos(a) * S.r * 0.4, 0.55, Math.sin(a) * S.r * 0.4), V(Math.cos(a) * (S.r + L * 0.45), 0.18, Math.sin(a) * (S.r + L * 0.45)), V(Math.cos(a) * (S.r + L), -0.12, Math.sin(a) * (S.r + L))]);
    geos.push(tube(c, S.r * 0.55, S.r * 0.08, 6, 6, 0.4));
  }
  if (S.conifer) {
    // whorls of drooping branches carrying fir cards, cone shaped
    for (let y = 1.4; y < S.h - 0.3; y += 0.42) {
      const u = (y - 1.4) / (S.h - 1.7), R0 = (1 - u) * 2.1 + 0.15, n = 5 + Math.round((1 - u) * 3);
      for (let i = 0; i < n; i++) {
        const a = R() * Math.PI * 2, tip = V(Math.cos(a) * R0, y - 0.5 * R0 * 0.35, Math.sin(a) * R0);
        const base = trunkCurve.getPoint(Math.min(1, y / S.h));
        const c = new THREE.CatmullRomCurve3([base, V((base.x + tip.x) / 2, y + 0.05, (base.z + tip.z) / 2), tip]);
        geos.push(tube(c, 0.045, 0.012, 3, 4, 0.6));
        anchors.push({ p: tip.clone().lerp(base, 0.3), d: V(Math.cos(a), -0.3, Math.sin(a)), s: 1.5 + (1 - u) * 1.2, h: u });
        anchors.push({ p: tip, d: V(Math.cos(a), -0.3, Math.sin(a)), s: 1.2 + (1 - u) * 1.0, h: u });
      }
    }
    return { geo: mergeSimple(geos), anchors, spec: S, height: S.h };
  }
  // limbs, sub-branches, twigs
  const top = trunkCurve.getPoint(1);
  const branch = (start, dir, len, rad, level) => {
    const pts = [start.clone()];
    const d = dir.clone().normalize();
    const segs = 4;
    let p = start.clone();
    for (let i = 1; i <= segs; i++) {
      d.y += S.lift * 0.12 * (level === 0 ? 1 : 0.6) - 0.02 * i; d.x += (R() - 0.5) * 0.25; d.z += (R() - 0.5) * 0.25; d.normalize();
      p = p.clone().addScaledVector(d, len / segs); pts.push(p);
    }
    const c = new THREE.CatmullRomCurve3(pts);
    geos.push(tube(c, rad, Math.max(0.012, rad * 0.22), 6, level === 0 ? 7 : 5, 0.5));
    if (level < 2) {
      for (let k = 0; k < S.sub; k++) {
        const u = 0.35 + 0.6 * ((k + R() * 0.6) / S.sub), sp = c.getPoint(u), t = c.getTangent(u);
        const side = new THREE.Vector3(R() - 0.5, (R() - 0.2) * 0.8, R() - 0.5).normalize();
        branch(sp, t.clone().multiplyScalar(0.6).add(side.multiplyScalar(0.9)), len * (0.62 - level * 0.12), rad * 0.5, level + 1);
      }
    } else {
      const e = c.getPoint(1), d2 = c.getTangent(1);
      for (let k = 0; k < S.cards; k++) {
        const u = 1 - k * 0.25, q = c.getPoint(Math.max(0.2, u));
        anchors.push({ p: q.clone(), d: d2.clone(), s: S.size[0] + R() * (S.size[1] - S.size[0]), h: Math.min(1, q.y / (S.h * 1.25)) });
      }
      anchors.push({ p: e.clone(), d: d2.clone(), s: S.size[1] * (0.9 + R() * 0.4), h: Math.min(1, e.y / (S.h * 1.25)) });
    }
  };
  for (let i = 0; i < S.limbs; i++) {
    const u = 0.52 + 0.5 * (i / S.limbs), sp = trunkCurve.getPoint(Math.min(1, u * 0.95));
    const az = (i / S.limbs) * Math.PI * 2 + R() * 0.8, el = 0.35 + R() * 0.6 + (1 - u) * 0.2;
    branch(sp, V(Math.cos(az), el, Math.sin(az)), S.limbLen * (0.75 + R() * 0.5) * (1.1 - u * 0.35), S.r * (0.55 - u * 0.12), 0);
  }
  // crown top
  branch(top, V((R() - 0.5) * 0.4, 1, (R() - 0.5) * 0.4), S.limbLen * 0.55, S.r * 0.28, 1);
  return { geo: mergeSimple(geos), anchors, spec: S, height: S.h };
}

// ---- instancing ----------------------------------------------------------------------------------
export function buildTrees(scene, loader, q, placements) {
  const barkTex = (file, rep) => loadTex(loader, `textures/${file}.jpg`, { repeat: rep });
  const barkMat = new THREE.MeshStandardMaterial({ map: barkTex('bark_diff', [1, 1]), normalMap: loadTex(loader, 'textures/bark_nor.jpg', { srgb: false }), color: '#8c7b69', roughness: 0.95 });
  const barkPale = new THREE.MeshStandardMaterial({ map: barkTex('bark2_diff', [1, 1]), color: '#d6d0c4', roughness: 0.9 });
  const kinds = Object.keys(SPECIES);
  const variants = {};
  kinds.forEach((k, i) => { variants[k] = [buildVariant(k, 11 + i * 7), buildVariant(k, 101 + i * 13)]; });

  const group = new THREE.Group(); scene.add(group);
  const tmp = new THREE.Object3D(), color = new THREE.Color(), rngc = rng(77);
  // bucket placements by kind+variant
  const buckets = {};
  for (const p of placements) { const v = (p.v ?? ((rngc() * 2) | 0)); (buckets[p.kind + '_' + v] ||= { kind: p.kind, v, list: [] }).list.push(p); }

  const leafTex = {};
  const planeGeo = new THREE.PlaneGeometry(1, 1);
  for (const b of Object.values(buckets)) {
    const vt = variants[b.kind][b.v], S = vt.spec;
    // trunk instances
    const tr = new THREE.InstancedMesh(vt.geo, S.pale ? barkPale : barkMat, b.list.length);
    tr.castShadow = true; tr.receiveShadow = true;
    // leaf cards
    const mult = S.conifer ? 1 : 3;
    const per = Math.max(1, Math.round(vt.anchors.length * mult * Math.max(...b.list.map((x) => x.density ?? 1))));
    const tex = (leafTex[S.tone + b.v] ||= leafSprayTexture(S.tone, 5 + b.v * 31 + kinds.indexOf(b.kind), !!S.conifer));
    const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.85, metalness: 0 });
    const lf = new THREE.InstancedMesh(planeGeo, mat, b.list.length * per);
    lf.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.4 });
    lf.castShadow = true; lf.receiveShadow = true;
    let li = 0;
    const R = rng(900 + b.v * 17 + b.kind.length);
    b.list.forEach((pl, ti) => {
      const y = groundY(pl.x, pl.z);
      const root = new THREE.Object3D(); root.position.set(pl.x, y - 0.05, pl.z); root.rotation.y = pl.ry; root.scale.setScalar(pl.s); root.updateMatrix();
      tr.setMatrixAt(ti, root.matrix);
      const tint = new THREE.Color().setHSL((pl.hue ?? 0.07 + R() * 0.03), 0.0, 1); // brightness variation only (hue is in the texture)
      const gain = pl.gain ?? (0.85 + R() * 0.3);
      const dens = pl.density ?? 1;
      const perT = Math.max(1, Math.min(per, Math.round(vt.anchors.length * mult * dens)));
      for (let k = 0; k < perT; k++) {
        const kk = Math.floor((k * vt.anchors.length * mult) / perT);
        const a = vt.anchors[kk % vt.anchors.length];
        const o = new THREE.Object3D();
        o.position.copy(a.p).add(new THREE.Vector3((R() - 0.5) * 0.5, (R() - 0.5) * 0.35, (R() - 0.5) * 0.5));
        if (S.conifer) { o.rotation.set(-0.5 + (R() - 0.5) * 0.5, Math.atan2(a.d.x, a.d.z) + (R() - 0.5) * 0.6, 0); o.scale.setScalar(a.s * (0.9 + R() * 0.4)); }
        else { o.rotation.set((R() - 0.5) * 2.4, R() * Math.PI * 2, (R() - 0.5) * 1.6); o.scale.setScalar(a.s * (1.0 + (1 - dens) * 0.5) * (0.85 + R() * 0.35)); }
        o.updateMatrix();
        const m = new THREE.Matrix4().multiplyMatrices(root.matrix, o.matrix);
        lf.setMatrixAt(li, m);
        const shade = 0.55 + a.h * 0.55 + (R() - 0.5) * 0.18;     // darker deep inside / low in the crown
        color.setRGB(shade * gain * (S.conifer ? 1 : 1.05), shade * gain * (S.conifer ? 1 : 0.98 + R() * 0.06), shade * gain * (S.conifer ? 1 : 0.9 + R() * 0.08));
        lf.setColorAt(li, color);
        li++;
      }
    });
    lf.count = li; lf.instanceMatrix.needsUpdate = true; if (lf.instanceColor) lf.instanceColor.needsUpdate = true; tr.instanceMatrix.needsUpdate = true;
    lf.frustumCulled = false; tr.frustumCulled = false;
    group.add(tr, lf);
  }
  return group;
}

// Far forest: instanced silhouettes on the hills (billboards facing -X, i.e. towards the camera side)
export function buildFarForest(scene, q) {
  const S = 256, cv = makeCanvas(S, S * 2), g = cv.getContext('2d'), R = rng(3);
  g.clearRect(0, 0, S, S * 2);
  g.fillStyle = '#4a3a2c'; g.fillRect(S / 2 - 7, S * 1.15, 14, S * 0.85);
  for (let i = 0; i < 140; i++) {
    const a = R() * 6.28, r = Math.sqrt(R()) * S * 0.46, x = S / 2 + Math.cos(a) * r, y = S * 0.72 + Math.sin(a) * r * 0.85;
    g.fillStyle = ['#c24a1c', '#dd7a22', '#e0a62e', '#a43018', '#8c5a22'][(R() * 5) | 0];
    g.beginPath(); g.arc(x, y, 14 + R() * 20, 0, 7); g.fill();
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, fog: true });
  const geo = new THREE.PlaneGeometry(1, 2).translate(0, 1, 0);
  const n = q.farTrees, im = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color(), Rr = rng(8);
  for (let i = 0; i < n; i++) {
    const side = Rr() < 0.5 ? -1 : 1;
    const x = side * (140 + Rr() * 120), z = -80 + Rr() * 300, h = 14 + Rr() * 12;
    o.position.set(x, groundY(x, z) - 0.3, z); o.rotation.set(0, Math.PI / 2 * side * -1 + (Rr() - 0.5) * 0.5, 0); o.scale.set(h * 1.0, h, 1); o.updateMatrix();
    im.setMatrixAt(i, o.matrix); c.setScalar(0.6 + Rr() * 0.5); im.setColorAt(i, c);
  }
  im.frustumCulled = false; scene.add(im);
}

// Hero + forest placements ------------------------------------------------------------------------
export function treePlacements(q, noTrees = [[[-9.5, -16.5], [0, -9]], [[-7.0, -12.5], [0, -4]]], station = true) {
  const R = rng(1234);
  const hero = [
    ['broad', -10.4, -7.0, 1.15, 0.4, 0], ['oak', -13.5, 3.0, 1.1, 1.2, 1], ['rustoak', -14.0, 14.0, 1.2, 2.5, 0], ['birch', -13.0, -22.0, 1.1, 0.3, 1],
    ['fir', -16.5, -5.0, 1.0, 1.0, 0], ['fir', -17.5, 9.0, 1.1, 0.5, 1], ['broad', 11.0, -6.0, 1.15, 1.9, 1], ['oak', 18.5, 8.0, 1.2, 0.7, 0],
    ['rustoak', 17.0, -22.0, 1.0, 3.1, 1], ['broad', -16.0, 26.0, 1.2, 4.0, 0], ['oak', 20.0, 40.0, 1.1, 5.0, 1], ['fir', 15.0, -12.0, 1.0, 2.0, 0],
    ['birch', -8.8, 20.0, 1.0, 1.0, 0], ['broad', 16.5, 52.0, 1.1, 2.2, 0],
  ].map(([kind, x, z, s, ry, v]) => ({ kind, x, z, s, ry, v, density: 1 }));
  
  const distSeg = (px, pz, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(px - a[0] - t * dx, pz - a[1] - t * dz); };
  const ok = (x, z, r) => {
    if (Math.abs(x) < 6.5) return false;                                     // corridor + clear track view
    if (station && x > 0 && x < 16 && z > -2 && z < 58) return false;        // station area
    // keep the S1 line of sight from camera to loco clear
    for (const [a, b] of noTrees) if (distSeg(x, z, a, b) < r + 1.6) return false;
    return true;
  };
  const placed = [...hero.map((h) => [h.x, h.z])];
  const forest = [];
  let tries = 0;
  const target = Math.round(230 * q.treeDensity);
  while (forest.length < target && tries < 8000) {
    tries++;
    const side = R() < 0.5 ? -1 : 1, x = side * (9 + Math.pow(R(), 1.2) * 150), z = -110 + R() * 260;
    if (!ok(x, z, 2) || placed.some(([px, pz]) => Math.hypot(px - x, pz - z) < 4.6)) continue;
    const kind = ['broad', 'oak', 'rustoak', 'birch', 'fir', 'fir'][(R() * 6) | 0];
    forest.push({ kind, x, z, s: (0.9 + R() * 0.6) * (Math.abs(x) > 40 ? 1.3 : 1), ry: R() * 6.28, density: Math.abs(x) > 70 ? 0.3 : Math.abs(x) > 40 ? 0.4 : 0.6 });
    placed.push([x, z]);
  }
  return [...hero, ...forest].map((p) => ({ ...p, density: p.density * Math.max(0.5, q.treeDensity) }));
}
