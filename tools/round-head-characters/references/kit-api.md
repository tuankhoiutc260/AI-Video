# kit.js API

## Mục lục
1. Cấu hình nhân vật
2. Hàm vẽ
3. Đăng ký linh kiện mới
4. `extras` cho chi tiết dùng một lần
5. Dàn trang

## 1. Cấu hình nhân vật

```js
{
  name: 'TÊN', desc: 'vai trò · tuổi · tính cách',
  mood: 'binh_thuong',                 // cảm xúc của hình toàn thân
  head: {rx: 44, ry: 42, jaw: 1, fill: '#C68B62'},   // jaw <1 cằm thon, >1 hàm vuông; fill = màu da/lông (bỏ trống = trắng ngà)
  face: {ex: 14, ey: 8, erx: 3.4, ery: 5.2, my: 24, by: -5, bl: 9, bw: 1.6,
         blush: .8, lash: 0, bc: '#1F1C1A', bfill: null},  // bfill = mày rậm màu (vd trắng)
  ears: {rx: 7, ry: 10, y: 12},        // tuỳ chọn: tai người chìa ra
  hair: {preset: 'bob', c1: 'sáng', c2: 'tối', c3: 'lọn', hl: 'vệt sáng', clip: '#F2C230', tie: '#E0453A'},
  accessories: [{kind: 'glasses', shape: 'round'|'rect', w, h, r, frame, thick}, {kind: 'mustache', color, y}, {kind: 'stubble'}],
  outfit: {preset: 'polo', shirt: ['sáng', 'tối'], ...tuỳ preset},
  body: {top: 38, bottom: 116, ht: 22, hm: 30, hb: 26},   // ghi đè dáng thân mặc định của outfit
  pose: 'down', arms: {sleeve: '#1C1C21', watch: true},   // sleeve = tay áo/ống tay dạng ống
  legs: {top, bottom, pants: '#3B4E7A'},                  // pants = chân dạng ống quần thay nét đơn
  socks: '#FFFFFF',
  shoes: {style: 'plain'|'sneaker'|'maryjane'|'laces', c: ['sáng', 'tối'], sole: '#222', stripe: '#D84B3A'},
  extras: {behind, torso, front, head}  // xem mục 4
}
```

Trường mở rộng:
```js
face.iris: '#1FB4F0'                       // mắt anime có tròng màu
arms: {sleeve, w: 9, hand: 'mitten'|'fist'|'paw', band: '#23305E'}   // độ dày tay, kiểu bàn tay, băng cổ tay
legs: {baggy: true, pants}                 // quần ống rộng
shoes: {style: 'boot', c, sole, trim}      // bốt có viền
aura: {c1, c2, head: true, size: 1}        // hào quang sau người (và sau đầu ở lưới cảm xúc)
animal: {ears, tail, fur: [a, b], belly, ear, nose, muzzle, marks: 'tabby'|'patch', stripe, patch, whiskers, collar, tag, tip, mouth}
// có animal → thân thú ngồi bốn chân, bỏ qua outfit/pose/legs/shoes (xem design-recipes.md)
```

Tham số riêng của từng outfit: `gi {under, belt, emblem}`, `hoodie {rib, fold}`, `suit {tie}`, `labcoat {inner}`, `vest {vest, bowtie}`, `guard {dark}`, `pioneer {scarf, skirt, strap}`, `polo {fold, badge, cords, plaid}`.

## 2. Hàm vẽ (import từ kit.js)

| Hàm | Việc |
|---|---|
| `ink(d, size, {prof, color, op})` | nét hở dày–mảnh (`belly` hoặc `taper`) |
| `inkC(d, size, color)` | viền kín, dày phía bóng |
| `shape(d, fill, size, color)` | tô + viền `inkC` |
| `line(d, color, width, extraAttrs)` | nét đều (đường may, hoa văn, dây) |
| `lg(a, b)` | gradient dọc, trả `url(#id)` |
| `clip(d)` | clipPath, trả `url(#id)` |
| `mirror(svg)` | lật ngang quanh x=0 (vẽ một bên, lật ra bên kia) |
| `ell(x,y,rx,ry)`, `starD(x,y,R,r,k)` | path elip, ngôi sao |
| `torso(B, [a,b], detailSvg)` | thân hạt đậu có bóng, viền sáng; chi tiết bị clip trong thân |
| `bean(B)`, `headD(rx,ry,jaw)` | path thân, path đầu |
| `hand(x,y,dx,dy,mirror,fill)`, `arm(c, d, x,y,dx,dy,mirror)` | bàn tay găng, cánh tay + tay |
| `shoe(x,y,dir,shoes)` | giày |
| `skin(c)` | màu da của nhân vật (để tô tay/tai) |
| `head(c, mood)`, `figure(c)`, `bodyOf(c)`, `groundY(c)` | lắp đầu, lắp toàn thân, dáng thân thực tế, cao độ mặt đất |
| `aura(c)` | hào quang toàn thân |

## 3. Đăng ký linh kiện mới

Mọi thư viện là object mở. Thêm trong `parts.js` của dự án, import trước khi render:

```js
// parts.js
import { HAIR, OUTFIT, POSE, ACCESSORY, EMOTIONS, EYE, MOUTH, FX, shape, ink, inkC, line, lg, clip, mirror, ell, torso } from './kit.js';

// Tóc: trả {back (vẽ sau đầu), front (vẽ trên mặt)}. cl = clip theo đầu (để đổ bóng lên trán).
HAIR.afro = (h, cl, c) => {
  const d = 'M-52,6 C-66,-20 -52,-70 0,-72 C52,-70 66,-20 52,6 C40,-12 20,-16 0,-14 C-20,-16 -40,-12 -52,6Z';
  return { back: '', front: `<path d="${d}" fill="${lg(h.c1, h.c2)}"/>` +
    [[-30,-40],[-10,-55],[15,-50],[35,-30],[-40,-15],[25,-20]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${h.c3}" stroke-width="1"/>`).join('') +
    ink('M-30,-56 Q0,-68 28,-56', 3, {color: h.hl, op: .5}) + inkC(d, 2.3) };
};

// Trang phục: (c, B) => svg. Gắn .body để có dáng thân mặc định.
OUTFIT.ao_dai = (c, B) => torso(B, c.outfit.shirt, line('M0,40 L0,130', '#9E2A2A', 1) /* + chi tiết */);
OUTFIT.ao_dai.body = {top: 38, bottom: 124, ht: 19, hm: 24, hb: 24};

// Lớp phủ sau tay (thắt lưng, cầu vai): OUTFIT.x.over = (c, B) => svg
// Động vật: ANIMAL_EAR.x = (c, A) => ({back, front})   TAIL.x = (c, A, [sáng, tối]) => svg

// Tư thế: (c, B) => svg, dùng arm(c, path, xTay, yTay, hướngX, hướngY, lật)
POSE.salute = (c, B) => { /* ... */ };

// Phụ kiện: (c, F, opts) => svg, vẽ trên mặt và tóc. F = tham số mặt đã gộp mặc định.
ACCESSORY.earring = (c, F, o) => shape(ell(-c.head.rx + 2, 22, 2.5, 2.5), o.color || '#F2C230', .8) + mirror(shape(ell(-c.head.rx + 2, 22, 2.5, 2.5), o.color || '#F2C230', .8));

// Cảm xúc: ghép từ EYE / MOUTH / FX. brow = [[trong, ngoài] trái, [trong, ngoài] phải], số âm = nâng lên.
EMOTIONS.tinh_nghich = {label: 'Tinh nghịch', brow: [[0, 1], [-4, -3]], eye: ['dot', 'happy'], mouth: 'smirk', fx: ['sparkle']};
// Mắt/miệng/hiệu ứng mới: EYE.x = (x, g, F, c) => svg   MOUTH.x = (my) => svg   FX.x = (c, F, clipHead) => svg
```

## 4. `extras` (chi tiết chỉ dùng một lần)

Hàm trong cấu hình, nhận cùng tham số với thư viện:

| Khoá | Vẽ ở lớp | Chữ ký |
|---|---|---|
| `behind` | sau cùng (đuôi, cánh, áo choàng) | `(c, B) => svg` |
| `torso` | trên áo, dưới tay (dây đeo, túi chéo) | `(c, B) => svg` |
| `head` | trên mặt và tóc (tai thú, sừng, râu mèo, băng đô) | `(c, F, mood, clipHead) => svg` |
| `front` | trên cùng (đồ cầm tay, bong bóng thoại) | `(c, B) => svg` |

Nếu một món extras được dùng lần thứ hai, chuyển nó thành linh kiện trong thư viện.

## 5. Dàn trang

```js
import { renderSheet } from './sheet.js';
renderSheet(svgEl, {title, subtitle, characters, moods: [...], layout: 'columns' | 'single', headroom: 0});
```
`moods` dài bao nhiêu cũng được; lưới rộng 3 cột. Để vẽ riêng một đầu hoặc một hình: `head(c, 'vui')`, `figure(c)`, rồi tự đặt vào `<g transform>` cùng `defs()`.
