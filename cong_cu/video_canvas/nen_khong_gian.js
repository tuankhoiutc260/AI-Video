'use strict';
const W = 540, H = 960, FONT = '"Segoe UI", Arial, sans-serif', MONO = 'Consolas, monospace';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
const rgba = (c, a = 1) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- 3D value noise ---------- */
const h3 = (x, y, z) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1442695041); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = x - X, v = y - Y, w = z - Z;
  const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), c = w * w * (3 - 2 * w), L = (p, q, t) => p + (q - p) * t;
  return L(L(L(h3(X, Y, Z), h3(X + 1, Y, Z), a), L(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), a), b),
    L(L(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), a), L(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), a), b), c);
}
const fbm = (x, y, z, o = 5) => { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * noise(x * f, y * f, z * f); a *= .5; f *= 2.03; } return s / (1 - Math.pow(.5, o)); };
/* craters: one possible crater per grid cell. returns brightness offset */
function craters(x, y, z, f, chance) {
  const X = Math.floor(x * f), Y = Math.floor(y * f), Z = Math.floor(z * f);
  let out = 0;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
    const cx = X + i, cy = Y + j, cz = Z + k;
    if (h3(cx + 91, cy, cz) > chance) continue;
    const dx = x * f - cx - h3(cx, cy, cz), dy = y * f - cy - h3(cx, cy + 57, cz), dz = z * f - cz - h3(cx, cy, cz + 33);
    const r = .18 + .34 * h3(cx + 5, cy + 7, cz + 11), d = Math.sqrt(dx * dx + dy * dy + dz * dz) / r;
    if (d < 1.35) out += d < .82 ? -.16 + d * .08 : d < 1.05 ? .2 : .2 * (1.35 - d) / .3;
  }
  return out;
}

/* ---------- planet materials: (x,y,z) on the unit sphere -> [r,g,b] ---------- */
const ramp = (t, stops) => { for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0])); return stops[stops.length - 1][1]; };
const MAT = {
  earth: (x, y, z) => {
    const land = fbm(x * 1.9 + 4, y * 1.9, z * 1.9, 6);
    let c = land > .525 ? ramp(fbm(x * 6, y * 6, z * 6), [[0, [54, 92, 46]], [.5, [96, 122, 58]], [.68, [164, 141, 92]], [1, [120, 100, 74]]]) : mix([9, 36, 92], [30, 98, 156], smooth(.4, .525, land));
    if (Math.abs(y) > .84 + .06 * fbm(x * 9, y * 9, z * 9)) c = [232, 240, 248];
    const cl = smooth(.52, .72, fbm(x * 3.1 + fbm(x * 4, y * 4, z * 4), y * 6.2, z * 3.1, 6));
    return mix(c, [245, 248, 252], cl * .88);
  },
  moon: (x, y, z) => { const b = .52 - .2 * smooth(.48, .62, fbm(x * 1.7, y * 1.7, z * 1.7)) + (fbm(x * 14, y * 14, z * 14, 4) - .5) * .28 + craters(x, y, z, 3.4, .55) + craters(x, y, z, 9, .6) * .7 + craters(x, y, z, 22, .6) * .4; return [b * 265, b * 262, b * 255]; },
  jupiter: (x, y, z) => {
    const warp = (fbm(x * 3, y * 9, z * 3) - .5) * .22 + (fbm(x * 9, y * 18, z * 9) - .5) * .07;
    const t = ((y + warp) * 3.1 + 10) % 1;
    let c = ramp(t, [[0, [226, 205, 171]], [.22, [168, 112, 76]], [.38, [232, 218, 190]], [.55, [196, 148, 104]], [.72, [240, 228, 204]], [.86, [142, 98, 74]], [1, [226, 205, 171]]]);
    const dx = (x + .22) / .26, dy = (y - .36) / .14, d = Math.sqrt(dx * dx + dy * dy);
    if (d < 1.25 && z > 0) c = mix([176, 74, 48], c, smooth(.55 + .25 * fbm(x * 20, y * 20, z * 8), 1.25, d));
    const f = .9 + .2 * fbm(x * 26, y * 60, z * 26, 3);
    return [c[0] * f, c[1] * f, c[2] * f];
  },
  mars: (x, y, z) => {
    let c = ramp(fbm(x * 2.2, y * 2.2, z * 2.2, 6), [[.3, [94, 48, 34]], [.47, [156, 76, 44]], [.6, [196, 108, 62]], [.75, [214, 140, 90]]]);
    const k = 1 + craters(x, y, z, 6, .35) * .7 + (fbm(x * 18, y * 18, z * 18, 3) - .5) * .35;
    c = [c[0] * k, c[1] * k, c[2] * k];
    return Math.abs(y) > .9 + .04 * fbm(x * 12, y * 12, z * 12) ? [236, 226, 218] : c;
  },
  pluto: (x, y, z) => {
    let c = ramp(fbm(x * 2.4 + 9, y * 2.4, z * 2.4, 6), [[.3, [92, 60, 46]], [.46, [150, 112, 86]], [.62, [196, 172, 148]], [.8, [224, 210, 192]]]);
    // the bright heart-shaped plain (Tombaugh Regio), drawn approximately
    const hx = (x + .1) / .47, hy = -(y - .06) / .47, j = (fbm(x * 6, y * 6, z * 6) - .5) * .12;
    const q = hx * hx + hy * hy - 1, v = q * q * q - hx * hx * hy * hy * hy + j;
    if (z > 0) c = mix(c, [190, 176, 154], smooth(.04, -.03, v));
    const k = 1 + craters(x, y, z, 7, .4) * .75 * smooth(-.05, .2, v) + (fbm(x * 22, y * 22, z * 22, 3) - .5) * .22;
    return [c[0] * k, c[1] * k, c[2] * k];
  },
  rock: (x, y, z) => { const b = .34 + (fbm(x * 5, y * 5, z * 5, 6) - .5) * .55 + craters(x, y, z, 3, .5) + craters(x, y, z, 8, .55) * .7 + craters(x, y, z, 20, .5) * .4; return [b * 252, b * 232, b * 210]; }
};
const ATM = { earth: '#4FA8FF', jupiter: '#E8B27A', mars: '#FF8A5C', pluto: '#9FB8E8' };

/* ray-cast a lit globe (or a lumpy rock) into the frame, computing only visible pixels */
function globe(g, cx, cy, R, type, o = {}) {
  const S = g.canvas.width / W, light = o.light || [-.62, -.42, .66], n = Math.hypot(...light), L = light.map(v => v / n);
  if (ATM[type]) {
    const a = g.createRadialGradient(cx, cy, R * .94, cx, cy, R * 1.22);
    a.addColorStop(0, rgba(ATM[type], .5)); a.addColorStop(1, rgba(ATM[type], 0));
    g.fillStyle = a; g.beginPath(); g.arc(cx, cy, R * 1.22, 0, 7); g.fill();
  }
  const lump = o.lump || 0, ext = R * (1 + lump);
  const x0 = Math.max(0, Math.floor((cx - ext) * S)), y0 = Math.max(0, Math.floor((cy - ext) * S));
  const x1 = Math.min(g.canvas.width, Math.ceil((cx + ext) * S)), y1 = Math.min(g.canvas.height, Math.ceil((cy + ext) * S));
  if (x1 <= x0 || y1 <= y0) return;
  const off = document.createElement('canvas'); off.width = x1 - x0; off.height = y1 - y0;
  const og = off.getContext('2d'), img = og.createImageData(off.width, off.height), D = img.data;
  const rot = o.rot || 0, cr = Math.cos(rot), sr = Math.sin(rot), tilt = o.tilt || 0, ct = Math.cos(tilt), st = Math.sin(tilt);
  for (let py = 0; py < off.height; py++) for (let px = 0; px < off.width; px++) {
    let nx = ((px + x0 + .5) / S - cx) / R, ny = ((py + y0 + .5) / S - cy) / R;
    if (lump) { const a = Math.atan2(ny, nx), k = 1 + lump * (fbm(Math.cos(a) * 1.7 + 3, Math.sin(a) * 1.7, .5, 4) - .5) * 3.2; nx /= k; ny /= k; }
    const r2 = nx * nx + ny * ny; if (r2 > 1) continue;
    const nz = Math.sqrt(1 - r2);
    const tx = nx * ct - ny * st, ty = nx * st + ny * ct;
    const c = MAT[type](tx * cr + nz * sr, ty, -tx * sr + nz * cr);
    let bx = nx, by = ny, bz = nz;
    if (lump) { bx += (fbm(nx * 3, ny * 3, 1, 4) - .5) * 1.1; by += (fbm(nx * 3, ny * 3, 7, 4) - .5) * 1.1; const l = Math.hypot(bx, by, bz); bx /= l; by /= l; bz /= l; }
    const d = bx * L[0] + by * L[1] + bz * L[2], lit = .045 + smooth(-.12, .9, d) * 1.12;
    const rim = ATM[type] ? Math.pow(1 - nz, 2.4) * smooth(-.3, .5, d) : 0, A = ATM[type] ? hex(ATM[type]) : [0, 0, 0];
    const i = (py * off.width + px) * 4;
    D[i] = c[0] * lit + A[0] * rim; D[i + 1] = c[1] * lit + A[1] * rim; D[i + 2] = c[2] * lit + A[2] * rim;
    D[i + 3] = 255 * clamp((1 - Math.sqrt(r2)) * R * S);
  }
  og.putImageData(img, 0, 0);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(off, x0, y0); g.restore();
}

/* ---------- drawing helpers ---------- */
const text = (g, s, x, y, size, color = '#fff', o = {}) => {
  g.save(); g.font = `${o.w || 700} ${size}px ${o.mono ? MONO : FONT}`; g.textAlign = o.a || 'left'; g.fillStyle = color;
  if (o.sp) g.letterSpacing = o.sp + 'px';
  if (o.glow) { g.shadowColor = o.glow; g.shadowBlur = 18 * (g.canvas.width / W); } else { g.shadowColor = 'rgba(0,0,0,.85)'; g.shadowBlur = 6 * (g.canvas.width / W); }
  g.fillText(s, x, y); g.restore();
};
const line = (g, pts, color, w = 1, dash = [], glow = 0) => {
  g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash);
  if (glow) { g.shadowColor = color; g.shadowBlur = glow * (g.canvas.width / W); }
  g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); g.restore();
};
const dot = (g, x, y, r, color, glow = 0) => { g.save(); if (glow) { g.shadowColor = color; g.shadowBlur = glow * (g.canvas.width / W); } g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.restore(); };

function space(g, s, tint) {
  seed = s;
  g.fillStyle = '#03040A'; g.fillRect(0, 0, W, H);
  const neb = (x, y, r, c, a) => { const k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, rgba(c, a)); k.addColorStop(1, rgba(c, 0)); g.fillStyle = k; g.fillRect(0, 0, W, H); };
  neb(420, 260, 420, tint, .16); neb(60, 720, 380, '#3A4A8C', .14);
  for (let i = 0; i < 320; i++) { const t = rnd(), x = rnd() * W, y = x * -.9 + 700 + (rnd() - .5) * 190 * (1 + t); neb(x, y, 5 + rnd() * 16, i % 3 ? '#8892C8' : '#C8A890', .05); }
  for (let i = 0; i < 900; i++) dot(g, rnd() * W, rnd() * H, rnd() ** 3 * 1.5 + .25, `rgba(${210 + rnd() * 45},${220 + rnd() * 35},255,${.25 + rnd() * .7})`);
  for (let i = 0; i < 9; i++) { const x = rnd() * W, y = rnd() * H; dot(g, x, y, 1.7, '#fff', 12); line(g, [[x - 8, y], [x + 8, y]], 'rgba(255,255,255,.35)', .6); line(g, [[x, y - 8], [x, y + 8]], 'rgba(255,255,255,.35)', .6); }
}

/* jumper: a plain scale figure. h = its height in px, feet at (x,y) */
function jumper(g, x, y, h, pose = 'air', alpha = 1, color = '#FFFFFF') {
  const u = h / 100;
  const P = pose === 'crouch'
    ? { head: [0, -70], neck: [1, -58], hip: [-4, -32], arm: [[1, -55], [-12, -42], [-24, -34]], arm2: [[1, -55], [-8, -40], [-19, -30]], leg: [[-4, -32], [13, -22], [2, 0]], leg2: [[-4, -32], [9, -18], [-7, 0]] }
    : pose === 'stand'
      ? { head: [0, -91], neck: [0, -80], hip: [0, -48], arm: [[0, -76], [-13, -60], [-14, -44]], arm2: [[0, -76], [13, -60], [14, -44]], leg: [[0, -48], [-7, -24], [-9, 0]], leg2: [[0, -48], [7, -24], [9, 0]] }
      : { head: [0, -91], neck: [0, -80], hip: [-1, -48], arm: [[0, -76], [-15, -83], [-19, -103]], arm2: [[0, -76], [15, -83], [20, -103]], leg: [[-1, -48], [-8, -25], [-7, -2]], leg2: [[-1, -48], [9, -27], [3, -8]] };
  const at = p => [x + p[0] * u, y + p[1] * u];
  g.save(); g.globalAlpha = alpha; g.shadowColor = color; g.shadowBlur = 10 * (g.canvas.width / W);
  line(g, [at(P.neck), at(P.hip)], color, 13 * u);
  for (const k of ['arm', 'arm2']) line(g, P[k].map(at), color, 6.5 * u);
  for (const k of ['leg', 'leg2']) line(g, P[k].map(at), color, 8.5 * u);
  dot(g, ...at(P.head), 9.5 * u, color);
  g.restore();
}

/* textured ground strip with rocks, lit from the left */
function ground(g, y, base, tint, o = {}) {
  seed = o.seed || 77;
  const edge = x => y + Math.sin(x / 47) * 3 + (fbm(x / 38, 2, 0, 4) - .5) * (o.rough ?? 16);
  g.save(); g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 3) g.lineTo(x, edge(x)); g.lineTo(W, H); g.closePath();
  const k = g.createLinearGradient(0, y, 0, H); k.addColorStop(0, base); k.addColorStop(1, '#05050A'); g.fillStyle = k; g.fill(); g.clip();
  for (let i = 0; i < 2600; i++) { const d = rnd() ** 1.6, py = y - 8 + d * (H - y), r = .5 + rnd() * 1.8 * (1 + d * 2); dot(g, rnd() * W, py, r, rnd() > .5 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.30)'); }
  for (let i = 0; i < (o.rocks ?? 60); i++) {
    const d = rnd() ** 1.4, px = rnd() * W, py = y + 4 + d * (H - y) * .8, rx = 2 + rnd() * 9 * (1 + d);
    g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.ellipse(px + rx * .55, py + rx * .22, rx, rx * .42, 0, 0, 7); g.fill();
    g.fillStyle = rgba(tint, .5); g.beginPath(); g.ellipse(px, py, rx * .8, rx * .48, 0, 0, 7); g.fill();
  }
  g.restore();
  const pts = []; for (let x = 0; x <= W; x += 3) pts.push([x, edge(x)]); line(g, pts, rgba(tint, .95), 2, [], 14);
}

function header(g, n, name, color) {
  text(g, n, 30, 50, 24, color, { mono: true });
  line(g, [[66, 42], [94, 42]], color, 2);
  text(g, name, 106, 49, 17, '#C9D2E8', { sp: 4 });
  for (let i = 0; i < 6; i++) dot(g, 420 + i * 18, 43, i === +n - 1 ? 5 : 2.6, i < +n ? color : 'rgba(255,255,255,.3)', i === +n - 1 ? 12 : 0);
}
const bigNumber = (g, value, unit, color) => {
  g.save(); g.font = `800 104px ${FONT}`; const w = g.measureText(value).width; g.restore();
  text(g, value, 30, 170, 104, '#fff', { w: 800, glow: color });
  text(g, unit, 40 + w, 170, 40, color, { w: 700 });
  text(g, 'HEIGHT OF ONE JUMP', 33, 196, 13, '#93A0C0', { sp: 3 });
};
/* vertical ruler: metres */
function ruler(g, gy, ppm, top, color) {
  const x = 36, step = ppm > 100 ? .5 : 1, sub = ppm > 100 ? .1 : .5;
  line(g, [[x, gy], [x, top]], 'rgba(255,255,255,.55)', 1.2);
  for (let m = 0; gy - m * ppm >= top; m = +(m + sub).toFixed(2)) {
    const major = Math.abs(m / step - Math.round(m / step)) < .01, y = gy - m * ppm;
    line(g, [[x, y], [x + (major ? 13 : 6), y]], major ? '#fff' : 'rgba(255,255,255,.45)', 1.2);
    if (major && m > 0) text(g, m + ' m', x + 18, y + 4, 12, '#B9C4DE', { mono: true });
  }
}
/* data panel with a confidence dot per row */
const KIND = { m: '#4ADE80', c: '#FFC83D', a: '#FF7A59' };
function panel(g, rows) {
  g.save(); g.fillStyle = 'rgba(6,9,18,.78)'; g.strokeStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.roundRect(24, 828, 492, 82, 12); g.fill(); g.stroke(); g.restore();
  rows.forEach(([label, val, k], i) => {
    const x = 44 + i * 164;
    text(g, label, x, 855, 12, '#8E9BBB', { sp: 2 });
    text(g, val, x, 889, 25, '#fff', { mono: true });
    dot(g, x - 9, 851, 3.5, KIND[k], 8);
  });
  [['m', 'measured'], ['c', 'calculated'], ['a', 'assumed']].forEach(([k, s], i) => { dot(g, 150 + i * 105, 932, 3.5, KIND[k]); text(g, s, 159 + i * 105, 936, 12, '#8E9BBB', { w: 400 }); });
}
function callout(g, from, to, lines, color, align = 'left') {
  const bend = [to[0] + (align === 'left' ? -14 : 14), to[1]];
  line(g, [from, bend, to], 'rgba(255,255,255,.7)', 1);
  dot(g, ...from, 3.5, color, 10); g.save(); g.strokeStyle = color; g.beginPath(); g.arc(...from, 8, 0, 7); g.stroke(); g.restore();
  g.save(); g.font = `700 14px ${FONT}`; const bw = Math.max(...lines.map(s => g.measureText(s).width)) + 16; g.fillStyle = 'rgba(4,7,16,.72)'; g.beginPath(); g.roundRect(align === 'left' ? to[0] - 4 : to[0] - bw + 4, to[1] - 14, bw, 16 + lines.length * 18, 7); g.fill(); g.restore();
  lines.forEach((s, i) => text(g, s, to[0] + (align === 'left' ? 4 : -4), to[1] + 4 + i * 18, i ? 12 : 14, i ? '#AAB6D2' : '#fff', { a: align, w: i ? 400 : 700 }));
}

/* one world = globe + measurement stage */
function world(g, o) {
  space(g, o.seed, o.color);
  globe(g, o.gx, o.gy, o.gr, o.type, { rot: o.rot, tilt: o.tilt });
  o.sky && o.sky(g);
  header(g, o.n, o.name, o.color);
  bigNumber(g, o.value, o.unit, o.color);
  const floor = 742, ppm = o.ppm, peak = floor - o.hm * ppm, T = o.air, V = 2.425;
  ground(g, floor, o.soil, o.color, { seed: o.seed * 3, rocks: o.rocks, rough: o.rough });
  ruler(g, floor, ppm, 330, o.color);
  // flight path as strobe images at equal time steps: the spacing itself shows the slowness
  const at = u => [150 + 250 * u / T, floor - (V * u - .5 * (V / T * 2) * u * u) * ppm];
  const path = []; for (let i = 0; i <= 60; i++) path.push(at(T * i / 60));
  line(g, path, o.color, 2, [2, 7], 8);
  const n = o.strobe;
  for (let i = 0; i <= n; i++) {
    const u = T * i / n, p = at(u), top = i === Math.round(n / 2);
    if (i === 0 || i === n || top) jumper(g, p[0], p[1], 1.7 * ppm, i === 0 ? 'crouch' : i === n ? 'stand' : 'air', top ? 1 : .3);
    else if (o.hm > 3) jumper(g, p[0], p[1], 1.7 * ppm, 'air', .2);
    if (i > 0 && i < n) { dot(g, p[0], p[1], 2.5, '#fff'); if (o.stamps) text(g, u.toFixed(1) + ' s', p[0], p[1] + 17, 11, '#C3CCE4', { a: 'center', mono: true }); }
  }
  // peak bracket
  line(g, [[92, peak], [498, peak]], '#fff', 1, [6, 6]);
  line(g, [[484, floor], [484, peak]], o.color, 2, [], 10);
  for (const y of [floor, peak]) line(g, [[476, y], [492, y]], o.color, 2);
  text(g, o.value + ' ' + o.unit, 476, peak - 9, 15, o.color, { a: 'right', mono: true });
  o.extra && o.extra(g, floor, ppm, peak);
  text(g, o.caption, W / 2, 802, 27, '#fff', { a: 'center', w: 800 });
  panel(g, [['GRAVITY', o.g, 'm'], ['AIR TIME', o.air.toFixed(2) + ' s', 'c'], ['TAKE-OFF', '2.4 m/s', 'a']]);
}

