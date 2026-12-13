// Scene detail for the Kyro demo: props per world (pre-rendered), ambient motion, height meter.
// All drawn with the same ink outline as the character. Design space 540x960, ground at y = 700.
const INK = '#14111A';
const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

function poly(g, pts, fill, lw = 3, stroke = INK) {
  g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
  g.fillStyle = fill; g.fill();
  if (lw) { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = stroke; g.stroke(); }
}
function oval(g, x, y, rx, ry, fill, lw = 3, stroke = INK, rot = 0) {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = fill; g.fill();
  if (lw) { g.lineWidth = lw; g.strokeStyle = stroke; g.stroke(); }
}
function path(g, pts, color, w, alpha = 1) {
  g.save(); g.globalAlpha = alpha; g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); g.restore();
}
const grad = (g, y0, y1, a, b) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };

/* a jagged or rolling ridge from the left edge to the right edge */
function ridge(g, base, amp, n, seed, fill, rim, smooth) {
  if (g.noRidge) return;      // the copy drawn over the soil holds only the small props
  const pts = Array.from({length: n + 1}, (_, i) => [-10 + 560 * i / n, base - amp * (.25 + .75 * rnd(seed + i)) * (smooth || i % 2 ? 1 : .35)]);
  g.beginPath(); g.moveTo(-10, base + 40); g.lineTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    if (smooth) { const [px, py] = pts[i - 1], [x, y] = pts[i]; g.bezierCurveTo((px + x) / 2, py, (px + x) / 2, y, x, y); }
    else g.lineTo(pts[i][0], pts[i][1]);
  }
  g.lineTo(550, base + 40); g.closePath(); g.fillStyle = fill; g.fill();
  g.lineWidth = 2.5; g.strokeStyle = rim; g.stroke();
}
function rock(g, x, y, r, fill, seed) {
  poly(g, Array.from({length: 7}, (_, i) => { const a = i / 7 * 6.283, q = r * (.75 + .4 * rnd(seed + i)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * .66]; }), fill);
  path(g, [[x - r * .4, y - r * .25], [x + r * .1, y - r * .45]], '#fff', 2.5, .45);
}

/* ---------- static props ---------- */
function pine(g, x, y, h) {
  poly(g, [[x - 5, y], [x + 5, y], [x + 4, y - h * .25], [x - 4, y - h * .25]], '#5A3A26');
  [0, 1, 2].forEach(i => { const w = h * (.34 - i * .07), b = y - h * (.2 + i * .24); poly(g, [[x - w, b], [x, b - h * .38], [x + w, b]], grad(g, b - h * .38, b, '#3FA46A', '#1F6B45')); });
}
function tree(g, x, y, r) {
  poly(g, [[x - 6, y], [x + 6, y], [x + 4, y - r * 1.3], [x - 4, y - r * 1.3]], '#6B4530');
  [[-r * .7, -r * 1.5, .75], [r * .7, -r * 1.55, .7], [0, -r * 2.05, .95]].forEach(([dx, dy, k]) => oval(g, x + dx, y + dy, r * k, r * k * .9, grad(g, y + dy - r, y + dy + r, '#5FBF6E', '#2C7D4C')));
}
function house(g, x, y) {
  poly(g, [[x - 34, y], [x + 34, y], [x + 34, y - 44], [x - 34, y - 44]], grad(g, y - 44, y, '#F4E6C8', '#C9B48C'));
  poly(g, [[x - 42, y - 42], [x, y - 80], [x + 42, y - 42]], grad(g, y - 80, y - 42, '#E5665A', '#A83A38'));
  poly(g, [[x - 8, y], [x + 9, y], [x + 9, y - 24], [x - 8, y - 24]], '#7A4B32', 2.5);
  [[-22, -30], [21, -30]].forEach(([dx, dy]) => { poly(g, [[x + dx - 7, y + dy], [x + dx + 7, y + dy], [x + dx + 7, y + dy + 13], [x + dx - 7, y + dy + 13]], '#FFD978', 2.5); });
}
function lander(g, x, y) {
  [[-34, 0], [34, 0]].forEach(([dx]) => { path(g, [[x + dx * .5, y - 34], [x + dx, y]], INK, 7); path(g, [[x + dx * .5, y - 34], [x + dx, y]], '#B9C0D4', 3.5); oval(g, x + dx, y, 9, 4, '#8D94A8', 2.5); });
  poly(g, [[x - 28, y - 30], [x + 28, y - 30], [x + 24, y - 58], [x - 24, y - 58]], grad(g, y - 58, y - 30, '#FFD86B', '#B8861F'));
  poly(g, [[x - 18, y - 58], [x + 18, y - 58], [x + 12, y - 80], [x - 12, y - 80]], grad(g, y - 80, y - 58, '#E8ECF7', '#9AA2B8'));
  oval(g, x, y - 68, 6, 6, '#3B4A70', 2.5);
  path(g, [[x + 8, y - 80], [x + 14, y - 98]], INK, 3); oval(g, x + 15, y - 101, 7, 3, '#E8ECF7', 2);
}
function crater(g, x, y, r) {
  oval(g, x, y, r, r * .28, 'rgba(10,10,18,.55)', 3, '#8C91A8');
  g.beginPath(); g.ellipse(x, y + 3, r * .8, r * .18, 0, 0, 3.14); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke();
}
function spikes(g, x, y, h, seed) {
  [-1, 0, 1].forEach(i => { const hh = h * (i ? .6 : 1) * (.8 + .3 * rnd(seed + i)); poly(g, [[x + i * 16 - 10, y], [x + i * 20, y - hh], [x + i * 16 + 10, y]], grad(g, y - hh, y, '#F4F8FF', '#8C9FD0'), 2.5); });
}

export const PROPS = {
  mars(g) {
    ridge(g, 694, 120, 6, 71, grad(g, 570, 700, '#A4482F', '#4A1E17'), '#FF8A5C', false);
    ridge(g, 706, 54, 8, 77, grad(g, 650, 710, '#B85A38', '#5A2418'), '#FFB08A', true);
    [[56, 700, 74, 110], [500, 704, 60, 80]].forEach(([x, y, w, h]) => { poly(g, [[x - w * .7, y], [x - w * .45, y - h], [x + w * .45, y - h], [x + w * .7, y]], grad(g, y - h, y, '#D2704A', '#7A3322')); [.3, .6].forEach(k => path(g, [[x - w * (.45 + .25 * k), y - h * (1 - k)], [x + w * (.45 + .25 * k), y - h * (1 - k)]], '#7A3322', 2)); });
    const rx = 448, ry = 724;                                              // a little rover
    [-30, 0, 30].forEach(dx => oval(g, rx + dx, ry, 11, 11, '#3A3D48', 3));
    poly(g, [[rx - 38, ry - 10], [rx + 38, ry - 10], [rx + 32, ry - 30], [rx - 32, ry - 30]], grad(g, ry - 30, ry - 10, '#EDEFF5', '#9AA2B8'));
    path(g, [[rx + 16, ry - 30], [rx + 16, ry - 62]], INK, 4); poly(g, [[rx + 6, ry - 76], [rx + 30, ry - 76], [rx + 30, ry - 60], [rx + 6, ry - 60]], '#EDEFF5', 2.5); oval(g, rx + 22, ry - 68, 4, 4, '#3B4A70', 2);
    rock(g, 66, 738, 26, '#8E4028', 60); rock(g, 128, 764, 15, '#A8502F', 64); rock(g, 380, 790, 22, '#8E4028', 68); rock(g, 40, 830, 32, '#7A3322', 72);
  },
  earth(g) {
    ridge(g, 690, 120, 5, 3, grad(g, 560, 700, '#2E6B4C', '#17352A'), '#4ADE80', true);
    ridge(g, 705, 60, 7, 9, grad(g, 640, 710, '#2F7D52', '#1B4633'), '#6EE7A0', true);
    pine(g, 58, 704, 120); pine(g, 104, 708, 82); house(g, 448, 712); tree(g, 506, 706, 26);
    [70, 130, 410, 495, 40].forEach((x, i) => { const y = 724 + (i % 3) * 14; path(g, [[x, y], [x, y - 12]], '#4ADE80', 3); oval(g, x, y - 15, 5, 5, ['#FF8FC0', '#FFD23F', '#fff'][i % 3], 2); });
    for (let i = 0; i < 26; i++) { const x = rnd(i + 2) * 540, y = 708 + rnd(i + 40) * 200; path(g, [[x - 5, y - 8], [x, y], [x + 1, y - 11], [x, y], [x + 6, y - 7]], '#57C98A', 2, .8); }
  },
  jupiter(g) {
    for (let i = 0; i < 9; i++) { const y = 560 + i * 17; oval(g, rnd(i) * 540, y, 150 + rnd(i + 3) * 120, 12 + rnd(i + 9) * 10, ['rgba(226,170,110,.34)', 'rgba(150,96,62,.4)', 'rgba(255,214,160,.26)'][i % 3], 0); }
    ridge(g, 704, 46, 9, 21, grad(g, 650, 710, '#8A5A36', '#3A2516'), '#FFB454', true);
    rock(g, 62, 716, 36, '#6E4A34', 4); rock(g, 122, 728, 16, '#8A5E40', 8); rock(g, 478, 720, 30, '#6E4A34', 12); rock(g, 432, 736, 13, '#8A5E40', 16);
    [[62, 748], [478, 750]].forEach(([x, y]) => path(g, [[x - 46, y], [x - 16, y + 7], [x + 4, y - 2], [x + 40, y + 6]], '#1C110A', 3));
  },
  moon(g) {
    ridge(g, 700, 92, 8, 31, grad(g, 600, 710, '#4A4F66', '#22242F'), '#AAB4D8', true);
    lander(g, 452, 712);
    path(g, [[78, 712], [78, 590]], INK, 7); path(g, [[78, 712], [78, 590]], '#D8DDEB', 3.5);
    poly(g, [[80, 592], [128, 596], [124, 612], [130, 626], [80, 624]], grad(g, 592, 626, '#FFB43D', '#E57E17'), 2.5);
    crater(g, 150, 742, 44); crater(g, 420, 776, 56); crater(g, 90, 816, 30); crater(g, 300, 850, 40);
    rock(g, 36, 736, 20, '#6C7189', 30); rock(g, 505, 742, 16, '#6C7189', 34);
    [[196, 724], [178, 744], [200, 762], [180, 784]].forEach(([x, y], i) => oval(g, x, y, 7, 11, 'rgba(10,10,20,.5)', 1.5, '#7C819A', i % 2 ? .2 : -.2));
  },
  pluto(g) {
    ridge(g, 692, 170, 10, 51, grad(g, 540, 700, '#6E5A86', '#2B2038'), '#C9A8E8', false);
    ridge(g, 706, 90, 14, 57, grad(g, 620, 710, '#9C6E8E', '#3E2838'), '#FF8FC0', false);
    spikes(g, 60, 716, 78, 2); spikes(g, 486, 718, 62, 7); spikes(g, 420, 744, 26, 11); spikes(g, 120, 752, 22, 13);
    rock(g, 36, 776, 26, '#5B3F55', 40); rock(g, 500, 800, 30, '#5B3F55', 44);
  }
};

/* ---------- things that move ---------- */
export function twinkle(g, t) {
  for (let i = 0; i < 26; i++) {
    const x = rnd(i + 70) * 540, y = rnd(i + 170) * 560, s = 3 + 5 * Math.max(0, Math.sin(t * 3 + i * 1.7)) ** 3;
    path(g, [[x - s, y], [x + s, y]], '#fff', 1.6, .8); path(g, [[x, y - s], [x, y + s]], '#fff', 1.6, .8);
  }
}
export function shootingStar(g, t, at, x, y) {
  const k = (t - at) / .5;
  if (k < 0 || k > 1) return;
  const hx = x - k * 220, hy = y + k * 120;
  path(g, [[hx, hy], [hx + 66, hy - 36]], '#fff', 3, 1 - k); oval(g, hx, hy, 4, 4, '#fff', 0);
}
export function cloud(g, x, y, k, alpha = .9) {
  g.save(); g.globalAlpha = alpha; g.translate(x, y); g.scale(k, k);
  g.beginPath(); [[-34, 4, 18], [-10, -8, 26], [20, -2, 22], [40, 8, 14]].forEach(([cx, cy, r]) => { g.moveTo(cx + r, cy); g.arc(cx, cy, r, 0, 7); });
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#E8F6FF'; g.fill(); g.restore();
}
export const AMBIENT = {
  mars(g, t) {
    const x = (90 + t * 34) % 700 - 80;                                    // dust devil
    for (let i = 0; i < 9; i++) oval(g, x + Math.sin(t * 9 + i) * (4 + i * 2), 690 - i * 18, 8 + i * 3.4, 6, 'rgba(255,176,138,.22)', 0);
    for (let i = 0; i < 20; i++) oval(g, (rnd(i + 3) * 600 + t * 70) % 600 - 30, 420 + rnd(i + 33) * 270, 1.7, 1.7, 'rgba(255,200,170,.55)', 0);
  },
  earth(g, t) {
    cloud(g, (60 + t * 26) % 660 - 60, 330, .85); cloud(g, (400 + t * 16) % 660 - 60, 520, .6, .75);
    const bx = 140 + Math.sin(t * 2.3) * 60, by = 600 + Math.sin(t * 5) * 22, w = 4 + 8 * Math.abs(Math.sin(t * 18));
    oval(g, bx - w, by, w, 9, '#FF8FC0', 2); oval(g, bx + w, by, w, 9, '#FFD23F', 2); path(g, [[bx, by - 8], [bx, by + 8]], INK, 3);
    [0, 1, 2].forEach(i => { const x = (300 + t * 46 + i * 26) % 620 - 40, y = 400 + i * 14 + Math.sin(t * 4 + i) * 5, f = Math.sin(t * 11 + i) * 6; path(g, [[x - 9, y - f], [x, y], [x + 9, y - f]], '#CFE8FF', 3); });
  },
  jupiter(g, t) {
    for (let i = 0; i < 14; i++) { const x = (rnd(i + 5) * 700 + t * (340 + i * 20)) % 700 - 80, y = 300 + rnd(i + 25) * 370; path(g, [[x, y], [x + 46 + rnd(i) * 40, y]], '#FFD9A8', 2.5, .35); }
    [[3.45, 96], [4.25, 438], [3.95, 70]].forEach(([at, x]) => {
      if (t < at || t > at + .16) return;
      const pts = [[x, 300], [x - 22, 390], [x + 6, 398], [x - 26, 500], [x + 2, 506], [x - 18, 600]];
      path(g, pts, '#FFF3B0', 10, .45); path(g, pts, '#fff', 4);
    });
  },
  moon(g, t) {
    shootingStar(g, t, 5.1, 500, 300);
    for (let i = 0; i < 18; i++) { const x = rnd(i + 90) * 540, y = 690 - ((t * 24 + rnd(i + 95) * 300) % 300); oval(g, x, y, 1.8, 1.8, 'rgba(201,212,255,.55)', 0); }
  },
  pluto(g, t) {
    for (let i = 0; i < 34; i++) { const x = (rnd(i + 11) * 540 + Math.sin(t + i) * 14), y = (rnd(i + 61) * 900 + t * (16 + i % 5 * 7)) % 900; oval(g, x, y, 1.6 + rnd(i) * 1.8, 1.6 + rnd(i) * 1.8, 'rgba(255,226,240,.6)', 0); }
  }
};
/* bathroom scale Kyro lands on; the needle pins itself */
export function scaleProp(g, x, y, needle) {
  poly(g, [[x - 108, y + 4], [x + 108, y + 4], [x + 120, y + 30], [x - 120, y + 30]], grad(g, y, y + 30, '#E9EDF7', '#8F97AE'));
  g.beginPath(); g.arc(x, y + 32, 34, 3.14, 6.283); g.closePath(); g.fillStyle = '#FFF7E6'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i <= 8; i++) { const a = 3.14 + i * .393; path(g, [[x + Math.cos(a) * 27, y + 32 + Math.sin(a) * 27], [x + Math.cos(a) * 32, y + 32 + Math.sin(a) * 32]], i > 5 ? '#E0453A' : INK, 2.5); }
  const a = 3.2 + needle * 3.0;
  path(g, [[x, y + 30], [x + Math.cos(a) * 27, y + 30 + Math.sin(a) * 27]], '#E0453A', 4); oval(g, x, y + 30, 5, 5, INK, 0);
}
export function probe(g, x, y, t) {
  g.save(); g.translate(x, y); g.rotate(-.18 + Math.sin(t * 5) * .04);
  [-1, 1].forEach(k => { path(g, [[k * 16, 0], [k * 34, 0]], '#C9CFE0', 4); poly(g, [[k * 34, -11], [k * 68, -11], [k * 68, 11], [k * 34, 11]], '#3E6FE0', 2.5); [45, 57].forEach(px => path(g, [[k * px, -11], [k * px, 11]], '#9FC0FF', 1.5)); });
  poly(g, [[-17, -15], [17, -15], [17, 15], [-17, 15]], grad(g, -15, 15, '#FFD86B', '#B8861F'));
  oval(g, 0, -25, 22, 8, '#EEF1F8', 2.5); path(g, [[0, -25], [0, -42]], INK, 3); oval(g, 0, -43, 4, 4, '#FF6F61', 2);
  g.restore();
}
/* height meter: zero at y = 700, 64 px per metre. Same place in every scene, earlier worlds stay marked. */
export const PPM = 64;
export function meter(g, value, color, marks) {
  const x = 36, y0 = 700, top = y0 - 5 * PPM;
  g.save();
  g.fillStyle = 'rgba(6,8,18,.55)'; g.beginPath(); g.roundRect(x - 12, top - 12, 24, y0 - top + 24, 12); g.fill();
  g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.35)'; g.stroke();
  const h = Math.max(0, value * PPM);
  g.fillStyle = color; g.shadowColor = color; g.shadowBlur = 14; g.beginPath(); g.roundRect(x - 6, y0 - h, 12, h + 2, 5); g.fill(); g.shadowBlur = 0;
  g.font = '700 14px "Segoe UI"'; g.fillStyle = '#C9D4FF'; g.textAlign = 'left';
  for (let i = 0; i <= 5; i++) { const y = y0 - i * PPM; path(g, [[x + 12, y], [x + (i ? 22 : 18), y]], '#C9D4FF', 2, .8); if (i) g.fillText(i + ' m', x + 27, y + 5); }
  for (let i = 1; i < 50; i++) if (i % 10) path(g, [[x + 12, y0 - i * PPM / 10], [x + 16, y0 - i * PPM / 10]], '#C9D4FF', 1, .5);
  marks.forEach(([v, c]) => poly(g, [[x - 14, y0 - v * PPM - 6], [x - 5, y0 - v * PPM], [x - 14, y0 - v * PPM + 6]], c, 1.5));
  g.restore();
}
