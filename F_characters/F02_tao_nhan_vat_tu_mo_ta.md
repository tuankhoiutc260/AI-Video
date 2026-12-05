# F02 — Tạo nhân vật người từ mô tả

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [references/design-recipes.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/design-recipes.md) · [references/style-guide.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/style-guide.md) · [assets/examples/characters.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/characters.js)

**Mục tiêu.** Tạo một hoặc nhiều nhân vật người mới, mỗi người khác nhau rõ về bóng dáng, tỷ lệ mặt và trang phục, kèm bộ cảm xúc.

**Khi nào dùng.** Có mô tả nhân vật (tên, vai, tuổi, tính cách) cho kịch bản.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{BRIEF}}` | Danh sách nhân vật, mỗi dòng: tên · vai · tuổi · tính cách · ghi chú ngoại hình | TÈO · nhân vật chính · 20 · liều, tò mò · tóc rối, áo hoodie cam |
| `{{MOODS}}` | Cảm xúc cần có (khoá EMOTIONS) | binh_thuong, vui, dac_y, ngac_nhien, lo_lang, tuc_gian |

## Đầu vào cần có

- F01 đã chạy
- {{BRIEF}}

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
TẠO NHÂN VẬT NGƯỜI TỪ MÔ TẢ
Nhân vật:
{{BRIEF}}
Cảm xúc cần: {{MOODS}}
Làm trong {{CHAR_DIR}} theo SKILL.md bước 1–6. Với mỗi nhân vật, trước khi viết cấu hình trả lời 6 câu trong mục "Từ mô tả tới cấu hình" (https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/design-recipes.md): bóng dáng đầu, tuổi → tỷ lệ (bảng "Tỷ lệ theo tuổi và dáng"), nghề → trang phục + 2–3 phụ kiện kể chuyện, tính cách → pose và mood mặc định, màu chủ đạo, cảm xúc cần.
Yêu cầu chất lượng (https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/style-guide.md):
- tóc có 4–7 lọn, có bóng đổ lên trán và vệt sáng;
- mỗi bộ đồ ≥4 chi tiết nhỏ (đường may, túi, nút, cổ áo, thẻ, nếp gấp…);
- tỷ lệ mặt khác nhau giữa các nhân vật (head.rx/ry/jaw, face.ex/ey/erx/ery/my);
- nét dày–mảnh: bàn tay và giày đọc được ở cỡ nhỏ;
- hai nhân vật cạnh nhau không trùng bóng dáng đầu và màu áo.
Ưu tiên preset có sẵn; thiếu thì thêm linh kiện vào parts.js theo https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/kit-api.md mục 3.
Dàn trang: renderSheet(..., {layout: 'columns'}) cho nhiều nhân vật, 'single' cho một nhân vật. Tóc/mũ cao thì thêm headroom.
Bàn giao: chụp bảng, liệt kê cho từng nhân vật: preset đã dùng, linh kiện mới (tên + tệp), điểm còn yếu.
````

## Đầu ra

- characters.js cập nhật
- parts.js (nếu có linh kiện mới)
- Ảnh chụp bảng nhân vật

## Tiêu chí hoàn thành

- [ ] mỗi nhân vật có đủ cảm xúc yêu cầu
- [ ] không lỗi console
- [ ] không tay/chân bị đầu hoặc tóc che
- [ ] liệt kê linh kiện mới

## Lỗi thường gặp (đã trải qua)

- Mọi nhân vật cùng một khuôn mặt mặc định → phải chỉnh face/head riêng.
- Áo trơn không chi tiết → trông lạc kiểu so với bộ v3.
- Tay giơ lên bị đầu che → kéo điểm cuối cánh tay ra ngoài bán kính đầu.
- Mày bị tóc mái che → hạ `face.by` hoặc đổi kiểu mái.

## Chuyển bước

Góp ý → `F07`. Cần cảm xúc/linh kiện mới → `F06`. Xuất ảnh → `F08`.
