# F06 — Thêm cảm xúc hoặc linh kiện mới vào thư viện

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [references/kit-api.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/kit-api.md) · [assets/examples/extend.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/extend.html)

**Mục tiêu.** Mở rộng thư viện (cảm xúc, tóc, trang phục, tư thế, phụ kiện, tai/đuôi thú) đúng phong cách để dùng lại.

**Khi nào dùng.** Kịch bản cần thứ chưa có preset.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{NEED}}` | Thứ cần thêm (mô tả) | cảm xúc "tinh nghịch"; tóc búi; áo dài; tư thế chào |

## Đầu vào cần có

- F01 đã chạy

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
MỞ RỘNG THƯ VIỆN NHÂN VẬT
Cần thêm: {{NEED}}
Đọc https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/kit-api.md mục 3 (đăng ký linh kiện) và https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/style-guide.md trước khi vẽ.
- Cảm xúc: một dòng trong EMOTIONS ghép từ EYE/MOUTH/FX có sẵn (brow = [[trong, ngoài] trái, phải], số âm = nâng). Thiếu mắt/miệng/hiệu ứng mới viết EYE.x / MOUTH.x / FX.x.
- Tóc: HAIR.x = (h, cl, c) => ({back, front}); dùng hairFront-style: gradient lg(c1,c2), 4–7 lọn (c3), vệt sáng (hl), bóng đổ lên trán, viền inkC.
- Trang phục: OUTFIT.x = (c, B) => torso(B, màu, chi tiết) + gắn OUTFIT.x.body; ≥4 chi tiết nhỏ; lớp phủ sau tay dùng OUTFIT.x.over.
- Tư thế: POSE.x = (c, B) => arm(...) ×2; bàn tay phải nằm ngoài đầu.
- Món dùng một lần: extras (behind/torso/head/front). Dùng lần hai → chuyển thành linh kiện.
Viết vào parts.js của dự án (không sửa kit.js trừ khi tôi muốn đưa vào skill chung). Làm trang thử: 2 nhân vật có sẵn + linh kiện mới, giống https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/assets/examples/extend.html.
````

## Đầu ra

- parts.js với linh kiện mới
- Trang thử linh kiện

## Tiêu chí hoàn thành

- [ ] linh kiện có nét dày–mảnh, bóng, vệt sáng
- [ ] chạy được trên ≥2 nhân vật khác dáng
- [ ] không lỗi console

## Lỗi thường gặp (đã trải qua)

- Linh kiện tô phẳng không bóng → lạc kiểu ngay.
- Path kín bị đảo chiều → mảng đen lạ.

## Chuyển bước

Muốn đưa linh kiện vào skill chung trên GitHub → `F07` (mục đẩy lên repo).
