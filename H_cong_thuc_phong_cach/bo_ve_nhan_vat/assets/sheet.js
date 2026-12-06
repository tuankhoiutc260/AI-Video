// sheet.js — lays out character sheets (full body + expression grid).
import { figure, head, defs, groundY, EMOTIONS } from './kit.js';

const T = (x, y, s, txt, o = '') => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${o}>${txt}</text>`;
const feetY = c => groundY(c) + 1;

/**
 * renderSheet(svgElement, {title, subtitle, characters, moods, layout})
 *  layout 'columns' (default): one column per character, full body on top, mood grid below
 *  layout 'single': first character large on the left, mood grid on the right
 *  moods: list of EMOTIONS keys (any length; grid is 3 wide)
 *  headroom: extra px under the title for tall hair, ears, hats or auras
 */
export function renderSheet(svg, {title = '', subtitle = '', characters, moods = ['binh_thuong', 'vui', 'dac_y', 'ngac_nhien', 'lo_lang', 'tuc_gian'], layout = 'columns', headroom = 0}){
  const rows = Math.ceil(moods.length / 3);
  let b = '', W, H;
  const head0 = `<text x="30" y="46" font-size="27" font-weight="800" fill="#2B2522">${title}</text><text x="30" y="70" font-size="12.5" fill="#6B6158">${subtitle}</text>`;
  if (layout === 'single'){
    const c = characters[0];
    W = 1100; H = Math.max(600, 120 + rows * 225);
    const top = 174, fy = top + feetY(c) * 1.2;
    b += `<rect x="0" y="${fy - 42}" width="330" height="60" fill="#E2D8C8"/><line x1="330" y1="84" x2="330" y2="${H - 20}" stroke="#D7CDBE"/>`;
    b += `<ellipse cx="165" cy="${fy - 6}" rx="44" ry="7" fill="#5A4A38" opacity=".22" filter="url(#soft)"/><g transform="translate(165,${top}) scale(1.2)">${figure(c)}</g>`;
    b += T(165, fy + 44, 18, c.name || '', 'font-weight="800" fill="#2B2522"') + T(165, fy + 64, 11, c.desc || '', 'fill="#6B6158"');
    moods.forEach((m, j) => {
      const x = 485 + (j % 3) * 235, y = 200 + Math.floor(j / 3) * 225;
      b += `<g transform="translate(${x},${y}) scale(1.15)">${head(c, m)}</g>` + T(x, y + 86, 14, EMOTIONS[m].label, 'font-weight="600" fill="#4A4038"');
    });
  } else {
    const n = characters.length; W = Math.max(660, n * 220); H = 450 + rows * 104 + 20;
    b += `<rect x="0" y="322" width="${W}" height="62" fill="#E2D8C8"/>`;
    for (let i = 1; i < n; i++) b += `<line x1="${i * 220}" y1="84" x2="${i * 220}" y2="${H - 12}" stroke="#D7CDBE"/>`;
    characters.forEach((c, i) => {
      const cx = 110 + i * 220, top = 356 - feetY(c);
      b += `<ellipse cx="${cx}" cy="353" rx="42" ry="6.5" fill="#5A4A38" opacity=".22" filter="url(#soft)"/><g transform="translate(${cx},${top})">${figure(c)}</g>`;
      b += T(cx, 413, 17, c.name || '', 'font-weight="800" fill="#2B2522"') + T(cx, 432, 10.5, c.desc || '', 'fill="#6B6158"');
      moods.forEach((m, j) => {
        const x = cx + (j % 3 - 1) * 68, y = 486 + Math.floor(j / 3) * 104;
        b += `<g transform="translate(${x},${y}) scale(.52)">${head(c, m)}</g>` + T(x, y + 42, 10, EMOTIONS[m].label, 'fill="#6B6158"');
      });
    });
  }
  H += headroom;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<defs>${defs()}</defs><rect width="${W}" height="${H}" fill="#EEE7DB"/><g transform="translate(0,${headroom})">${b}</g>${head0}`;
}
