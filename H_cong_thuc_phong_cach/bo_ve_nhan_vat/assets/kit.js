// kit.js — "đầu tròn, thân hạt đậu" character kit
// Ink lines: perfect-freehand. A character = one config object. Every library below is an
// open registry: add HAIR.x / OUTFIT.x / POSE.x / ACCESSORY.x / EMOTIONS.x / EYE.x / MOUTH.x / FX.x
// from your own page, or use config.extras for one-off drawing.
import { getStroke } from 'https://esm.sh/perfect-freehand@1.2.2';

export const INK = '#1F1C1A';
const NS = 'http://www.w3.org/2000/svg';
const hid = document.createElementNS(NS, 'svg');
hid.setAttribute('width', 0); hid.setAttribute('height', 0); hid.style.position = 'absolute';
const mp = document.createElementNS(NS, 'path'); hid.appendChild(mp); document.body.appendChild(hid);

let DEFS = `<radialGradient id="headG" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFF"/><stop offset=".55" stop-color="#F3F0EC"/><stop offset="1" stop-color="#D3CDC5"/></radialGradient><filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="3"/></filter><pattern id="tweed" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0,0 L2,2 M2,4 L4,2" stroke="#3A2412" stroke-width=".5" opacity=".45"/></pattern>`;
let uid = 0;
export const defs = () => DEFS;
export const f = v => (+v).toFixed(1);

/* ================= ink ================= */
function sample(d){
  mp.setAttribute('d', d);
  const L = mp.getTotalLength(), n = Math.max(16, Math.ceil(L / 1.5)), o = [];
  for (let i = 0; i <= n; i++){ const p = mp.getPointAtLength(L * i / n); o.push([p.x, p.y]); }
  return o;
}
function toPath(pts){
  if (!pts.length) return '';
  const d = ['M', f(pts[0][0]), f(pts[0][1]), 'Q'];
  pts.forEach(([x0, y0], i) => { const [x1, y1] = pts[(i + 1) % pts.length]; d.push(f(x0), f(y0), f((x0 + x1) / 2), f((y0 + y1) / 2)); });
  return d.join(' ') + 'Z';
}
const PF = {thinning: .7, smoothing: .6, streamline: .1, simulatePressure: false, last: true};
/** open stroke. prof 'belly' = thick middle, thin ends; 'taper' = thick start, thin end. Width ≈ 0.5–1.7 × size */
export function ink(d, size = 2, {prof = 'belly', color = INK, op = 1} = {}){
  const p = sample(d), n = p.length - 1;
  const pts = p.map(([x, y], i) => [x, y, prof === 'taper' ? 1 - (i / n) * .75 : .15 + .85 * Math.sin(Math.PI * i / n)]);
  return `<path d="${toPath(getStroke(pts, {...PF, size}))}" fill="${color}" opacity="${op}"/>`;
}
/** closed outline, thicker on the shadow side (down-right), thinner on the lit side */
export function inkC(d, size = 2.2, color = INK){
  const p = sample(d); p.pop();
  const n = p.length; let A = 0;
  p.forEach((a, i) => { const b = p[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; });
  const s = A > 0 ? -1 : 1;
  const pts = p.map((a, i) => {
    const b = p[(i + 1) % n], c = p[(i - 1 + n) % n];
    const tx = b[0] - c[0], ty = b[1] - c[1], l = Math.hypot(tx, ty) || 1;
    return [a[0], a[1], .25 + .75 * Math.max(0, (-ty / l * s) * .42 + (tx / l * s) * .9)];
  });
  pts.push(pts[0], pts[1]);
  return `<path d="${toPath(getStroke(pts, {...PF, size}))}" fill="${color}"/>`;
}
const inkO = (d, o = {}) => ink(d, (o.a ?? 3) / 1.5, {prof: o.prof || 'taper', color: o.color, op: o.op});

/* ================= helpers ================= */
export function lg(a, b){ const i = 'g' + (++uid); DEFS += `<linearGradient id="${i}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; return `url(#${i})`; }
export function clip(d){ const i = 'c' + (++uid); DEFS += `<clipPath id="${i}"><path d="${d}"/></clipPath>`; return `url(#${i})`; }
export const shape = (d, fill, size = 2, color = INK) => `<path d="${d}" fill="${fill}"/>` + inkC(d, size, color);
export const line = (d, col, w, x = '') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
export const mirror = s => `<g transform="scale(-1,1)">${s}</g>`;
export const ell = (x, y, rx, ry) => `M${x - rx},${y} A${rx},${ry} 0 1,0 ${x + rx},${y} A${rx},${ry} 0 1,0 ${x - rx},${y}Z`;
export function starD(x, y, R, r, k = 5){ let d = ''; for (let i = 0; i < k * 2; i++){ const a = -Math.PI / 2 + i * Math.PI / k, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + f(x + Math.cos(a) * q) + ',' + f(y + Math.sin(a) * q); } return d + 'Z'; }
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
/** skin/head fill. Default = the style's off-white head; pass head.fill for any other tone */
const skinCache = {};
export function skin(c){
  const col = c.head?.fill; if (!col) return 'url(#headG)';
  if (!skinCache[col]){ const i = 'sk' + (++uid); skinCache[col] = `url(#${i})`;
    DEFS += `<radialGradient id="${i}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${mix(col, '#FFFFFF', .45)}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${mix(col, '#3A2A1E', .25)}"/></radialGradient>`; }
  return skinCache[col];
}
const faceBg = c => c.head?.fill ? mix(c.head.fill, '#FFFFFF', .2) : '#F2EFEB';
export function headD(rx, ry, jaw = 1){
  const k = .5523;
  return `M0,${-ry} C${k * rx},${-ry} ${rx},${-k * ry} ${rx},0 C${rx},${k * ry * 1.1} ${k * rx * jaw},${ry} 0,${ry} C${-k * rx * jaw},${ry} ${-rx},${k * ry * 1.1} ${-rx},0 C${-rx},${-k * ry} ${-k * rx},${-ry} 0,${-ry}Z`;
}
/** bean torso. B = {top, bottom, ht (shoulder half-width), hm (belly), hb (hem)} */
export function bean(B){
  const {top: y0, bottom: y1, ht, hm, hb} = B, h = y1 - y0;
  return `M${-ht},${y0} C${-hm - 3},${y0 + h * .28} ${-hm - 1},${y1 - h * .22} ${-hb},${y1 - 2} Q0,${y1 + 9} ${hb},${y1 - 2} C${hm + 1},${y1 - h * .22} ${hm + 3},${y0 + h * .28} ${ht},${y0} Q0,${y0 - 9} ${-ht},${y0}Z`;
}
/** fill + clipped details + soft shade + rim light + ink outline */
export function torso(B, [top, bot], detail){
  const d = bean(B), {hm, bottom: y1} = B;
  return `<path d="${d}" fill="${lg(top, bot)}"/><g clip-path="${clip(d)}">${detail}<ellipse cx="${hm * .85}" cy="${y1 - 30}" rx="14" ry="44" fill="#000" opacity=".09"/></g>` +
    ink(`M${-hm + 4},${B.top + 12} C${-hm},${B.top + 28} ${-hm},${y1 - 22} ${-hm + 5},${y1 - 8}`, 1.4, {color: '#fff', op: .5}) + inkC(d, 2.3);
}
const MIT = 'M-3.5,0 C-4,2 -6,2.5 -8.5,3.5 C-10.5,4.5 -10,7.5 -7,7.5 C-6.5,10.5 -5,14 0,14 C5,14 6.5,10.5 6,6 C5.8,3 4.5,1 3.5,0Z';
const FIST = 'M-6,0 C-9,3 -9.5,11 -5,13.5 C-1,15.5 5,15 7.5,11 C9.5,7 8,2 5,0Z';
const PAW = 'M-7,0 C-10,4 -10,12 -5,14 C-1,15.5 3,15.5 7,14 C11,12 10,4 7,0Z';
/** hand kinds: 'mitten' (default), 'fist', 'paw'. band = wrist band colour */
export function hand(x, y, dx, dy, m = 1, fill = 'url(#headG)', kind = 'mitten', band = null){
  const a = Math.atan2(dy, dx) * 180 / Math.PI - 90;
  const K = {
    mitten: `<path d="${MIT}" fill="${fill}"/>${line('M-1,9 L-1,12.4 M2.6,8.4 L2.6,12', '#9A8F84', .9)}${inkC(MIT, 1.5)}`,
    fist: `<path d="${FIST}" fill="${fill}"/>${line('M-6,4.5 Q-1,7.5 5,5.5', '#9A8F84', 1)}${line('M-3.5,10.8 L-3.5,13.6 M.5,11.4 L.5,14.4 M4.4,10.4 L4.4,13', '#8A7F74', .9)}${inkC(FIST, 1.6)}`,
    paw: `<path d="${PAW}" fill="${fill}"/>${line('M-3,10 L-3,14.4 M1,10.4 L1,15 M5,10 L5,14', '#7A6A5C', 1)}${inkC(PAW, 1.6)}`
  };
  const b = band ? shape('M-7.6,-7 L7.6,-7 L8,1.5 L-8,1.5Z', lg(mix(band, '#FFFFFF', .25), band), 1.3) + line('M-6,-4.6 L6,-4.6', '#fff', 1, 'opacity=".45"') : '';
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(a)}) scale(${m},1)">${K[kind] || K.mitten}${b}</g>`;
}
/** arm: stick (default) or sleeve tube (c.arms.sleeve = color) ending in a mitten hand */
export function arm(c, d, x, y, dx, dy, m){
  const sl = c.arms?.sleeve, w = c.arms?.w || 7.6;
  const limb = sl ? line(d, '#0B0B0D', w + 2.4) + line(d, sl, w) + line(d, '#ffffff', 1.4, 'opacity=".25" transform="translate(0,-2.4)"') : ink(d, 2.8, {prof: 'taper'});
  return limb + hand(x, y, dx, dy, m, skin(c), c.arms?.hand, c.arms?.band);
}
export const SHOE_DECO = {
  plain: () => '',
  sneaker: s => line('M-3,1 L4,4 M-1,-1 L6,2', s.stripe || '#D84B3A', 1.5),
  maryjane: () => line('M-4,-1 L5,-3', INK, 1.4) + `<circle cx="5" cy="-3" r="1.1" fill="#F2D15A"/>`,
  laces: () => line('M0,-1 L5,1 M1.5,-2.5 L6,-.5', '#E8D7B8', .9)
};
export function shoe(x, y, dir, s){
  if (s.style === 'boot'){
    const d = 'M-7,-22 L7,-22 L7.5,-2 C11,-1 15,1 15,4.5 L15,7 L-9,7 C-9,2 -8,-2 -7.5,-6Z', so = 'M-9.5,7 L15.5,7 L15.5,9.6 C8,11 -4,11 -9.5,9.6Z', t = 'M-8.4,-25 L8.4,-25 L8.4,-17 L-8.4,-17Z';
    return `<g transform="translate(${x},${y}) scale(${dir},1)">${shape(so, s.sole || '#222', 1.3)}<path d="${d}" fill="${lg(s.c[0], s.c[1])}"/>${line('M-5,-12 Q0,-10 6,-12', mix(s.c[1], '#000000', .3), 1)}${inkC(d, 1.8)}${shape(t, lg(mix(s.trim || '#E8C547', '#FFFFFF', .25), s.trim || '#E8C547'), 1.4)}${ink('M2,-15 C3,-8 3,-4 5,-1', 1.3, {color: '#fff', op: .5})}</g>`;
  }
  const d = 'M-6,-3 C-7,2 -8,4 -9,7 L12,7 C15,7 15,3 12,1 C9,-1 5,-1 3,-4Z', so = 'M-9,7 L12.5,7 L12.5,9.6 C7,10.9 -4,10.9 -9,9.6Z';
  return `<g transform="translate(${x},${y}) scale(${dir},1)">${shape(so, s.sole || '#222', 1.3)}<path d="${d}" fill="${lg(s.c[0], s.c[1])}"/>${(SHOE_DECO[s.style || 'plain'])(s)}${inkC(d, 1.7)}${ink('M4,-1.2 C7,-.5 9,.6 10.5,2', 1, {color: '#fff', op: .6})}</g>`;
}

/* ================= faces ================= */
export const EMOTIONS = {
  binh_thuong: {label: 'Bình thường', brow: [[0, 1], [0, 1]], eye: ['dot', 'dot'], mouth: 'smile', fx: []},
  vui:         {label: 'Vui',         brow: [[-3, -1], [-3, -1]], eye: ['happy', 'happy'], mouth: 'bigopen', fx: []},
  dac_y:       {label: 'Đắc ý',       brow: [[1, 2], [-4, -3]], eye: ['half', 'half'], mouth: 'smirk', fx: []},
  ngac_nhien:  {label: 'Ngạc nhiên',  brow: [[-6, -5], [-6, -5]], eye: ['big', 'big'], mouth: 'o', fx: []},
  lo_lang:     {label: 'Lo lắng',     brow: [[-5, 1], [-5, 1]], eye: ['small', 'small'], mouth: 'wavy', fx: ['sweat1']},
  tuc_gian:    {label: 'Tức giận',    brow: [[4, -2], [4, -2]], eye: ['angry', 'angry'], mouth: 'teeth', fx: ['vein']},
  buon:        {label: 'Buồn',        brow: [[-4, 2], [-4, 2]], eye: ['sad', 'sad'], mouth: 'frown', fx: ['tear']},
  so_hai:      {label: 'Sợ hãi',      brow: [[-7, -3], [-7, -3]], eye: ['tiny', 'tiny'], mouth: 'scared', fx: ['gloom', 'sweat']},
  buon_ngu:    {label: 'Buồn ngủ',    brow: [[1, 2], [1, 2]], eye: ['closed', 'closed'], mouth: 'yawn', fx: ['zzz']},
  nguong:      {label: 'Ngượng ngùng', brow: [[-3, 0], [-3, 0]], eye: ['side', 'side'], mouth: 'wobble', fx: ['hatch']},
  boi_roi:     {label: 'Bối rối',     brow: [[0, 1], [-6, -7]], eye: ['dot', 'squint'], mouth: 'squiggle', fx: ['question']},
  phan_khich:  {label: 'Phấn khích',  brow: [[-6, -4], [-6, -4]], eye: ['star', 'star'], mouth: 'bigopen', fx: ['sparkle']},
  nghiem:      {label: 'Nghiêm túc',  brow: [[2, 0], [2, 0]], eye: ['dot', 'dot'], mouth: 'flat', fx: []}
};
const BLUSH = {nguong: 1, phan_khich: .85, vui: .8, dac_y: .8, buon: .35};
function dot(x, y, rx, ry, F){
  if (F?.iris) return animeEye(x, y, rx, ry, F);
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${INK}"/><circle cx="${f(x - rx * .3)}" cy="${f(y - ry * .42)}" r="${f(rx * .38)}" fill="#fff"/><circle cx="${f(x + rx * .3)}" cy="${f(y + ry * .4)}" r="${f(rx * .16)}" fill="#fff"/>`;
}
function lid(x, g, F, sad, bg){
  const {ey, erx, ery} = F, ox = x + g * erx * 1.7, ix = x - g * erx * 1.5;
  const oy = sad ? ey - ery * .15 : ey - ery * 1.05, iy = sad ? ey - ery * 1.05 : ey - ery * .25;
  return `<path d="M${ox},${oy} L${ix},${iy} L${ix},${ey - ery * 2.2} L${ox},${ey - ery * 2.2}Z" fill="${bg}"/>` + ink(`M${ox},${oy} L${ix},${iy}`, 1.7);
}
export const EYE = {
  dot: (x, g, F) => dot(x, F.ey, F.erx, F.ery, F),
  big: (x, g, F) => dot(x, F.ey, F.erx * 1.25, F.ery * 1.3, F),
  small: (x, g, F) => dot(x, F.ey, F.erx * .9, F.ery * .9, F),
  half: (x, g, F) => dot(x, F.ey + F.ery * .3, F.erx, F.ery * .6, F) + ink(`M${x - F.erx * 1.8},${F.ey - F.ery * .1} Q${x},${F.ey - F.ery * .4} ${x + F.erx * 1.8},${F.ey}`, 1.8),
  happy: (x, g, F) => ink(`M${x - F.erx * 1.6},${F.ey + 1.5} Q${x},${F.ey - F.ery * 1.4} ${x + F.erx * 1.6},${F.ey + 1.5}`, 1.9),
  sad: (x, g, F, c) => dot(x, F.ey + 1, F.erx, F.ery, F) + lid(x, g, F, true, faceBg(c)),
  angry: (x, g, F, c) => dot(x, F.ey + F.ery * .15, F.erx, F.ery * .8, F) + lid(x, g, F, false, faceBg(c)),
  tiny: (x, g, F) => shape(ell(x, F.ey, F.erx * 1.6, F.ery * 1.3), '#fff', 1.3) + `<circle cx="${x}" cy="${F.ey + .5}" r="1.7" fill="${INK}"/>`,
  closed: (x, g, F) => ink(`M${x - F.erx * 1.7},${F.ey} Q${x},${F.ey + F.ery * 1.1} ${x + F.erx * 1.7},${F.ey}`, 1.9),
  side: (x, g, F) => dot(x + F.erx * .7, F.ey + .5, F.erx * .9, F.ery * .85, F),
  squint: (x, g, F) => ink(`M${x + g * F.erx * 1.5},${F.ey - 3.5} L${x - g * F.erx * 1.2},${F.ey} L${x + g * F.erx * 1.5},${F.ey + 3.5}`, 1.8),
  star: (x, g, F) => shape(starD(x, F.ey, 8, 3.6), '#FFD43B', 1.5) + `<circle cx="${x - 1.5}" cy="${F.ey - 2}" r="1.2" fill="#fff"/>`
};
export const MOUTH = {
  smile: m => ink(`M-6,${m} Q0,${m + 4} 6,${m}`, 1.6),
  flat: m => ink(`M-5,${m + 1} Q0,${m + 1.6} 5,${m + 1}`, 1.5),
  frown: m => ink(`M-7,${m + 3} Q0,${m - 3} 7,${m + 3}`, 1.7),
  smirk: m => ink(`M-6,${m + 1.5} Q2,${m + 4} 8,${m - 3}`, 1.6) + ink(`M7,${m - 4.5} Q9.5,${m - 3} 8.5,${m - 1}`, .8),
  wavy: m => ink(`M-7,${m + 1.5} Q-3.5,${m - 1.8} 0,${m + 1.2} Q3.5,${m + 4} 7,${m + .8}`, 1.4),
  wobble: m => ink(`M-5,${m + 1} Q-2.5,${m + 3.5} 0,${m + 1} Q2.5,${m + 3.5} 5,${m + 1}`, 1.4),
  squiggle: m => ink(`M-4,${m + 2} Q0,${m - 2} 3,${m + 1} Q7,${m + 4} 10,${m - 1}`, 1.5),
  o: m => shape(ell(0, m + 2, 4.6, 5.4), '#6B2626', 1.3),
  yawn: m => `<path d="${ell(0, m + 2, 5, 7)}" fill="#6B2626"/><ellipse cx="0" cy="${m + 6}" rx="3.4" ry="2.4" fill="#E07A78"/>` + inkC(ell(0, m + 2, 5, 7), 1.4),
  scared: m => shape(`M-9,${m} Q-4.5,${m - 3} 0,${m} Q4.5,${m - 3} 9,${m} L8,${m + 6} Q4,${m + 4} 0,${m + 6} Q-4,${m + 4} -8,${m + 6}Z`, '#6B2626', 1.3) + line(`M-7,${m + .6} Q0,${m - 1} 7,${m + .6}`, '#fff', 1.4),
  teeth: m => { const d = `M-9,${m - 2.5} L9,${m - 2.5} Q11,${m + 1.5} 9,${m + 5} L-9,${m + 5} Q-11,${m + 1.5} -9,${m - 2.5}Z`;
    return `<path d="${d}" fill="#fff"/>` + line(`M-10,${m + 1.2} L10,${m + 1.2} M-4.5,${m - 2.5} L-4.5,${m + 5} M0,${m - 2.5} L0,${m + 5} M4.5,${m - 2.5} L4.5,${m + 5}`, '#8A8079', .8) + inkC(d, 1.4); },
  bigopen: m => { const d = `M-10,${m - 3} Q0,${m + 15} 10,${m - 3} Q0,${m} -10,${m - 3}Z`;
    return `<path d="${d}" fill="#6B2626"/><g clip-path="${clip(d)}"><ellipse cx="0" cy="${m + 9}" rx="6" ry="4" fill="#E07A78"/></g>` + inkC(d, 1.5); }
};
const spark = (x, y, s) => shape(starD(x, y, s, s * .3, 4), '#FFD43B', 1.1);
const drop = (x, y) => `<path d="M${x},${y - 7} C${x + 3},${y - 2} ${x + 4.5},${y + 1.5} ${x},${y + 4.5} C${x - 4.5},${y + 1.5} ${x - 3},${y - 2} ${x},${y - 7}Z" fill="#9ED6F5" stroke="#2F78A8" stroke-width="1.1"/>`;
export const FX = {
  tear: (c, F) => drop(-F.ex - 3, F.ey + F.ery + 6) + line(`M${-F.ex - 3},${F.ey + F.ery + 10} L${-F.ex - 3},${F.ey + F.ery + 16}`, '#9ED6F5', 1.6),
  gloom: (c, F, cl) => `<g clip-path="${cl}">` + line(Array.from({length: 9}, (_, i) => `M${-32 + i * 8},${-c.head.ry} L${-32 + i * 8},${-c.head.ry * .25}`).join(' '), '#5D6FB0', 1.6, 'opacity=".55"') + `</g>`,
  sweat: c => drop(c.head.rx * .85, -c.head.ry * .05) + drop(-c.head.rx * .9, -c.head.ry * .2),
  sweat1: c => drop(c.head.rx * .82, -c.head.ry * .1),
  vein: c => `<g transform="translate(${c.head.rx * .62},${-c.head.ry * .55})">${line('M-5,-2 Q-2,-2 -2,-5 M2,-5 Q2,-2 5,-2 M5,2 Q2,2 2,5 M-2,5 Q-2,2 -5,2', '#D9443A', 2)}</g>`,
  zzz: c => [[.75, -.75, 16], [1.05, -1.05, 12], [1.28, -1.3, 9]].map(([x, y, s]) => `<text x="${c.head.rx * x}" y="${c.head.ry * y}" font-size="${s}" font-weight="900" fill="#6A7BB5" stroke="${INK}" stroke-width=".8" paint-order="stroke">Z</text>`).join(''),
  hatch: (c, F) => [-1, 1].map(g => line(`M${g * (F.ex + 4)},${F.ey + F.ery + 7} l3,-4 M${g * (F.ex + 8)},${F.ey + F.ery + 7} l3,-4 M${g * (F.ex + 12)},${F.ey + F.ery + 7} l3,-4`, '#D9534F', 1.1)).join(''),
  question: c => `<text x="${c.head.rx * .9}" y="${-c.head.ry * .65}" font-size="28" font-weight="900" fill="#FFC928" stroke="${INK}" stroke-width="1.6" paint-order="stroke">?</text>`,
  sparkle: c => spark(-c.head.rx - 10, -c.head.ry * .5, 7) + spark(c.head.rx + 12, -c.head.ry * .2, 6) + spark(c.head.rx * .75, -c.head.ry - 10, 5)
};

/* ================= hair (each returns {back, front}) ================= */
function hairFront(d, h, cl, extra, size = 2.2){
  return `<g clip-path="${cl}"><path d="${d}" transform="translate(1.5,5)" fill="#2A1E16" opacity=".18"/></g><path d="${d}" fill="${lg(h.c1, h.c2)}"/>${extra}` + inkC(d, size);
}
const strands = (arr, col, w = 1.1) => arr.map(d => ink(d, w, {color: col})).join('');
export const HAIR = {
  none: () => ({back: '', front: ''}),
  messy(h, cl){
    const d = 'M-46,0 C-50,-26 -38,-50 -10,-52 C-4,-57 8,-57 12,-52 C36,-52 52,-30 46,0 C44,-6 41,-10 38,-8 C38,-14 34,-18 30,-14 C28,-20 22,-22 18,-16 C14,-22 8,-22 6,-15 C2,-21 -6,-20 -8,-14 C-12,-20 -20,-20 -22,-13 C-26,-18 -34,-16 -34,-10 C-38,-12 -43,-8 -46,0Z';
    return {back: '', front: hairFront(d, h, cl, shape('M-3,-52 C-7,-62 2,-67 9,-61 C4,-60 2,-57 4,-52Z', h.c2, 1.4) +
      strands(['M-32,-28 Q-22,-40 -8,-45', 'M-22,-20 Q-10,-32 8,-38', 'M6,-27 Q20,-38 34,-30', 'M24,-20 Q34,-26 40,-14', 'M-40,-14 Q-38,-24 -30,-32'], h.c3) +
      ink('M-26,-40 Q0,-51 26,-40', 2.8, {color: h.hl, op: .6}))};
  },
  bald_sides(h){
    const tuft = 'M-38,-16 C-50,-18 -56,-6 -51,2 C-56,8 -52,18 -42,16 C-44,10 -40,6 -44,2 C-40,-2 -42,-10 -38,-16Z';
    const t = `<path d="${tuft}" fill="${lg(h.c1, h.c2)}"/>` + strands(['M-46,-10 Q-50,-4 -48,2', 'M-48,6 Q-50,10 -46,14'], h.c3, .9) + inkC(tuft, 1.9);
    return {back: '', front: t + mirror(t) + `<ellipse cx="-15" cy="-27" rx="11" ry="4.2" transform="rotate(-24 -15 -27)" fill="#fff" opacity=".9"/><circle cx="-2" cy="-34" r="1.8" fill="#fff" opacity=".9"/>`};
  },
  bob(h, cl){
    const back = 'M-47,30 C-52,-8 -42,-50 0,-52 C42,-50 52,-8 47,30 C44,34 38,34 35,30 L-35,30 C-38,34 -44,34 -47,30Z';
    const bangs = 'M-41,-6 C-42,-38 -22,-50 0,-50 C22,-50 42,-38 41,-6 C37,-13 31,-12 27,-16 C21,-10 13,-14 7,-12 C1,-16 -7,-10 -13,-14 C-21,-10 -27,-16 -33,-10 C-37,-10 -39,-8 -41,-6Z';
    const clipS = h.clip ? `<g transform="translate(23,-25) rotate(24)">${shape('M-6,-2 L6,-2 Q8,0 6,2 L-6,2 Q-8,0 -6,-2Z', h.clip, 1.1)}<circle cx="-3" cy="0" r=".9" fill="#fff"/></g>` : '';
    return {back: `<path d="${back}" fill="${lg(h.c1, h.c2)}"/>` + strands(['M-44,-10 Q-47,10 -42,28', 'M-38,0 Q-40,16 -38,28', 'M44,-10 Q47,10 42,28', 'M38,0 Q40,16 38,28'], h.c3) + inkC(back, 2.1),
      front: hairFront(bangs, h, cl, strands(['M-20,-44 Q-24,-30 -26,-15', 'M-4,-48 Q-6,-32 -7,-14', 'M14,-46 Q16,-30 13,-15', 'M30,-38 Q34,-26 30,-16', 'M-32,-34 Q-36,-24 -35,-12'], h.c3) + ink('M-30,-36 Q0,-49 30,-36', 3, {color: h.hl, op: .75})) + clipS};
  },
  wild_white(h){
    const tuft = 'M-36,-22 C-46,-30 -60,-22 -56,-10 C-64,-6 -62,8 -52,8 C-56,16 -46,22 -40,14 C-42,4 -38,-8 -36,-22Z';
    const t = `<path d="${tuft}" fill="${lg(h.c1, h.c2)}"/>` + strands(['M-50,-16 Q-45,-14 -47,-7', 'M-54,0 Q-49,0 -48,6', 'M-44,-22 Q-41,-18 -43,-14'], h.c3, .9) + inkC(tuft, 1.9);
    return {back: '', front: t + mirror(t) + inkO('M-4,-43 C-10,-56 -2,-65 4,-57', {a: 2.2}) + inkO('M6,-43 C4,-58 16,-63 17,-51', {a: 2.2})};
  },
  pigtails(h, cl){
    const back = 'M-45,8 C-50,-26 -34,-52 0,-53 C34,-52 50,-26 45,8 Q0,2 -45,8Z';
    const tail = 'M-40,-16 C-62,-20 -72,2 -66,22 C-63,32 -56,38 -50,32 C-56,20 -54,4 -42,-4Z';
    const bangs = 'M-44,-4 C-46,-36 -24,-52 0,-52 C24,-52 46,-36 44,-4 C40,-10 34,-8 30,-14 C26,-6 18,-8 14,-14 C10,-6 2,-8 0,-15 C-2,-8 -10,-6 -14,-14 C-18,-8 -26,-6 -30,-14 C-34,-8 -40,-10 -44,-4Z';
    const T = `<path d="${tail}" fill="${lg(h.c1, h.c2)}"/>` + strands(['M-56,-8 Q-64,6 -60,22', 'M-50,-4 Q-57,10 -55,26'], h.c3, 1) + ink('M-60,-10 Q-67,0 -66,12', 2.2, {color: h.hl, op: .6}) + inkC(tail, 2) + shape(ell(-42, -10, 4.8, 5.5), h.tie || '#E0453A', 1.3) + `<circle cx="-43.5" cy="-12" r="1.3" fill="#fff" opacity=".8"/>`;
    return {back: `<path d="${back}" fill="${lg(h.c1, h.c2)}"/>` + inkC(back, 2) + T + mirror(T),
      front: hairFront(bangs, h, cl, strands(['M-22,-46 Q-26,-30 -28,-15', 'M-8,-50 Q-10,-32 -12,-15', 'M8,-50 Q10,-32 12,-15', 'M24,-44 Q28,-30 28,-15', 'M-36,-32 Q-40,-22 -38,-10', 'M36,-32 Q40,-22 38,-10'], h.c3) + ink('M-30,-38 Q0,-51 30,-38', 3, {color: h.hl, op: .7}))};
  },
  curtain(h, cl){
    const d = 'M-46,8 C-54,-28 -38,-62 0,-63 C38,-62 54,-28 46,8 C42,0 40,-6 36,-10 C33,-6 31,-5 28,-4 C26,-8 23,-11 20,-12 C17,-10 14,-8 12,-6 C10,-10 7,-15 4,-18 C2,-12 0,-7 -2,-4 C-4,-7 -6,-10 -8,-12 C-11,-7 -13,-3 -16,-1 C-19,-5 -22,-8 -26,-10 C-28,-6 -30,-4 -32,-2 C-35,-4 -38,-5 -40,-6 C-42,-2 -44,3 -46,8Z';
    return {back: '', front: `<g transform="translate(0,-3)">` + hairFront(d, h, cl, strands(['M-30,-52 Q-40,-30 -40,-10', 'M-16,-60 Q-24,-34 -26,-14', 'M-2,-61 Q-6,-36 -10,-16', 'M8,-58 Q6,-40 4,-22', 'M20,-57 Q28,-34 24,-12', 'M34,-49 Q42,-30 38,-12', 'M-40,-40 Q-46,-20 -44,0'], h.c3) +
      ink('M-30,-48 Q0,-61 30,-48', 3.2, {color: h.hl, op: .55}) + ink('M-8,-62 C-12,-70 -2,-74 4,-68', 1.6), 2.3) + `</g>`};
  },
  police_cap(h, cl){
    const crown = 'M-47,-8 C-52,-38 -30,-58 0,-58 C30,-58 52,-38 47,-8 Q0,-14 -47,-8Z', band = 'M-46,-15 Q0,-21 46,-15 L46,-6 Q0,-12 -46,-6Z', visor = 'M-41,-8 Q0,-14 41,-8 Q33,3 0,4 Q-33,3 -41,-8Z';
    return {back: '', front: `<g clip-path="${cl}"><path d="M-50,0 Q0,24 50,0 L50,-12 L-50,-12Z" fill="#000" opacity=".12"/></g>` +
      shape('M-45,-4 L-40,-4 L-41,11 L-45,7Z', h.c3 || '#33333C', .9) + shape('M45,-4 L40,-4 L41,11 L45,7Z', h.c3 || '#33333C', .9) +
      `<path d="${crown}" fill="${lg(h.c1, h.c2)}"/>` + strands(['M-30,-47 Q-24,-30 -26,-14', 'M30,-47 Q24,-30 26,-14', 'M-12,-56 Q-10,-36 -10,-15', 'M12,-56 Q10,-36 10,-15'], '#13203F', 1) +
      ink('M-34,-40 Q-16,-54 6,-54', 3, {color: h.hl || '#6F8DC8', op: .55}) + inkC(crown, 2.2) +
      shape(band, '#121A30', 1.6) + line('M-44,-11 Q0,-17 44,-11', '#D9B44A', 1.3) +
      `<path d="${visor}" fill="${lg('#2A3550', '#0B1020')}"/>` + ink('M-26,-5 Q0,-1 22,-5', 1.5, {color: '#8C9AB8', op: .6}) + inkC(visor, 2.2) +
      `<circle cx="0" cy="-33" r="7" fill="${lg('#F1D06A', '#B8901F')}" stroke="#6E5210" stroke-width="1.1"/><path d="${starD(0, -33, 5, 2)}" fill="#8A6A14"/>`};
  }
};

/* ================= accessories (drawn over the face & hair) ================= */
export const ACCESSORY = {
  glasses(c, F, o){
    const {ey} = F, fr = o.frame || '#5E646C'; let s = '';
    [-1, 1].forEach(k => {
      const x = k * F.ex;
      let r;
      if (o.shape === 'round') r = ell(x, ey, o.r || 10.5, o.r || 10.5);
      else { const w = (o.w || 20) / 2, h = (o.h || 13) / 2;
        r = `M${x - w + 3},${ey - h} L${x + w - 3},${ey - h} Q${x + w},${ey - h} ${x + w},${ey - h + 3} L${x + w},${ey + h - 3} Q${x + w},${ey + h} ${x + w - 3},${ey + h} L${x - w + 3},${ey + h} Q${x - w},${ey + h} ${x - w},${ey + h - 3} L${x - w},${ey - h + 3} Q${x - w},${ey - h} ${x - w + 3},${ey - h}Z`; }
      const hw = o.shape === 'round' ? (o.r || 10.5) : (o.w || 20) / 2;
      s += `<path d="${r}" fill="#DDEBF3" opacity=".3"/>` + line(`M${x - hw * .6},${ey + 1} L${x - hw * .2},${ey - 4}`, '#fff', 1.4, 'opacity=".8"') + inkC(r, o.thick || 1.2, fr);
      s += ink(`M${k * (F.ex + hw)},${ey - 2} L${k * c.head.rx},${ey - 4}`, 1.2, {color: fr});
    });
    const hw = o.shape === 'round' ? (o.r || 10.5) : (o.w || 20) / 2;
    return s + ink(`M${-F.ex + hw},${ey - 1.5} Q0,${ey - 4.5} ${F.ex - hw},${ey - 1.5}`, 1.3, {color: fr});
  },
  mustache(c, F, o){
    const y = o.y ?? F.my - 9, d = `M-17,${y + 4} C-13,${y - 4} -5,${y - 4} 0,${y} C5,${y - 4} 13,${y - 4} 17,${y + 4} C14,${y + 8} 8,${y + 7} 4,${y + 5} C2,${y + 7} -2,${y + 7} -4,${y + 5} C-8,${y + 7} -14,${y + 8} -17,${y + 4}Z`;
    return `<path d="${d}" fill="${lg(o.color || '#3A3330', '#1A1716')}"/>` + inkC(d, 1.4);
  },
  wrinkles: (c, F) => strands(['M-14,-27 Q0,-31 14,-27', 'M-11,-22 Q0,-25 11,-22'], '#B9B0A4', 1),
  smile_lines: (c, F) => strands([`M-17,${F.my - 15} Q-22,${F.my - 7} -18,${F.my + 1}`, `M17,${F.my - 15} Q22,${F.my - 7} 18,${F.my + 1}`, `M-12,${c.head.ry - 4} Q0,${c.head.ry} 12,${c.head.ry - 4}`], '#B3AAA0', 1),
  stubble(c){ let s = ''; for (let i = 0; i < 30; i++){ const a = (.18 + .64 * i / 29) * Math.PI, r = .78 + .1 * Math.sin(i * 2.3); s += `<circle cx="${f(Math.cos(a) * c.head.rx * r * .95)}" cy="${f(Math.sin(a) * c.head.ry * r + 4)}" r=".75" fill="#7F776C" opacity=".55"/>`; } return s; },
  freckles: (c, F) => [-1, 1].map(g => [0, 1, 2].map(i => `<circle cx="${g * (F.ex + 4 + i * 4)}" cy="${F.ey + F.ery + 4 + (i % 2) * 2}" r=".9" fill="#B07A5A" opacity=".7"/>`).join('')).join(''),
  age_spots: () => `<circle cx="22" cy="-30" r="1.6" fill="#CDBBA4"/><circle cx="27" cy="-25" r="1.1" fill="#CDBBA4"/>`
};

/* ================= outfits (torso + clothing; arms come from POSE) ================= */
const S = (d, fill, size, col) => shape(d, fill, size, col);
export const OUTFIT = {
  plain(c, B){ return torso(B, c.outfit.shirt || ['#8AB4E8', '#5F8CC8'], ''); },
  hoodie(c, B){
    const o = c.outfit, [a, b] = o.shirt || ['#F38D41', '#D06622'];
    const det = `<rect x="-40" y="${B.bottom - 12}" width="80" height="20" fill="${o.rib || '#C25C1C'}"/>` +
      line(Array.from({length: 26}, (_, i) => `M${-38 + i * 3},${B.bottom - 11} L${-38 + i * 3},${B.bottom + 8}`).join(' '), o.fold || '#A44C14', .8) +
      S('M-17,76 L17,76 L21,100 L-21,100Z', a, .9, o.fold || '#8E4312') + line('M-15,78.6 L15,78.6 L18.4,97.6 L-18.4,97.6Z', '#FFFFFF', .9, 'opacity=".5" stroke-dasharray="2 1.6"') +
      strands(['M-25,58 Q-18,62 -20,71', 'M25,58 Q18,62 20,71'], o.fold || '#A44C14', 1);
    return torso(B, [a, b], det) + S('M-24,35 C-31,44 -22,53 -10,50 L10,50 C22,53 31,44 24,35 C14,45 -14,45 -24,35Z', lg(a, b), 1.6) +
      line('M-6,49 C-7,58 -6,64 -8,71 M6,49 C7,58 6,63 8,70', '#5A3010', 2.8) + line('M-6,49 C-7,58 -6,64 -8,71 M6,49 C7,58 6,63 8,70', '#FFF3E6', 1.5);
  },
  suit(c, B){
    const o = c.outfit, tie = 'M-3,48 L3,48 L6.5,78 L0,87 L-6.5,78Z', lap = 'M-11,37 L-21,44 L-15,50 L-19,54 L-1,72 L0,66Z';
    const [a, b] = o.shirt || ['#3A5A9A', '#1E3263'], tc = o.tie || '#D64040';
    const L = `<path d="${lap}" fill="${lg(mix(a, '#ffffff', .08), b)}"/>` + inkC(lap, 1, '#101C38');
    const det = line(Array.from({length: 15}, (_, i) => `M${-35 + i * 5},30 L${-35 + i * 5},130`).join(' '), '#fff', .7, 'opacity=".09"') +
      S('M-11,37 L0,66 L11,37Z', '#F6F5F1', .9) + `<path d="${tie}" fill="${lg(tc, mix(tc, '#000000', .3))}"/><g clip-path="${clip(tie)}">${line('M-8,52 L8,60 M-8,60 L8,68 M-8,68 L8,76 M-8,76 L8,84', '#fff', 1.1, 'opacity=".45"')}</g>` + inkC(tie, 1.1) +
      S('M-4,42 L4,42 L3,48 L-3,48Z', mix(tc, '#000000', .15), 1) + L + mirror(L) + line('M0,70 L0,130', '#101C38', 1.2) +
      `<circle cx="3" cy="88" r="2.3" fill="#151515"/><circle cx="3" cy="102" r="2.3" fill="#151515"/>` +
      S('M-23.5,62 L-20.5,56.5 L-18.5,62Z M-19.5,62 L-16.5,57.5 L-14.5,62.6Z', '#fff', .6) + line('M-25,62.5 L-13,63.2 M-28,99 L-13,100 M28,99 L13,100', '#101C38', 1.1);
    return torso(B, [a, b], det);
  },
  labcoat(c, B){
    const o = c.outfit, inner = 'M-11,37 L11,37 L13,130 L-13,130Z', pocket = 'M-26,86 L-15,86 L-15,98 Q-20.5,100 -26,98Z', [ia, ib] = o.inner || ['#4CC793', '#2B9469'];
    const det = `<path d="${inner}" fill="${lg(ia, ib)}"/>` + line(Array.from({length: 10}, (_, i) => `M${-11 + i * 2.5},44 L${-11.4 + i * 2.6},130`).join(' '), mix(ib, '#000000', .1), .7) +
      ink('M-8,38 Q0,46 8,38', 1.2, {color: mix(ib, '#000000', .3)}) + line('M-11,37 L-19,43 L-14,51 L-13,130 M11,37 L19,43 L14,51 L13,130', '#A39C92', 1.3) +
      `<rect x="-23.5" y="79" width="2.8" height="9" rx="1" fill="#3C6FD1" stroke="${INK}" stroke-width=".6"/>` + `<path d="${pocket}" fill="#EEEBE5"/>` + line(pocket, '#A39C92', 1.1) +
      `<rect x="14" y="58" width="9" height="12" rx="1.5" fill="#fff" stroke="#6E8DA8" stroke-width="1"/><rect x="15.8" y="60" width="3.5" height="4" fill="#9CC0DE"/>` + strands(['M-22,58 Q-18,62 -19,70', 'M22,74 Q18,80 20,88'], '#B5AEA4', 1);
    return torso(B, o.shirt || ['#FBFAF7', '#D9D4CC'], det);
  },
  vest(c, B){
    const o = c.outfit, [va, vb] = o.vest || ['#8E5D37', '#5C381E'];
    const v = 'M-20,40 C-27,58 -28,94 -23,130 L-1.5,130 L-1.5,74 L-7,44Z';
    const vp = d => `<path d="${d}" fill="${lg(va, vb)}"/><path d="${d}" fill="url(#tweed)"/>` + inkC(d, 1.3, '#2E1B0C');
    const det = vp(v) + mirror(vp(v)) + [80, 90, 100, 110].map(y => `<circle cx="4.5" cy="${y}" r="1.7" fill="#2A1A0E"/>`).join('') +
      line('M4.5,90 Q-6,99 -16,95', '#D4A62A', 1.5, 'stroke-dasharray="1.4 .8"') + `<circle cx="-17" cy="95" r="2.3" fill="#E5BE4A" stroke="#7E5D12" stroke-width=".8"/>` +
      line('M-21,98 L-10,98 M9,64 L19,64', '#2E1B0C', 1.1) + `<rect x="12.5" y="54" width="3.2" height="9.5" rx="1" fill="#F2C230" stroke="${INK}" stroke-width=".6"/>` +
      `<rect x="8" y="100" width="9" height="9" rx="1" fill="${mix(vb, '#000000', .05)}"/>` + line('M9.2,101.2 L15.8,101.2 L15.8,107.8 L9.2,107.8Z', '#EBD6AE', .8, 'stroke-dasharray="1.4 1"');
    return torso(B, o.shirt || ['#F6EEDC', '#D8CBB0'], det) + S('M-9,37 L-3,47 L0,40 L3,47 L9,37 Q0,42 -9,37Z', '#FFFFFF', 1) +
      (o.bowtie ? S('M0,44 L-9,39.5 L-9,49 Z', o.bowtie, 1) + S('M0,44 L9,39.5 L9,49 Z', o.bowtie, 1) + `<circle cx="0" cy="44" r="2.4" fill="${mix(o.bowtie, '#000000', .25)}" stroke="${INK}" stroke-width=".8"/>` : '');
  },
  guard(c, B){
    const o = c.outfit, pk = 'M-24,57 L-9,57 L-9,75 Q-16.5,77 -24,75Z', flap = 'M-25,55 L-8,55 L-9,61 L-16.5,63.5 L-24,61Z', [a, b] = o.shirt || ['#A6CBEC', '#6A98C8'];
    const pocket = `<path d="${pk}" fill="${a}"/>` + line(pk, '#3F6A97', 1) + S(flap, mix(b, '#ffffff', .2), 1, '#2C527D') + `<circle cx="-16.5" cy="60.5" r="1.3" fill="#EEF3F8"/>`;
    const ep = S('M-26,41 L-12,39 L-12,45.5 L-27,48.5Z', o.dark || '#1A2A50', 1) + `<circle cx="-14.5" cy="42.5" r="1.3" fill="#E2BC4E"/>`;
    const det = `<rect x="-40" y="${B.bottom - 7}" width="80" height="20" fill="${lg(o.dark || '#22335C', '#14203F')}"/><rect x="-40" y="${B.bottom - 15}" width="80" height="8" fill="#1A1A1E"/>` +
      `<rect x="-5" y="${B.bottom - 15.5}" width="10" height="9" rx="1.2" fill="none" stroke="#C9CCD2" stroke-width="1.8"/>` +
      line(`M0,40 L0,${B.bottom - 15}`, '#4F7DAD', 1.1) + [52, 64, 76, 88].map(y => `<circle cx="0" cy="${y}" r="1.6" fill="#EEF3F8" stroke="#4F7DAD" stroke-width=".7"/>`).join('') +
      pocket + mirror(pocket) + `<rect x="9" y="66" width="13" height="4.4" rx=".8" fill="#F4F1E8" stroke="#3F6A97" stroke-width=".6"/>`;
    return torso(B, [a, b], det) + S('M-12,37 L-6,48 L0,40 L6,48 L12,37 Q0,42 -12,37Z', mix(a, '#ffffff', .25), 1, '#2C527D') + ep + mirror(ep) +
      `<path d="M-19.5,45.5 L-12.5,45.5 L-12.5,49 Q-16,53.5 -16,53.5 Q-19.5,51 -19.5,49Z" fill="${lg('#F1D06A', '#B8901F')}" stroke="#6E5210" stroke-width=".8"/>`;
  },
  pioneer(c, B){
    const o = c.outfit;
    const strap = `<path d="M-18,38 L-11,38 L-13,80 L-20,80Z" fill="${lg(...(o.strap || ['#4A8BE0', '#2C64B8']))}"/>` + `<rect x="-19.5" y="62" width="7" height="5" rx="1" fill="none" stroke="#C9CCD2" stroke-width="1.4"/>`;
    const det = `<path d="M-40,78 L40,78 L40,130 L-40,130Z" fill="${lg(...(o.skirt || ['#33467A', '#1F2C52']))}"/>` +
      strands(['M-14,80 L-18,112', 'M-5,80 L-6,112', 'M5,80 L6,112', 'M14,80 L18,112'], '#16213F', 1.2) + line('M-30,78.5 L30,78.5', '#16213F', 1.6) + strap + mirror(strap) +
      [56, 66].map(y => `<circle cx="0" cy="${y}" r="1.5" fill="#F4F2EE" stroke="#A39C92" stroke-width=".7"/>`).join('');
    const sc = o.scarf || '#E0453A', dk = mix(sc, '#000000', .25);
    return torso(B, o.shirt || ['#FFFFFF', '#DAD5CC'], det) + S('M-12,38 L-5,48 L0,42 L5,48 L12,38 Q0,44 -12,38Z', '#fff', 1.2) +
      S('M-19,37 Q0,49 19,37 L17,33 Q0,44 -17,33Z', lg(sc, dk), 1.4) + S('M-1,48 L-9,68 L-3,70 L1,50Z', lg(sc, dk), 1.3) + S('M1,48 L8,66 L13,63 L3,47Z', lg(sc, dk), 1.3) + S('M0,42 L-4.5,46 L0,50.5 L4.5,46Z', dk, 1.3);
  },
  polo(c, B){
    const o = c.outfit, [a, b] = o.shirt || ['#3E6FE0', '#2449B0'], fold = o.fold || mix(b, '#000000', .25);
    const cord = (dd, cols) => line(dd, '#2A2A2A', 3.6) + line(dd, cols[0], 2.4) + line(dd, cols[1], 2.4, 'stroke-dasharray="3 3"') + line(dd, cols[2], 2.4, 'stroke-dasharray="1.5 4.5" stroke-dashoffset="1"');
    const det = strands(['M-18,60 Q-13,64 -15,72', 'M18,92 Q13,96 15,104'], fold) + line('M-3,42 L-3,62 L3,62 L3,42', fold, 1) +
      [48, 56].map(y => `<circle cx="0" cy="${y}" r="1.4" fill="#F4F4F4" stroke="${fold}" stroke-width=".6"/>`).join('') +
      (o.badge !== false ? `<rect x="7" y="62" width="13" height="9" rx="1" fill="#FBFBF8" stroke="#9AA3AE" stroke-width=".7"/><circle cx="13.5" cy="55" r="6" fill="#fff" stroke="${INK}" stroke-width="1"/><circle cx="13.5" cy="55" r="4" fill="none" stroke="${b}" stroke-width="1.2"/>` : '');
    const sv = 'M-21,41 C-31,42 -38,50 -38,62 L-27,64 C-27,56 -26,49 -22,46Z';
    const sleeve = `<path d="${sv}" fill="${lg(a, b)}"/>` + line('M-38,59 L-27,61.5', fold, 1.1) + inkC(sv, 1.8);
    let s = torso(B, [a, b], det) + sleeve + mirror(sleeve) + mirror(shape('M-14,37 L-2,41 L-6,52Z', lg(a, b), 1.3)) + shape('M-14,37 L-2,41 L-6,52Z', lg(a, b), 1.3);
    if (o.cords) s += cord('M-10,38 C-12,60 -9,82 -3,98', o.cords[0]) + cord('M10,38 C12,60 9,82 3,98', o.cords[1]) + shape('M-4,98 L4,98 L5,106 Q0,109 -5,106Z', '#C9CCD2', 1.1);
    if (o.plaid){
      const band = 'M-31,97 Q0,103 31,97 L30,112 Q0,118 -30,112Z', flap = 'M-24,108 C-31,116 -33,126 -29,135 L-20,133 C-22,125 -20,117 -16,111Z';
      const pl = p => `<path d="${p}" fill="${o.plaid[0]}"/><g clip-path="${clip(p)}">` + line(Array.from({length: 16}, (_, i) => `M${-40 + i * 5},90 L${-40 + i * 5},140`).join(' '), o.plaid[1], 1.6, 'opacity=".8"') +
        line(Array.from({length: 11}, (_, i) => `M-45,${92 + i * 5} L45,${92 + i * 5}`).join(' '), o.plaid[2], 1.4, 'opacity=".55"') + `</g>` + inkC(p, 1.6);
      s += pl(band) + pl(flap) + shape(ell(-20, 104, 5, 4), o.plaid[0], 1.4);
    }
    return s;
  }
};
OUTFIT.hoodie.body = {top: 38, bottom: 116, ht: 22, hm: 30, hb: 26};
OUTFIT.suit.body = {top: 38, bottom: 118, ht: 24, hm: 32, hb: 30};
OUTFIT.labcoat.body = {top: 38, bottom: 114, ht: 20, hm: 27, hb: 25};
OUTFIT.vest.body = {top: 37, bottom: 116, ht: 20, hm: 26, hb: 23};
OUTFIT.guard.body = {top: 38, bottom: 116, ht: 23, hm: 30, hb: 28};
OUTFIT.pioneer.body = {top: 40, bottom: 104, ht: 20, hm: 26, hb: 24};
OUTFIT.polo.body = {top: 40, bottom: 112, ht: 22, hm: 29, hb: 27};

/* ================= poses (arms) ================= */
export const POSE = {
  down(c, B){ const x = B.ht + 5, y = B.top + 17;
    return arm(c, `M${-x},${y} C${-x - 9},${y + 18} ${-x - 13},${y + 34} ${-x - 15},${y + 50}`, -x - 15, y + 50, -2, 16, 1) +
      arm(c, `M${x},${y} C${x + 9},${y + 18} ${x + 13},${y + 34} ${x + 15},${y + 50}`, x + 15, y + 50, 2, 16, -1); },
  wave(c, B){ const x = B.ht + 5, y = B.top + 16;
    return arm(c, `M${-x},${y} C${-x - 9},${y + 18} ${-x - 15},${y + 34} ${-x - 19},${y + 50}`, -x - 19, y + 50, -4, 16, 1) +
      arm(c, `M${x},${y} C${x + 15},${y - 8} ${x + 27},${y - 26} ${x + 33},${y - 48}`, x + 33, y - 48, 4, -20, -1) + line(`M${x + 43},${y - 56} Q${x + 47},${y - 48} ${x + 43},${y - 40} M${x + 49},${y - 60} Q${x + 54},${y - 48} ${x + 49},${y - 36}`, '#8A8076', 1.4); },
  point_up(c, B){ const x = B.ht + 4, y = B.top + 17;
    return arm(c, `M${-x},${y} C${-x - 8},${y + 18} ${-x - 12},${y + 34} ${-x - 14},${y + 50}`, -x - 14, y + 50, -2, 16, 1) +
      arm(c, `M${x},${y} C${x + 16},${y - 8} ${x + 30},${y - 24} ${x + 36},${y - 46}`, x + 36, y - 46, 3, -20, -1); },
  hip(c, B){ const x = B.ht + 4, y = B.top + 16;
    return arm(c, `M${-x},${y} C${-x - 18},${y + 12} ${-x - 18},${y + 28} ${-x - 1},${y + 36}`, -x - 1, y + 36, 14, 6, 1) +
      arm(c, `M${x},${y} C${x + 8},${y + 18} ${x + 12},${y + 34} ${x + 14},${y + 50}`, x + 14, y + 50, 2, 16, -1); },
  hold_straps(c, B){ const x = B.ht + 1, y = B.top + 10;
    return arm(c, `M${-x},${y} C${-x - 11},${y + 12} ${-x - 8},${y + 24} ${-x + 5},${y + 21}`, -x + 5, y + 21, 12, -1, 1) +
      arm(c, `M${x},${y} C${x + 11},${y + 12} ${x + 8},${y + 24} ${x - 5},${y + 21}`, x - 5, y + 21, -12, -1, -1); },
  cross(c, B){ const s = B.hm + 3, y = B.top + 22;
    const back = `M${-s},${y} C${-s - 4},${y + 14} ${-s + 4},${y + 22} -14,${y + 20} C0,${y + 18} 18,${y + 14} ${s + 1},${y + 9}`;
    const front = `M${s},${y} C${s + 5},${y + 12} ${s},${y + 20} 18,${y + 22} C6,${y + 24} -8,${y + 22} -20,${y + 16}`;
    const lim = d => c.arms?.sleeve ? line(d, '#0B0B0D', 10) + line(d, c.arms.sleeve, 7.6) + line(d, '#ffffff', 1.4, 'opacity=".25" transform="translate(0,-2.4)"') : ink(d, 3, {prof: 'belly'});
    return lim(back) + lim(front) + hand(-20, y + 16, -12, -6, 1, skin(c)) +
      (c.arms?.watch ? `<circle cx="2" cy="${y + 23}" r="4.4" fill="#3A3D44" stroke="#0E0E10" stroke-width="1.2"/><circle cx="2" cy="${y + 23}" r="2.6" fill="#6B7078"/>` : ''); }
};

/* ================= assembly ================= */
const FACE_DEFAULT = {ex: 14, ey: 8, erx: 3.4, ery: 5.2, my: 24, by: -5, bl: 9, bw: 1.6, blush: .8};
export function head(c, e = 'binh_thuong'){
  const E = EMOTIONS[e] || EMOTIONS.binh_thuong, F = {...FACE_DEFAULT, ...c.face}, {rx, ry, jaw = 1} = c.head;
  const hd = headD(rx, ry, jaw), cl = clip(hd), H = (HAIR[c.hair?.preset || 'none'])(c.hair || {}, cl, c);
  const A = c.animal, AE = A ? ANIMAL_EAR[A.ears || 'none'](c, A) : null;
  let s = (c.aura && c.aura.head !== false ? auraHead(c) : '') + (AE ? AE.back : '') + (c.ears ? ears(c) : '') + H.back + `<path d="${hd}" fill="${skin(c)}"/><g clip-path="${cl}">${A ? animalMarks(c, A, F) : ''}<ellipse cx="${rx * .3}" cy="${ry * .62}" rx="${rx * .95}" ry="${ry * .55}" fill="#8C8174" opacity=".12"/></g>` + inkC(hd, 2.4);
  const bop = BLUSH[e] ?? .55;
  if (F.blush) s += [-1, 1].map(g => `<ellipse cx="${g * (F.ex + 8)}" cy="${F.ey + F.ery + 5}" rx="${e === 'nguong' ? 9 : 6.5}" ry="${e === 'nguong' ? 4.2 : 3.3}" fill="#F09C98" opacity="${bop * F.blush}"/>`).join('');
  [-1, 1].forEach((g, k) => {
    const [di, dO] = E.brow[k];
    const d = `M${g * (F.ex - F.bl / 2)},${F.by + di} Q${g * F.ex},${F.by + Math.min(di, dO) - 2.5} ${g * (F.ex + F.bl / 2)},${F.by + dO}`;
    s += F.bfill ? ink(d, F.bw + 1.8) + ink(d, F.bw, {color: F.bfill}) : ink(d, F.bw, {color: F.bc || INK});
    s += EYE[E.eye[k]](g * F.ex, g, F, c);
    if (F.lash && ['dot', 'sad', 'side', 'big', 'small'].includes(E.eye[k])) s += ink(`M${g * F.ex + g * F.erx * .4},${F.ey - F.ery * .85} Q${g * (F.ex + F.erx + 1.5)},${F.ey - F.ery - .5} ${g * (F.ex + F.erx + 3.2)},${F.ey - F.ery - 2}`, 1.1, {prof: 'taper'});
  });
  if (A) s += muzzle(c, A, F);
  const mk = A && A.mouth !== 'human' && ANIMAL_MOUTH[E.mouth] || E.mouth;
  s += MOUTH[mk](F.my) + (A && A.whiskers ? whiskers(F) : '') + H.front + (AE ? AE.front : '');
  s += (c.accessories || []).map(a => ACCESSORY[a.kind](c, F, a)).join('');
  s += c.extras?.head ? c.extras.head(c, F, e, cl) : '';
  return s + E.fx.map(k => FX[k](c, F, cl)).join('');
}
function ears(c){
  const {rx} = c.head, y = c.ears.y ?? 12;
  const ear = shape(ell(-rx - 2, y, c.ears.rx ?? 7, c.ears.ry ?? 10), skin(c), 1.6) + ink(`M${-rx - 4},${y - 6} Q${-rx - 8},${y} ${-rx - 3},${y + 6}`, 1.1, {color: '#A99F94'});
  return ear + mirror(ear);
}
export function bodyOf(c){ if (c.animal) return {...ANIMAL_BODY, ...(c.body || {})}; return {...(OUTFIT[c.outfit.preset].body || OUTFIT.pioneer.body), ...(c.body || {})}; }
export function groundY(c){ return c.animal ? 127 : (c.legs?.bottom ?? bodyOf(c).bottom + 62) + 13; }
export function figure(c){
  if (c.animal) return (c.aura ? aura(c) : '') + animalFigure(c);
  const B = bodyOf(c), lt = c.legs?.top ?? B.bottom - 6, lb = c.legs?.bottom ?? B.bottom + 62;
  const legD = g => `M${g * 9},${lt} C${g * 10},${lt + 27} ${g * 10},${lb - 16} ${g * 10 + (g > 0 ? 1 : 0)},${lb}`;
  const legs = c.legs?.baggy ? baggyLegs(c, lt, lb) : c.legs?.pants
    ? [-1, 1].map(g => line(legD(g), '#0B0B0D', 10.5) + line(legD(g), c.legs.pants, 8)).join('')
    : ink(legD(-1), 2.6, {prof: 'taper'}) + ink(legD(1), 2.6, {prof: 'taper'});
  const sock = x => shape(`M${x - 3.6},${lb - 15} L${x + 3.6},${lb - 15} L${x + 3.9},${lb - 1} L${x - 3.9},${lb - 1}Z`, c.socks, 1);
  const sh = c.shoes || {c: ['#3A3A3A', '#111111'], sole: '#0B0B0B'};
  return (c.aura ? aura(c) : '') + (c.extras?.behind ? c.extras.behind(c, B) : '') + legs + (c.socks ? sock(-10) + sock(10.5) : '') +
    shoe(-11, lb + 3, -1, sh) + shoe(11, lb + 3, 1, sh) +
    OUTFIT[c.outfit.preset](c, B) + (c.extras?.torso ? c.extras.torso(c, B) : '') + (POSE[c.pose || 'down'])(c, B) + (OUTFIT[c.outfit.preset].over ? OUTFIT[c.outfit.preset].over(c, B) : '') +
    head(c, c.mood || 'binh_thuong') + (c.extras?.front ? c.extras.front(c, B) : '');
}

/* ================= anime eyes (face.iris = colour) ================= */
function animeEye(x, y, rx, ry, F){
  const w = rx * 1.75, h = ry * 1.12, ir = Math.min(rx * 1.22, h * .95), iy = y + h * .08, col = F.iris;
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w)}" ry="${f(h)}" fill="#fff"/>` +
    `<circle cx="${f(x)}" cy="${f(iy)}" r="${f(ir)}" fill="${lg(mix(col, '#000000', .45), mix(col, '#FFFFFF', .3))}"/>` +
    `<circle cx="${f(x)}" cy="${f(iy)}" r="${f(ir * .48)}" fill="${INK}"/>` +
    `<circle cx="${f(x - ir * .38)}" cy="${f(iy - ir * .42)}" r="${f(ir * .32)}" fill="#fff"/><circle cx="${f(x + ir * .4)}" cy="${f(iy + ir * .38)}" r="${f(ir * .14)}" fill="#fff"/>` +
    inkC(ell(x, y, w, h), .9) + ink(`M${f(x - w * 1.12)},${f(y - h * .1)} Q${f(x)},${f(y - h * 1.55)} ${f(x + w * 1.12)},${f(y - h * .1)}`, 2.6);
}

/* ================= aura (c.aura = {c1, c2, head}) ================= */
function rg(a, b, o1 = 1, o2 = 0){ const i = 'r' + (++uid); DEFS += `<radialGradient id="${i}" cx=".5" cy=".55" r=".55"><stop offset=".35" stop-color="${a}" stop-opacity="${o1}"/><stop offset="1" stop-color="${b}" stop-opacity="${o2}"/></radialGradient>`; return `url(#${i})`; }
function flame(cx, cy, rx, ry, n, amp, top){
  let d = '';
  for (let i = 0; i <= n * 2; i++){
    const t = Math.PI / 2 + (i / (n * 2)) * Math.PI * 2, out = i % 2 ? 1 : 1 + amp;
    const up = Math.max(0, -Math.sin(t)) * top * (i % 2 ? 0 : 1);
    const x = cx + Math.cos(t) * rx * out, y = cy + Math.sin(t) * ry * out - up;
    d += (i ? `Q${f(cx + Math.cos(t - Math.PI / n / 2) * rx * 1.02)},${f(cy + Math.sin(t - Math.PI / n / 2) * ry * 1.02)} ` : 'M') + `${f(x)},${f(y)} `;
  }
  return d + 'Z';
}
export function aura(c){
  const a = c.aura, g = groundY(c), top = -128, cy = (g + top) / 2 + 10, ry = (g - top) / 2, k = a.size || 1;
  const outer = flame(0, cy, 84 * k, ry * k, 13, .11, 12), inner = flame(0, cy + 8, 64 * k, ry * .9 * k, 11, .1, 9);
  const streaks = [-70, -48, 52, 74, -30, 34].map((x, i) => line(`M${x},${g - 20 - i * 9} L${x + (x > 0 ? 3 : -3)},${g - 70 - i * 12}`, '#fff', 1.6, 'opacity=".55"')).join('');
  return `<path d="${outer}" fill="${rg(a.c2, a.c2, .55, .15)}"/>` + inkC(outer, 1.4, a.c2) +
    `<path d="${inner}" fill="${rg('#FFFFFF', a.c1, .9, .35)}"/>` + streaks +
    [[-84, cy - 40], [80, cy - 70], [-60, top + 30], [66, top + 20]].map(([x, y]) => shape(starD(x, y, 5, 1.6, 4), '#fff', .6, a.c2)).join('');
}
function auraHead(c){
  const {rx, ry} = c.head, d = flame(0, -14, rx + 14, ry + 16, 10, .12, 8), a = c.aura;
  return `<path d="${d}" fill="${rg(a.c1, a.c2, .6, .08)}"/>` + inkC(d, .8, a.c2);
}

/* ================= animals (c.animal) =================
 c.animal = {ears: 'cat'|'dog'|'bear'|'rabbit'|'fox'|'none', tail: 'cat'|'dog'|'bushy'|'stub'|'none',
   fur: [light, dark], belly, ear (inner/floppy colour), nose, muzzle, marks: 'tabby'|'patch'|null, stripe, patch,
   whiskers: true, collar: colour, tag: colour, mouth: 'animal'|'human'}
 Animals sit on four legs, no clothes, paws instead of hands. Add clothing only if the brief asks (collar, bow…). */
export const ANIMAL_BODY = {top: 30, bottom: 118, ht: 19, hm: 31, hb: 34};
const furOf = (c, A) => A.fur || [c.head.fill || '#F2A65A', mix(c.head.fill || '#F2A65A', '#3A2A1E', .3)];
export const ANIMAL_EAR = {
  none: () => ({back: '', front: ''}),
  cat(c, A){ const [a, b] = furOf(c, A), e = shape('M-36,-26 L-42,-66 L-12,-42Z', lg(a, b), 2) + shape('M-33,-33 L-37,-57 L-19,-42Z', A.ear || '#F4B7B0', .9) + ink('M-31,-40 L-27,-46 M-29,-36 L-24,-41', .8, {color: '#fff'}); return {back: e + mirror(e), front: ''}; },
  fox(c, A){ const [a, b] = furOf(c, A), e = shape('M-38,-22 L-50,-76 L-10,-44Z', lg(a, b), 2) + shape('M-36,-30 L-44,-64 L-18,-44Z', A.ear || '#3A2A22', .9); return {back: e + mirror(e), front: ''}; },
  bear(c, A){ const [a, b] = furOf(c, A), e = shape(ell(-31, -34, 13, 12), lg(a, b), 2) + shape(ell(-31, -33, 6.5, 6), A.ear || '#E9B9A0', .8); return {back: e + mirror(e), front: ''}; },
  rabbit(c, A){ const [a, b] = furOf(c, A), e = `<g transform="rotate(-12 -16 -40)">${shape(ell(-16, -66, 10, 25), lg(a, b), 2)}${shape(ell(-16, -64, 4.5, 17), A.ear || '#F4B7B0', .8)}</g>`; return {back: e + mirror(e), front: ''}; },
  dog(c, A){ const col = A.ear || furOf(c, A)[1], d = 'M-28,-36 C-48,-40 -60,-14 -55,12 C-53,22 -43,23 -40,13 C-37,0 -33,-14 -22,-30Z';
    const e = `<path d="${d}" fill="${lg(mix(col, '#FFFFFF', .15), mix(col, '#000000', .15))}"/>` + ink('M-44,-24 Q-50,-6 -47,10', 1, {color: mix(col, '#000000', .35)}) + inkC(d, 2); return {back: '', front: e + mirror(e)}; }
};
function animalMarks(c, A, F){
  const st = A.stripe || mix(furOf(c, A)[1], '#000000', .2);
  if (A.marks === 'tabby') return ['M-10,-42 L-7,-27', 'M0,-44 L0,-29', 'M10,-42 L7,-27', 'M-40,-4 L-30,-2', 'M-41,6 L-31,6', 'M40,-4 L30,-2', 'M41,6 L31,6'].map(d => ink(d, 2.4, {color: st})).join('');
  if (A.marks === 'patch') return `<ellipse cx="${F.ex + 1}" cy="${F.ey - 1}" rx="13" ry="12" fill="${A.patch || st}"/>`;
  return '';
}
function muzzle(c, A, F){
  const m = F.my, mc = A.muzzle || '#FFF7EE', n = A.nose || '#E77F86';
  const mz = [-1, 1].map(g => `<ellipse cx="${g * 7.5}" cy="${m - 5}" rx="10" ry="7.5" fill="${mc}"/>`).join('') + ink(`M-16,${m - 2} Q-10,${m + 5} -1,${m + 1} M16,${m - 2} Q10,${m + 5} 1,${m + 1}`, .9, {color: '#B8A89A', op: .7});
  const nd = `M-4.5,${m - 11} Q0,${m - 12.5} 4.5,${m - 11} Q3,${m - 7} 0,${m - 6} Q-3,${m - 7} -4.5,${m - 11}Z`;
  return mz + shape(nd, n, 1.2) + `<ellipse cx="-1.2" cy="${m - 10.4}" rx="1.4" ry=".8" fill="#fff" opacity=".8"/>` + ink(`M0,${m - 6} L0,${m - 1}`, 1.1);
}
const whiskers = F => ['M-17,X L-38,Y', 'M-17,Z L-39,W', 'M17,X L38,Y', 'M17,Z L39,W'].map(d => ink(d.replace('X', F.my - 7).replace('Y', F.my - 11).replace('Z', F.my - 3).replace('W', F.my - 1), .9, {prof: 'taper'})).join('');
export const ANIMAL_MOUTH = {smile: 'cat_w', flat: 'cat_flat', smirk: 'cat_w', wobble: 'cat_w'};
MOUTH.cat_w = m => ink(`M-8,${m - 1} Q-4,${m + 4} 0,${m - 1} Q4,${m + 4} 8,${m - 1}`, 1.5);
MOUTH.cat_flat = m => ink(`M-6,${m} Q0,${m + 1.5} 6,${m}`, 1.4);
export const TAIL = {
  none: () => '',
  cat: (c, A, [a, b]) => { const d = 'M22,112 C52,122 74,98 62,68 C57,55 64,42 74,46'; return line(d, '#0B0B0D', 12) + line(d, b, 9.4) + line(d, a, 5, 'opacity=".6" transform="translate(-1,-1.5)"') + line('M66,56 C62,48 68,42 74,46', A.tip || b, 9.4); },
  dog: (c, A, [a, b]) => { const d = 'M24,104 C44,100 54,84 50,62'; return line(d, '#0B0B0D', 11) + line(d, b, 8.4) + line('M58,58 Q62,66 60,74 M64,52 Q70,64 67,76', '#8A8076', 1.3); },
  bushy: (c, A, [a, b]) => { const d = 'M20,110 C44,124 78,108 76,76 C74,54 58,44 50,52 C62,62 60,84 42,94 C34,99 26,100 20,104Z'; return shape(d, lg(a, b), 2) + shape('M50,52 C58,44 74,54 76,72 C68,66 60,60 54,58Z', A.tip || '#FFFFFF', 1.4); },
  stub: (c, A, [a, b]) => shape(ell(30, 108, 9, 8), lg(a, b), 1.8)
};
function animalFigure(c){
  const A = c.animal, [a, b] = furOf(c, A), B = bodyOf(c), fill = lg(a, b), bel = A.belly || '#FFF7EE', d = bean(B);
  const toes = (x, y) => line(`M${x - 3},${y - 2} L${x - 3},${y + 2.6} M${x + 1.5},${y - 2.4} L${x + 1.5},${y + 2.6}`, '#7A6A5C', 1);
  const stripes = A.marks === 'tabby' ? ['M-34,60 Q-24,64 -20,72', 'M-36,76 Q-26,80 -22,88', 'M34,60 Q24,64 20,72', 'M36,76 Q26,80 22,88'].map(p => ink(p, 2.4, {color: A.stripe || mix(b, '#000000', .2)})).join('') : '';
  const haunch = shape(ell(-27, 102, 17, 18), fill, 2) + ink('M-38,94 Q-34,86 -26,85', 1.2, {color: '#fff', op: .5}) + shape(ell(-38, 120, 11, 6.5), fill, 1.6) + toes(-38, 121);
  const leg = g => { const p = `M${g * 1.5},56 C${g * 1},80 ${g * 2},104 ${g * 3},116 L${g * 15},116 C${g * 16},100 ${g * 17},78 ${g * 16},56Z`;
    return shape(p, fill, 1.8) + ink(`M${g * 4.5},66 C${g * 4},84 ${g * 5},100 ${g * 6},110`, 1.2, {color: '#fff', op: .35}) + shape(ell(g * 9.5, 120.5, 9.5, 6.5), fill, 1.7) + toes(g * 9.5, 122); };
  const fluff = shape('M-19,30 Q-15,46 -9,41 Q-5,52 0,45 Q5,52 9,41 Q15,46 19,30Z', bel, 1.2);
  const collar = A.collar ? shape('M-21,33 Q0,42 21,33 L21,39 Q0,48 -21,39Z', A.collar, 1.4) + shape(ell(0, 48, 4.6, 4.6), A.tag || '#F2C230', 1.2) + line('M-2,48 L2,48', '#7E5D12', 1) : '';
  return (c.extras?.behind ? c.extras.behind(c, B) : '') + (TAIL[A.tail || 'none'])(c, A, [a, b]) +
    `<path d="${d}" fill="${fill}"/><g clip-path="${clip(d)}"><ellipse cx="0" cy="${B.bottom - 30}" rx="17" ry="36" fill="${bel}"/>${stripes}<ellipse cx="${B.hm * .8}" cy="${B.bottom - 30}" rx="14" ry="44" fill="#000" opacity=".08"/></g>` + inkC(d, 2.3) +
    haunch + mirror(haunch) + leg(-1) + leg(1) + fluff + collar + (c.extras?.torso ? c.extras.torso(c, B) : '') +
    head(c, c.mood || 'binh_thuong') + (c.extras?.front ? c.extras.front(c, B) : '');
}

/* ================= anime / action parts ================= */
HAIR.spiky = (h, cl) => {
  const d = 'M-45,6 L-56,-14 L-48,-23 L-64,-42 L-46,-49 L-55,-78 L-31,-65 L-26,-101 L-9,-71 L5,-108 L14,-71 L37,-98 L33,-63 L57,-72 L47,-45 L64,-36 L49,-22 L56,-5 L45,4 L40,-12 L31,-3 L27,-19 L16,-6 L10,-23 L1,-7 L-6,-25 L-15,-8 L-20,-24 L-31,-5 L-35,-18 L-41,-4Z';
  return {back: '', front: hairFront(d, h, cl, strands(['M-50,-30 L-38,-34', 'M-44,-62 L-30,-52', 'M-22,-86 L-14,-62', 'M4,-92 L6,-64', 'M30,-84 L22,-58', 'M48,-60 L36,-46', 'M54,-32 L42,-28', 'M-34,-40 L-12,-30', 'M30,-40 L12,-30'], h.c3, 1.3) +
    ink('M-36,-56 L-22,-78', 3, {color: h.hl, op: .75}) + ink('M-2,-60 L4,-90', 3, {color: h.hl, op: .75}) + ink('M24,-58 L32,-82', 2.6, {color: h.hl, op: .6}) + ink('M-30,-30 Q0,-42 30,-30', 3.4, {color: h.hl, op: .45}), 2.4)};
};
ACCESSORY.nose = (c, F) => ink(`M1.5,${F.my - 11} L-1.5,${F.my - 6} L1.8,${F.my - 5.2}`, 1.1);
ACCESSORY.scar = (c, F, o) => line(`M${o.x ?? 20},${o.y ?? 16} l6,-9`, '#B5655A', 1.3) + line(`M${(o.x ?? 20) + 1},${(o.y ?? 16) - 7} l4,2`, '#B5655A', 1);
OUTFIT.gi = (c, B) => {
  const o = c.outfit, [a, b] = o.shirt || ['#F07A2A', '#C2541A'], un = o.under || '#2B3A7A', dk = mix(b, '#000000', .2);
  const lap = 'M-15,35 L-23,40 L-4,86 L0,74Z';
  const det = S('M-15,35 L0,74 L15,35Z', lg(mix(un, '#FFFFFF', .12), un), .9) + `<path d="${lap}" fill="${lg(mix(a, '#FFFFFF', .1), dk)}"/>` + inkC(lap, 1, dk) + mirror(`<path d="${lap}" fill="${lg(mix(a, '#FFFFFF', .1), dk)}"/>` + inkC(lap, 1, dk)) +
    line('M-20,43 L-6,80 M20,43 L6,80', '#fff', .8, 'opacity=".35" stroke-dasharray="2 1.5"') +
    (o.emblem !== false ? shape(ell(-17, 58, 6.8, 6.8), '#FBF6EC', 1) + `<path d="${starD(-17, 58, 4.6, 1.9)}" fill="${o.emblem || dk}"/>` : '') +
    strands(['M-26,62 Q-20,66 -22,76', 'M26,62 Q20,66 22,76', 'M-12,104 Q-14,110 -12,116', 'M12,104 Q14,110 12,116', 'M-2,104 L-1,116'], dk, 1.1);
  return torso(B, [a, b], det);
};
OUTFIT.gi.body = {top: 38, bottom: 112, ht: 25, hm: 32, hb: 30};
OUTFIT.gi.over = (c, B) => {
  const o = c.outfit, bc = o.belt || '#2B3A7A', un = o.under || '#2B3A7A', belt = `M${-B.hm - 1},88 Q0,95 ${B.hm + 1},88 L${B.hm},99 Q0,106 ${-B.hm},99Z`;
  const cap = shape(ell(-(B.ht + 3), B.top + 16, 7, 6.5), lg(mix(un, '#FFFFFF', .15), un), 1.6);
  return cap + mirror(cap) + `<path d="${belt}" fill="${lg(mix(bc, '#FFFFFF', .15), bc)}"/>` + line(`M${-B.hm + 2},93 Q0,99.5 ${B.hm - 2},93`, '#fff', .8, 'opacity=".35"') + inkC(belt, 1.7) +
    shape('M-12,97 L-17,121 L-10,122 L-7,99Z', lg(bc, mix(bc, '#000000', .2)), 1.3) + shape('M-6,98 L-4,119 L2,118 L-1,98Z', lg(bc, mix(bc, '#000000', .2)), 1.3) + shape('M-13,91 L-3,91 L-2,101 L-12,101Z', mix(bc, '#000000', .1), 1.4);
};
function baggyLegs(c, lt, lb){
  const col = c.legs.pants, dk = mix(col, '#000000', .22);
  const leg = `M-3,${lt - 2} L-27,${lt - 2} C-34,${lt + 22} -30,${lb - 26} -17,${lb - 14} L-6,${lb - 14} C-2,${lb - 30} -1,${lt + 20} -3,${lt - 2}Z`;
  const L = `<path d="${leg}" fill="${lg(mix(col, '#FFFFFF', .1), dk)}"/>` + strands([`M-24,${lt + 10} Q-20,${lt + 22} -24,${lt + 34}`, `M-12,${lt + 6} Q-8,${lt + 20} -12,${lt + 40}`, `M-22,${lb - 26} Q-16,${lb - 22} -10,${lb - 24}`], dk, 1.1) + inkC(leg, 2);
  return L + mirror(L);
}
POSE.fight = (c, B) => { const x = B.ht + 5, y = B.top + 17;
  return arm(c, `M${-x},${y} C${-x - 16},${y + 8} ${-x - 16},${y + 26} ${-x + 8},${y + 26}`, -x + 9, y + 25, 14, -3, 1) +
    arm(c, `M${x},${y} C${x + 20},${y - 2} ${x + 30},${y - 20} ${x + 28},${y - 40}`, x + 28, y - 42, 0, -14, -1); };
POSE.power = (c, B) => { const x = B.ht + 5, y = B.top + 17;
  const one = g => arm(c, `M${g * x},${y} C${g * (x + 20)},${y + 8} ${g * (x + 24)},${y + 26} ${g * (x + 15)},${y + 42}`, g * (x + 14), y + 43, -g * 3, 14, -g);
  return one(-1) + one(1) + line(`M${-x - 34},${y + 30} l-8,-4 M${-x - 34},${y + 42} l-9,0 M${x + 34},${y + 30} l8,-4 M${x + 34},${y + 42} l9,0`, '#fff', 1.6, 'opacity=".8"'); };
MOUTH.roar = m => { const d = `M-12,${m - 5} Q0,${m - 8} 12,${m - 5} L8,${m + 11} Q0,${m + 14} -8,${m + 11}Z`;
  return `<path d="${d}" fill="#6B2626"/><g clip-path="${clip(d)}"><path d="M-12,${m - 8} L12,${m - 8} L12,${m - 1.5} Q0,${m - 4} -12,${m - 1.5}Z" fill="#fff"/><ellipse cx="0" cy="${m + 11}" rx="6" ry="3.6" fill="#E07A78"/></g>` + inkC(d, 1.6); };
MOUTH.grit = m => { const d = `M-8,${m - 1} L8,${m - 1} L7,${m + 4} L-7,${m + 4}Z`;
  return `<path d="${d}" fill="#fff"/>` + line(`M-8,${m + 1.5} L8,${m + 1.5} M-3,${m - 1} L-3,${m + 4} M2.5,${m - 1} L2.5,${m + 4}`, '#8A8076', .8) + inkC(d, 1.4) + ink(`M-8,${m - 1} L-10,${m + 2} M8,${m - 1} L10,${m + 2}`, 1.2); };
Object.assign(EMOTIONS, {
  tu_tin:    {label: 'Tự tin',     brow: [[2, 0], [-3, -4]], eye: ['half', 'dot'], mouth: 'smirk', fx: []},
  quyet_tam: {label: 'Quyết tâm',  brow: [[6, -2], [6, -2]], eye: ['angry', 'angry'], mouth: 'grit', fx: []},
  het_lon:   {label: 'Hét lớn',    brow: [[8, -3], [8, -3]], eye: ['angry', 'angry'], mouth: 'roar', fx: ['vein']},
  kiet_suc:  {label: 'Kiệt sức',   brow: [[-3, 2], [-3, 2]], eye: ['half', 'half'], mouth: 'wavy', fx: ['sweat', 'gloom']}
});
