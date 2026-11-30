# A09 — Đóng khoảng trống (tùy chọn)

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A08  ·  **Sau đó:** B05

**Mục tiêu.** Đo các khoảng trống G-## còn mở để thăng cấp Unverified → Verified khi có bằng chứng.

**Khi nào dùng.** Khi có thể đo thêm (nghe được, đo caption px, đo tỷ lệ nhân vật).

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |
| `{{N_VIDEOS}}` | Số video mẫu | 20 |
| `{{CORE_THRESHOLD}}` | Ngưỡng một đặc điểm được coi là CORE (tỷ lệ video có bằng chứng ĐO ĐƯỢC/QUAN SÁT ĐƯỢC) | ≥ 85% (17/20) |

## Đầu vào cần có

- Style Bible + danh sách G-##

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
ĐÓNG KHOẢNG TRỐNG G-##

Với từng khoảng trống tôi chọn (ví dụ: G-01 nghe audio/loại giọng; G-02 đặc tả caption: font, cỡ, độ dày viền; G-03 tỷ lệ đầu/thân nhân vật):
1. Đề xuất phương pháp đo + công cụ + chi phí CPU; HỎI tôi trước khi cài/tải.
2. Đo trên toàn bộ {{N_VIDEOS}} video (hoặc nêu rõ mẫu), ghi n/N và phân bố.
3. Chỉ khi đạt ngưỡng {{CORE_THRESHOLD}} mới đề xuất thăng cấp rule; viết đề xuất thay đổi Style Bible (phiên bản mới V1.x, KHÔNG ghi đè V1), kèm finding ID mới.
4. Chạy bộ kiểm tra truy xuất và (nếu đã có Skill) chạy lại validator liên quan.
Đầu ra: báo cáo đo + đề xuất thay đổi. Dừng và hỏi tôi duyệt.
````

## Đầu ra

- báo cáo đo
- đề xuất Style Bible V1.x

## Tiêu chí hoàn thành

- [ ] không sửa V1
- [ ] có finding ID mới
- [ ] có ngưỡng và n/N

## Lỗi thường gặp (đã trải qua)

- Thăng cấp rule vì "có vẻ đúng"

## Chuyển bước

Chỉ sang `B05` khi tôi yêu cầu.
