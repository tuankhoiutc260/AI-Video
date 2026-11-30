# A07 — Ma trận hợp nhất bằng chứng

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A06  ·  **Sau đó:** A08

**Mục tiêu.** Gộp mọi phát hiện bước 1–5 thành một ma trận có ID, xử lý mâu thuẫn.

**Khi nào dùng.** Sau A06; trước khi viết Style Bible.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- toàn bộ tài liệu bước 1–5

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 6.1 — MA TRẬN HỢP NHẤT BẰNG CHỨNG

Trước khi làm: LIỆT KÊ các tệp nguồn bạn sẽ đọc (đường dẫn) và báo tệp nào thiếu. KHÔNG viết Style Bible. KHÔNG sửa tệp bước 1–5.
1. Với mỗi phát hiện: một dòng trong 06_evidence_matrix.csv: finding_id (F-###), nhóm, mô tả, lớp đề xuất (CORE/COMMON/OPTIONAL/OUTLIER/UNVERIFIED), loại bằng chứng, n/N, độ tin cậy, nguồn (tệp + mục), group_id (gộp bản trùng).
2. 06_evidence_conflicts.md: mỗi mâu thuẫn K-##: hai nguồn, hai kết quả, nguyên nhân khả dĩ (định nghĩa/phương pháp), xử lý mặc định đề xuất, ảnh hưởng.
3. 06_core_patterns.md: các đặc điểm CORE kèm bằng chứng.
4. 06_consolidation_summary.md: số liệu tổng, khoảng trống G-##, điểm cần tôi duyệt.
Kiểm tra: mọi finding có nguồn; không finding CORE nào chỉ dựa vào INFERRED. Dừng và báo cáo.
````

## Đầu ra

- analysis/step-06-style-bible/: 06_evidence_matrix.csv, 06_evidence_conflicts.md, 06_core_patterns.md, 06_consolidation_summary.md

## Tiêu chí hoàn thành

- [ ] mọi finding có ID + nguồn
- [ ] mâu thuẫn K-## có đề xuất xử lý
- [ ] chưa có Style Bible

## Lỗi thường gặp (đã trải qua)

- Đọc lướt không liệt kê nguồn
- Âm thầm chọn một bên khi có mâu thuẫn

## Chuyển bước

Chỉ sang `A08` khi tôi yêu cầu.
