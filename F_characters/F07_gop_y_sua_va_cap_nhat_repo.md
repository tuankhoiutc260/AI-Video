# F07 — Vòng góp ý, sửa và cập nhật repo

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [assets/examples/all.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/all.html) · [references/style-guide.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/style-guide.md)

**Mục tiêu.** Nhận góp ý theo số thứ tự nhân vật, sửa đúng chỗ, và (khi được yêu cầu) đưa cải tiến vào skill trên GitHub.

**Khi nào dùng.** Sau khi xem bảng nhân vật.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{FEEDBACK}}` | Góp ý theo số/tên | số 7 tóc dày quá; số 11 tai to; nét tay mảnh hơn |

## Đầu vào cần có

- Bảng nhân vật hiện tại (all.html hoặc bảng dự án)

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
VÒNG GÓP Ý NHÂN VẬT
Góp ý: {{FEEDBACK}}
1. Mở trang tổng hợp đánh số (mẫu https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/assets/examples/all.html) để khớp số với nhân vật.
2. Với mỗi góp ý: xác định sửa ở cấu hình (một nhân vật) hay linh kiện (mọi nhân vật dùng nó) hay kit (toàn bộ phong cách). Ưu tiên phạm vi nhỏ nhất. Góp ý chung về phong cách → cập nhật style-guide.md.
3. Chụp trước/sau cho từng góp ý.
4. KHÔNG đụng bản v3 đã duyệt (character_sheet_v3.html).
Cập nhật repo (chỉ khi tôi yêu cầu): clone https://github.com/tuankhoiutc260/AI-Video, sửa trong tools/round-head-characters/, chạy `python tools/validate_pack.py` (phải 0 lỗi), tạo nhánh, commit, push; gộp vào master khi tôi đồng ý. Không đẩy nhân vật từ ảnh người thật lên repo công khai.
````

## Đầu ra

- Bản sửa + ảnh trước/sau
- (Khi yêu cầu) commit trên GitHub

## Tiêu chí hoàn thành

- [ ] mọi góp ý được xử lý hoặc giải thích
- [ ] không làm hỏng nhân vật khác
- [ ] validate_pack 0 lỗi nếu đụng repo

## Lỗi thường gặp (đã trải qua)

- Sửa kit cho một nhân vật → làm lệch cả bộ. Sửa ở cấu hình trước.

## Chuyển bước

Xuất ảnh → `F08`.
