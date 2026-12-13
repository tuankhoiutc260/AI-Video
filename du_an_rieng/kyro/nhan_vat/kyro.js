// Kyro, "Mat Meo" style: kit head, hoodie, shoes and hands; comedic eyes, mouths and rubbery limbs.
import { head, HAIR, OUTFIT, EMOTIONS, EYE, MOUTH, shoe, hand, shape, ink, inkC, line, lg, ell, starD } from '../../../H_cong_thuc_phong_cach/bo_ve_nhan_vat/assets/kit.js';

const INK = '#1F1C1A', SKIN = '#F6C79E', RED = '#7A2430', TONGUE = '#F06A7E';
const dot = (x, y, r, col = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
const ball = (x, y, r, px, py, pr) => shape(ell(x, y, r, r * 1.06), '#fff', 2.2) + dot(x + px, y + py, pr) + dot(x + px - pr * .35, y + py - pr * .4, pr * .3, '#fff');

/* the kit's "messy" hair without the curl on top */
HAIR.short = (h, cl) => {
  const d = 'M-46,0 C-50,-26 -38,-50 -10,-52 C-4,-55 8,-55 12,-52 C36,-52 52,-30 46,0 C44,-6 41,-10 38,-8 C38,-14 34,-18 30,-14 C28,-20 22,-22 18,-16 C14,-22 8,-22 6,-15 C2,-21 -6,-20 -8,-14 C-12,-20 -20,-20 -22,-13 C-26,-18 -34,-16 -34,-10 C-38,-12 -43,-8 -46,0Z';
  return {back: '', front: `<g clip-path="${cl}"><path d="${d}" transform="translate(1.5,5)" fill="#000" opacity=".18"/></g>` + shape(d, lg(h.c1, h.c2), 2.3) +
    ['M-32,-28 Q-22,-40 -8,-45', 'M-22,-20 Q-10,-32 8,-38', 'M6,-27 Q20,-38 34,-30', 'M24,-20 Q34,-26 40,-14', 'M-40,-14 Q-38,-24 -30,-32'].map(p => ink(p, 1.1, {color: h.c3})).join('') +
    ink('M-26,-40 Q0,-51 26,-40', 2.8, {color: h.hl, op: .6})};
};

/* live animation values: cheek flutter phase, star-eye pop, mouth opening */
export const P = {flap: 0, pop: 1, jaw: 1};

/* ---- eyes: always a mirrored pair, big and friendly ---- */
const shine = (x, y, r) => shape(ell(x, y, r, r * 1.12), '#2A211E', 1.4) + dot(x - r * .34, y - r * .4, r * .36, '#fff') + dot(x + r * .36, y + r * .42, r * .16, '#fff');
EYE.cute = (x, g, F) => shine(x, F.ey + 1, 8.5);
EYE.big = (x, g, F) => shine(x + g * 2, F.ey, 11);
EYE.stars = (x, g, F) => { const k = Math.max(P.pop, .05), r = 18 * k; return shape(starD(x + g * 3, F.ey, r, r * .5), '#FFD43B', 2) + dot(x + g * 3 - r * .18, F.ey - r * .22, r * .14, '#fff'); };
EYE.strain = (x, g, F) => ink(`M${x + g * 9},${F.ey - 8} L${x - g * 7},${F.ey} L${x + g * 9},${F.ey + 8}`, 3.6);
EYE.smug = (x, g, F) => shape(ell(x, F.ey + 2, 11, 9), '#fff', 2) + dot(x, F.ey + 4, 4) + shape(`M${x - 13},${F.ey - 9} L${x + 13},${F.ey - 9} L${x + 12},${F.ey + 1} Q${x},${F.ey - 2} ${x - 12},${F.ey + 1}Z`, SKIN, 2);

/* ---- mouths: no teeth ---- */
MOUTH.grin = m => ink(`M-11,${m} Q0,${m + 10} 11,${m}`, 2.4);
MOUTH.happy = m => shape(`M-12,${m - 2} Q0,${m - 1} 12,${m - 2} Q10,${m + 13} 0,${m + 13} Q-10,${m + 13} -12,${m - 2}Z`, RED, 2) + shape(`M-6,${m + 9} Q0,${m + 4} 6,${m + 9} Q0,${m + 14} -6,${m + 9}Z`, TONGUE, 1);
MOUTH.blep = m => ink(`M-13,${m} Q-6,${m + 5} 0,${m + 2} Q6,${m + 5} 13,${m}`, 2.4) +
  shape(`M-6,${m + 4} C-8,${m + 20} 8,${m + 20} 6,${m + 4} Q0,${m + 6} -6,${m + 4}Z`, TONGUE, 1.8);
MOUTH.flap = m => {
  const w = Math.sin(P.flap) * 4;
  const cheek = g => `<ellipse cx="${g * (31 + w * .4)}" cy="${m - 3}" rx="${11 + w * .3}" ry="${7 - w * .2}" fill="#F0707A" opacity=".5"/>` +
    line(`M${g * (58 + w)},${m - 14} q${g * 8},4 ${g * 3},11 M${g * (60 - w)},${m + 5} q${g * 9},4 ${g * 4},11`, '#DDE5FF', 2.6);
  return cheek(-1) + cheek(1) + shape(ell(0, m + 5, 7.5 + w * .3, 9 - w * .3), RED, 2) + shape(ell(0, m + 9, 4.5, 3), TONGUE, 1);
};
MOUTH.yay = m => `<g transform="translate(0,${m}) scale(${.6 + .4 * P.jaw},${P.jaw}) translate(0,${-m})">` +
  shape(`M-20,${m - 4} Q0,${m - 1} 20,${m - 4} C20,${m + 30} -20,${m + 30} -20,${m - 4}Z`, RED, 2.4) +
  shape(`M-11,${m + 16} Q0,${m + 6} 11,${m + 16} Q0,${m + 25} -11,${m + 16}Z`, TONGUE, 1.2) + `</g>`;

const E = (name, eye, mouth, brow, fx = []) => EMOTIONS[name] = {label: name, eye: [eye, eye], mouth, brow, fx};
E('g_idle', 'cute', 'happy', [[-6, -5], [-6, -5]]);
E('g_blink', 'closed', 'happy', [[-6, -5], [-6, -5]]);
E('g_smug', 'smug', 'grin', [[-16, -17], [-16, -17]]);
E('g_heavy', 'strain', 'blep', [[3, -4], [3, -4]], ['sweat']);
E('g_fly', 'big', 'flap', [[-14, -12], [-14, -12]]);
E('g_wow', 'stars', 'yay', [[-16, -14], [-16, -14]], ['sparkle']);
E('g_think', 'big', 'grin', [[-18, -17], [-18, -17]], ['question']);
E('g_uhoh', 'big', 'o', [[-20, -14], [-20, -14]], ['sweat1']);

/* ---- the one Kyro ---- */
const kyro = {head: {rx: 46, ry: 43, jaw: 1, fill: SKIN}, face: {ex: 17, ey: 8, my: 24, by: -9, bl: 14, bw: 3.4, blush: .9},
  ears: {rx: 9, ry: 12, y: 8}, hair: {preset: 'short', c1: '#5A3A2E', c2: '#2E1B14', c3: '#8E6353', hl: '#D9AE93'},
  outfit: {preset: 'hoodie', shirt: ['#FFB43D', '#E57E17'], rib: '#C9650F', fold: '#A34F0A'}};
const SHOE = {style: 'laces', c: ['#FF6F61', '#C93F35'], sole: '#FFFFFF'};
const HB = {top: 38, bottom: 116, ht: 22, hm: 30, hb: 26};
const SLEEVE = '#EE8F22', PANTS = '#32466E';

const noodle = (d, col, w) => line(d, INK, w + 4.4) + line(d, col, w) + line(d, '#fff', w * .2, 'opacity=".28"');
const shoeAt = (x, y, dir, k, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})">${shoe(0, 0, dir, SHOE)}</g>`;
const handAt = (x, y, dx, dy, m, k) => `<g transform="translate(${x},${y}) scale(${k})">${hand(0, 0, dx, dy, m, SKIN)}</g>`;
/* everything is built from the ground (y = 0) up */
function fig(p) {
  const {mood, g = 0, legH = 30, bx = .7, by = .62, hs = 1, hsx = 1, hsy = 1, lift = 0, legW = 9, armW = 9, shoeK = 1, handK = 1, neck = 0, spread = 11, zig = false, tilt = 0, lostShoe = false, hands} = p;
  const hip = -legH - lift, bodyTop = hip + 6 - 78 * by;
  const legs = [-1, 1].map(k => {
    const fx = k * spread, fy = -7 - lift, x0 = k * 11 * bx;
    const d = zig ? `M${x0},${hip} L${k * 34},${hip * .78} L${k * 6},${hip * .55} L${k * 36},${hip * .32} L${fx},${fy}`
      : `M${x0},${hip} Q${k * (g > 0 ? spread + 26 : spread * .5)},${(hip + fy) / 2} ${fx},${fy}`;
    if (lostShoe && k > 0) return noodle(d, PANTS, legW) + shape(ell(fx + 3, fy + 3, 9, 7), '#fff', 2) + dot(fx + 9, fy + 2, 3, SKIN) + shoeAt(48, -4, 1, shoeK, 24);
    return noodle(d, PANTS, legW) + shoeAt(fx + k * 2, fy + 3, k, shoeK);
  }).join('');
  const body = `<g transform="translate(0,${bodyTop}) scale(${bx},${by}) translate(0,-38)">${OUTFIT.hoodie(kyro, HB)}</g>`;
  const hy = bodyTop - neck - 43 * hs * hsy * .8;
  const neckD = neck ? noodle(`M0,${bodyTop + 8} C-26,${bodyTop - neck * .3} 28,${bodyTop - neck * .7} 0,${hy + 24}`, SKIN, 12) : '';
  const arms = [-1, 1].map((k, i) => {
    const [hx, hyy, dx, dy] = hands[i], sx = k * 21 * bx, sy = bodyTop + 14 * by;
    return noodle(`M${sx},${sy} Q${sx + k * 20},${sy + (hyy) * .15} ${sx + hx},${sy + hyy}`, SLEEVE, armW) + handAt(sx + hx, sy + hyy, dx, dy, -k, handK);
  }).join('');
  const hd = `<g transform="translate(0,${hy}) rotate(${tilt}) scale(${hs * hsx},${hs * hsy})">${head(kyro, mood)}</g>`;
  return legs + neckD + body + arms + hd;
}

/* small gag extras */
const speed = (x, y, n = 3, len = 34) => Array.from({length: n}, (_, i) => line(`M${x + i * 14},${y + i * 5} l0,${len - i * 6}`, '#B9C4E8', 3, 'opacity=".8"')).join('');
const impact = () => line('M-92,-2 l-26,-10 M-84,-14 l-18,-20 M92,-2 l26,-10 M84,-14 l18,-20', '#B9C4E8', 4) + line('M-120,6 Q-60,-6 0,8 Q60,-6 120,6', '#B9C4E8', 3, 'opacity=".6"');
const dn = (x, y) => [x, y, x * .2, Math.abs(y) + 4];

export const S2 = {legH: 34, legW: 9, bx: .74, by: .66, shoeK: 1.15, handK: 1.1, spread: 13};
export const kyroFig = p => fig({...S2, hs: 1.3, ...p});
