# F03 — Chuyển ảnh người thật thành nhân vật

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [references/design-recipes.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/design-recipes.md)

**Mục tiêu.** Từ ảnh một người thật, tạo nhân vật giữ được đặc điểm nhận dạng, theo đúng phong cách.

**Khi nào dùng.** Có ảnh tham chiếu (người nhà, bạn bè, chính mình).

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{NAME}}` | Tên hiển thị trên bảng (có thể là biệt danh) | DUY |
| `{{NOTE}}` | Ghi chú thêm: tính cách, đặc điểm muốn nhấn | ngầu, hay khoanh tay |

## Đầu vào cần có

- Ảnh đính kèm
- F01 đã chạy

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
NHÂN VẬT TỪ ẢNH THẬT
Ảnh đính kèm. Chỉ lấy phần người: bỏ nền, chữ, logo tổ chức, họ tên đầy đủ, ngày sinh.
Tên hiển thị: {{NAME}}. Ghi chú: {{NOTE}}.
Làm theo mục "Từ ảnh thật" trong https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/design-recipes.md:
1. Lập bảng đặc điểm theo thứ tự ưu tiên: bóng dáng đầu (tóc, mái, tai, mũ) → khuôn mặt (kính, râu, dáng mặt, nét mặt thường trực) → trang phục (màu chủ đạo, cổ áo, logo → huy hiệu tròn chung chung, túi, thẻ) → phụ kiện (dây đeo, đồng hồ, ống tay, áo buộc hông) → tư thế.
2. Phóng đại 2–3 đặc điểm mạnh nhất, lược phần còn lại.
3. Viết cấu hình; đặc điểm thiếu preset thì thêm linh kiện (parts.js) hoặc extras.
4. Làm bảng 'single' với 6 cảm xúc hợp tính cách (mặc định: cảm xúc thường trực trong ảnh + vui, tự tin, bối rối, phấn khích, buồn ngủ).
5. Báo rõ phần nào còn lệch so với ảnh.
Riêng tư: giữ mọi thứ ở máy tôi; không đăng công khai, không đẩy lên repo công khai trừ khi tôi yêu cầu rõ.
````

## Đầu ra

- Cấu hình nhân vật
- Bảng nhân vật single + 6 cảm xúc
- Danh sách điểm còn lệch

## Tiêu chí hoàn thành

- [ ] giữ được ≥3 đặc điểm nhận dạng
- [ ] không chứa logo/tên đầy đủ/ngày sinh
- [ ] không đăng công khai

## Lỗi thường gặp (đã trải qua)

- Ống tay áo vẽ quá mảnh → dùng `arms.sleeve` (ống có viền) và `arms.w`.
- Hình đè lên tiêu đề → tăng `headroom`.
- Mi mắt trông như mày giận → `face.lash: 0`.

## Chuyển bước

Góp ý → `F07`.
