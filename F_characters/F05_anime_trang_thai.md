# F05 — Nhân vật hoạt hình/anime và trạng thái biến hình

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [assets/examples/anime.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/anime.js) · [references/design-recipes.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/design-recipes.md)

**Mục tiêu.** Tạo nhân vật kiểu anime/hoạt hình (tóc gai, mắt tròng màu, võ phục, hào quang) và các trạng thái biến hình của cùng một nhân vật.

**Khi nào dùng.** Kịch bản có nhân vật hành động, siêu năng lực, hoặc cần phong cách anime.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{HERO}}` | Mô tả nhân vật gốc: tên · vai · trang phục · màu | KAI · võ sĩ · võ phục cam, áo lót xanh than |
| `{{STATES}}` | Các trạng thái: tên · thay đổi (tóc, mắt, hào quang, tư thế) | Bùng nổ: tóc lam, mắt lam, hào quang lam, tư thế power |
| `{{MOODS}}` | Cảm xúc | tu_tin, quyet_tam, het_lon, vui, ngac_nhien, kiet_suc |

## Đầu vào cần có

- F01 đã chạy

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
NHÂN VẬT ANIME + TRẠNG THÁI
Nhân vật gốc: {{HERO}}
Trạng thái: {{STATES}}
Cảm xúc: {{MOODS}}
Dùng linh kiện anime (mục "Nhân vật hoạt hình / anime" trong https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/design-recipes.md, mẫu https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/assets/examples/anime.js):
- tóc `spiky` (đổi c1/c2/c3/hl), `face.iris` cho mắt có tròng, mày dày (bw 2.4–2.8), ACCESSORY `nose`;
- `outfit.preset: 'gi'` {shirt, under, belt, emblem}; `arms: {sleeve: màu da, w: 9, hand: 'fist', band}`; `legs: {baggy: true, pants}`; `shoes: {style: 'boot', trim}`;
- tư thế `fight` / `power`; hào quang `aura: {c1, c2}`.
Mỗi trạng thái = cấu hình gốc trải ra rồi ghi đè: `{...base, hair: {...}, face: {...base.face, iris}, aura, pose}`. Dàn columns, headroom 60–70.
Thiếu linh kiện (kiểu tóc khác, áo choàng, vũ khí, tư thế tung chiêu) thì thêm vào parts.js theo kit-api.md.
BẢN QUYỀN: nhân vật của anime/game/phim có chủ sở hữu chỉ vẽ để thử nghiệm riêng. Với video công khai: thiết kế nhân vật gốc cùng thể loại — đổi tên, bảng màu, biểu tượng, chi tiết nhận diện.
````

## Đầu ra

- Cấu hình gốc + các trạng thái
- Bảng so sánh các trạng thái + cảm xúc

## Tiêu chí hoàn thành

- [ ] các trạng thái nhận ra là cùng một người
- [ ] hào quang không đè tiêu đề
- [ ] không sao chép thiết kế có bản quyền cho bản công khai

## Lỗi thường gặp (đã trải qua)

- Tóc gai quá rộng làm các đầu trong lưới đè nhau → giữ gai ngang trong ±64.
- Hào quang có gai nhọn như pha lê → giảm `amp`/`top` trong `flame`.
- Tóc mái che mày → hạ ey/by.

## Chuyển bước

Góp ý → `F07`. Cần tư thế/hiệu ứng mới → `F06`.
