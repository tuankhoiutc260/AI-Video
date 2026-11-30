# A04 — Phân tích hình ảnh sâu (thử 3 video rồi mở rộng)

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A03  ·  **Sau đó:** A05

**Mục tiêu.** Mô tả phong cách hình ảnh có bằng chứng: nhân vật, môi trường, camera, màu, caption.

**Khi nào dùng.** Sau A03.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PILOT_ANALYSIS_VIDEOS}}` | Video phân tích thử trước khi làm hàng loạt (đa dạng: dài/ngắn, cảnh sáng/tối, có/không nhân vật) | v01, v03, v09 |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |

## Đầu vào cần có

- frames/
- manifest.csv

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 3 — PHÂN TÍCH HÌNH ẢNH SÂU

Quy trình: (a) phân tích thử {{PILOT_ANALYSIS_VIDEOS}} → báo tôi xem phương pháp có ổn không; (b) sau khi tôi đồng ý mới phân tích các video còn lại.
Với mỗi video, mô tả (mỗi nhận định gắn nhãn OBSERVED/MEASURED/INFERRED/UNVERIFIED + khung hình dẫn chứng dạng vNN fNNNN):
- Nhân vật: hình dạng, viền, tỷ lệ (ước lượng, không khẳng định số), mặt/biểu cảm, trang phục, cách phân biệt vai trò.
- Môi trường: mức hoàn thiện (2D/3D/stylized...), số lớp không gian, kỹ thuật tạo chiều sâu, bảng màu, ánh sáng.
- Camera: cỡ cảnh, chuyển động (mô tả hiệu ứng nhìn thấy, không dùng thuật ngữ máy quay nếu không chắc), chuyển cảnh.
- Caption: có/không, vị trí, kiểu, số từ mỗi lần hiện, tần suất đổi (đo bằng OCR/khung nếu có).
- Chữ trong cảnh, đồ họa phủ.
Đầu ra trong analysis\step-03-visual-analysis\: 03_pilot_analysis.md, 03_video_visual_profiles.md, 03_cross_video_comparison.md, 03_visual_evidence.csv (mỗi dòng một bằng chứng: id, video, khung, nhãn, mô tả), 03_analysis_gaps.md, 03_execution_summary.md.
Quy tắc: không suy từ một khung sang cả video nếu chưa kiểm khung khác; ghi khoảng trống (G-##); {{CPU_POLICY}}. Dừng và báo cáo.
````

## Đầu ra

- analysis/step-03-visual-analysis/ (6 tệp)

## Tiêu chí hoàn thành

- [ ] mọi nhận định có nhãn + dẫn chứng
- [ ] khoảng trống ghi rõ
- [ ] đã có xác nhận của tôi sau bước thử

## Lỗi thường gặp (đã trải qua)

- Mô tả "cảm giác" không dẫn chứng
- Khẳng định số tỷ lệ cơ thể từ vài khung

## Chuyển bước

Chỉ sang `A05` khi tôi yêu cầu.
