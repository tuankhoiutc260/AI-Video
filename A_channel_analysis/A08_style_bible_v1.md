# A08 — Style Bible V1

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A07  ·  **Sau đó:** B01

**Mục tiêu.** Viết Style Bible có quy tắc truy xuất được, tách Verified / Flexible / Unverified.

**Khi nào dùng.** Sau A07 và sau khi tôi duyệt cách xử lý mâu thuẫn (có thể "Duyệt mặc định").

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- ma trận bước 6.1
- quyết định K-## của tôi

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 6.2 — STYLE BIBLE V1

Đầu vào: 06_evidence_matrix.csv + 06_evidence_conflicts.md + quyết định K-## của tôi (nếu tôi nói "Duyệt mặc định" thì dùng xử lý mặc định và ghi vào Nhật ký quyết định).
Cấu trúc 10 mục: 00 phạm vi + nhật ký quyết định; 01 nhận diện kênh; 02 nhân vật; 03 môi trường; 04 camera; 05 kể chuyện; 06 âm thanh; 07 caption; 08 dựng/nhịp; 09 tích hợp hình–lời; 10 danh sách kiểm (Verified / Flexible / Unverified).
Mỗi quy tắc là một "thẻ": Rule ID, lớp, loại bằng chứng, độ tin cậy, finding ID nguồn, phạm vi, giới hạn, hướng dẫn áp dụng, cách kiểm QA (đo được càng cụ thể càng tốt, có ngưỡng và nguồn ngưỡng).
Quy tắc nghiêm: Verified Rule chỉ từ CORE có bằng chứng OBSERVED/MEASURED; phần INFERRED loại khỏi quy tắc; Unverified ghi rõ "không dùng làm yêu cầu".
Đầu ra (analysis\step-06-style-bible\): 06_rich_clips_style_bible_v1.md, 06_visual_style_reference.md, 06_storytelling_reference.md, 06_audio_caption_reference.md, 06_production_qa_checklist.md, 06_style_bible_traceability.csv (rule → finding → nguồn), 06_style_bible_summary.md.
Kiểm tra tự động: mọi Rule ID trong tài liệu có trong traceability; mọi finding được dẫn có trong ma trận; không Verified Rule nào dẫn tới finding không-CORE. Dừng và báo cáo.
````

## Đầu ra

- 7 tệp Style Bible
- 06_style_bible_traceability.csv

## Tiêu chí hoàn thành

- [ ] đếm Verified/Flexible/Unverified
- [ ] kiểm tự động truy xuất đạt
- [ ] điểm cần tôi xác nhận được nêu

## Lỗi thường gặp (đã trải qua)

- Viết quy tắc không có ngưỡng đo
- Đưa giả thuyết vào Verified

## Chuyển bước

Chỉ sang `B01` khi tôi yêu cầu.
