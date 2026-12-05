# F01 — Khởi động phiên: nạp skill từ GitHub

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [Thư mục skill](https://github.com/tuankhoiutc260/AI-Video/tree/master/tools/round-head-characters) · [SKILL.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/SKILL.md)

**Mục tiêu.** Cho một phiên Claude mới biết cách vẽ nhân vật theo phong cách này, lấy đúng bộ máy vẽ và tài liệu từ GitHub, dựng thư mục làm việc.

**Khi nào dùng.** Đầu mọi phiên mới có việc liên quan nhân vật. Bỏ qua nếu phiên đã cài skill `round-head-characters` (file .skill).

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |

## Đầu vào cần có

- Thư mục dự án (hoặc để Claude tạo)
- Mạng internet (tải skill và thư viện perfect-freehand)

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
NẠP SKILL VẼ NHÂN VẬT "ĐẦU TRÒN, THÂN HẠT ĐẬU"
Nguồn (đọc trực tiếp, không đoán): https://github.com/tuankhoiutc260/AI-Video/tree/master/tools/round-head-characters
1. Lấy skill: `git clone --depth 1 https://github.com/tuankhoiutc260/AI-Video` rồi dùng thư mục `tools/round-head-characters/`. Không có git thì tải từng tệp thô từ https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/<đường dẫn>.
2. Đọc https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/SKILL.md và làm theo quy trình 6 bước trong đó. Đọc thêm khi cần:
   - quy tắc phong cách (đọc trước khi vẽ linh kiện mới): https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/style-guide.md
   - mọi trường cấu hình, cách đăng ký linh kiện: https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/kit-api.md
   - thiết kế đa dạng (tuổi, nghề, màu da, động vật, anime, từ ảnh thật): https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/design-recipes.md
3. Dựng {{CHAR_DIR}}: chép `assets/kit.js`, `assets/sheet.js`, `assets/export.html`; tạo `characters.js` (cấu hình) và `index.html` (giống `assets/examples/gallery.html`). Mẫu cấu hình đã kiểm tra: `assets/examples/characters.js` (người), `animals.js` (động vật), `anime.js` (anime).
4. Xem qua server cục bộ: `python -m http.server 8765` trong {{CHAR_DIR}}, mở http://localhost:8765/. Kiểm tra console không lỗi.
Luật cố định:
- Phong cách cố định ở CÁCH VẼ (đầu tròn to, mặt nằm nửa dưới đầu, thân hạt đậu, tay chân nét đơn dày–mảnh, quần áo nhiều chi tiết nhỏ, bóng và vệt sáng), không cố định nội dung.
- Không chép kit.js vào câu trả lời; import nó. Cấu hình trước, linh kiện mới sau, sửa kit cuối cùng.
- Không sửa `assets/examples/character_sheet_v3.html` (bản đã duyệt).
- Hỏi tôi trước khi cài/tải thêm thứ gì (Playwright, bản offline perfect-freehand).
- Nhân vật từ ảnh người thật: giữ ở máy tôi, không đăng công khai.
Xác nhận đã nạp xong bằng 3 dòng: đường dẫn {{CHAR_DIR}}, số nhân vật mẫu đọc được, trang đã mở không lỗi.
````

## Đầu ra

- Thư mục {{CHAR_DIR}} chạy được
- Trang bảng nhân vật mẫu mở không lỗi

## Tiêu chí hoàn thành

- [ ] đã đọc SKILL.md từ GitHub
- [ ] kit.js, sheet.js có trong {{CHAR_DIR}}
- [ ] trang mở qua http.server, console sạch

## Lỗi thường gặp (đã trải qua)

- Mở index.html bằng file:// → module bị chặn, trang trắng. Phải chạy qua http.server.
- Tự viết lại kit từ trí nhớ thay vì lấy từ GitHub → lệch phong cách.

## Chuyển bước

Sang `F02`–`F06` tuỳ việc cần làm.
