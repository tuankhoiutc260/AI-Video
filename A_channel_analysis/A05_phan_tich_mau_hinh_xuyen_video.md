# A05 — Phân tích mẫu hình xuyên video

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A04  ·  **Sau đó:** A06

**Mục tiêu.** Phân loại đặc điểm CORE/COMMON/OPTIONAL/OUTLIER theo tần suất.

**Khi nào dùng.** Sau A04.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CORE_THRESHOLD}}` | Ngưỡng một đặc điểm được coi là CORE (tỷ lệ video có bằng chứng ĐO ĐƯỢC/QUAN SÁT ĐƯỢC) | ≥ 85% (17/20) |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{N_VIDEOS}}` | Số video mẫu | 20 |

## Đầu vào cần có

- kết quả bước 3
- bước 1–2

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 4 — PHÂN TÍCH MẪU HÌNH XUYÊN VIDEO

Dùng kết quả bước 1–3 (không đọc lại video nếu không cần; nếu cần kiểm một điểm thì nêu rõ).
1. Lập bảng tần suất cho từng đặc điểm: bao nhiêu video có (n/{{N_VIDEOS}}), loại bằng chứng, danh sách video không có.
2. Phân loại theo quy tắc trong 02_EVIDENCE: CORE (ngưỡng {{CORE_THRESHOLD}}, bằng chứng OBSERVED/MEASURED), COMMON, OPTIONAL, OUTLIER/VIDEO-SPECIFIC. Phần INFERRED tách riêng.
3. Với mỗi OUTLIER: mô tả video nào, khác gì, có thể do bối cảnh nào (đánh dấu INFERRED).
4. Ghi các mâu thuẫn giữa bước (K-##) và khoảng trống (G-##).
KHÔNG viết hướng dẫn tạo video hay Style Bible ở bước này.
Đầu ra: 04_cross_video_pattern_analysis.md (+ dữ liệu phụ trong analysis\step-04-pattern-analysis\). Dừng và báo cáo.
````

## Đầu ra

- 04_cross_video_pattern_analysis.md

## Tiêu chí hoàn thành

- [ ] mỗi đặc điểm có n/N và lớp
- [ ] OUTLIER giải thích
- [ ] không có nội dung Skill/Style Bible

## Lỗi thường gặp (đã trải qua)

- Gộp suy luận vào CORE
- Làm tròn tần suất mà không ghi n/N

## Chuyển bước

Chỉ sang `A06` khi tôi yêu cầu.
