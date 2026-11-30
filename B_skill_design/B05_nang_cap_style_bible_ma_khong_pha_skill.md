# B05 — Nâng cấp Style Bible mà không phá Skill

- **Nhóm:** Thiết kế và xây Skill (Bước 7–8.1)
- **Trước đó:** A09  ·  **Sau đó:** —

**Mục tiêu.** Cập nhật rule/ngưỡng an toàn, chạy lại có chọn lọc.

**Khi nào dùng.** Khi có bằng chứng mới (A09) hoặc pilot cho thấy ngưỡng sai.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{SKILL_DIR}}` | Thư mục Skill Rich Clips (nếu có) để dùng công cụ | {{PROJECT_DIR}}\rich-clips-suite |

## Đầu vào cần có

- Style Bible hiện tại
- bằng chứng mới

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
NÂNG CẤP STYLE BIBLE

1. Phân loại thay đổi: PATCH (lời/độ tin cậy) / MINOR (đổi ngưỡng, thêm rule, thăng/hạ cấp UNVERIFIED↔Verified) / MAJOR (đổi định danh CORE hoặc schema).
2. Rule ID bất biến: đổi nghĩa = ID mới + ghi supersedes; rule bỏ = deprecated, không xóa. Phiên bản Style Bible mới là tệp mới, không ghi đè.
3. Dựng lại registry; so rule→module cũ/mới; chỉ chạy lại VALIDATOR của module bị ảnh hưởng; sinh lại nội dung chỉ khi validator fail. Job đang chạy giữ hash cũ (E-STY-003) trừ khi tôi yêu cầu nâng cấp.
4. Chạy toàn bộ test + hồi quy trên video mẫu; không chấp nhận thay đổi làm rule đang pass chuyển thành fail mà không có lý do.
Đầu ra: báo cáo thay đổi + registry mới + kết quả test. Dừng và hỏi tôi duyệt.
````

## Đầu ra

- Style Bible V1.x
- registry mới
- báo cáo thay đổi

## Tiêu chí hoàn thành

- [ ] không ghi đè phiên bản cũ
- [ ] test đạt
- [ ] danh sách module bị ảnh hưởng

## Lỗi thường gặp (đã trải qua)

- Đổi ngưỡng trong code thay vì registry

## Chuyển bước

Kết thúc chuỗi (hoặc quay lại bước phù hợp).
