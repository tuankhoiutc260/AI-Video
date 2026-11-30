# A03 — Trích khung hình thích ứng & phân tích thời gian

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A02  ·  **Sau đó:** A04

**Mục tiêu.** Trích khung hình theo nhiều mật độ (2/5/10/30 fps) có kiểm soát, không tạo khung giả.

**Khi nào dùng.** Sau A02.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |

## Đầu vào cần có

- videos/
- 01_1_preprocessing_validation.md

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 2 — TRÍCH KHUNG HÌNH VÀ PHÂN TÍCH THỜI GIAN

Mục tiêu: có kho khung hình đủ để phân tích cấu trúc hình ảnh và nhịp dựng, KHÔNG tạo/ngoại suy khung hình.
1. Lấy mẫu thích ứng theo mục đích:
   - 2 fps: cấu trúc toàn video;  - 5 fps: nhịp cảnh;  - 10 fps: chuyển động/chuyển cảnh;  - 30 fps: chỉ quanh các điểm nghi là cắt/chuyển cảnh/đổi caption (cửa sổ ngắn).
2. Cấu trúc thư mục: frames/vNN/<mật_độ>/..., kèm frames/manifest.csv (video, mật_độ, chỉ số khung, thời điểm giây, đường dẫn).
3. Phát hiện cảnh/chuyển cảnh (nêu thuật toán và ngưỡng), tách "cắt cứng 1 frame" khỏi "hòa trộn nhiều frame".
4. Báo cáo 02_frame_extraction_report.md: tham số, số khung từng video, thời gian chạy, lỗi, hạn chế (mẫu thưa có thể bỏ sót chuyển cảnh nhanh).
Ràng buộc: {{CPU_POLICY}} — chạy từng video một, ghi tiến độ; nếu một lệnh dự kiến > vài phút thì chạy nền. Dừng và báo cáo.
````

## Đầu ra

- frames/ + manifest.csv
- 02_frame_extraction_report.md

## Tiêu chí hoàn thành

- [ ] manifest khớp số tệp thật
- [ ] không có khung giả/nội suy
- [ ] ghi hạn chế lấy mẫu

## Lỗi thường gặp (đã trải qua)

- Trích 30 fps toàn bộ (quá nặng, vô ích)
- Không ghi manifest nên bước sau trích dẫn sai

## Chuyển bước

Chỉ sang `A04` khi tôi yêu cầu.
