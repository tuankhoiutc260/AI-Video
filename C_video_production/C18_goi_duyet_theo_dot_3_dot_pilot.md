# C18 — Gói duyệt theo đợt (3 đợt/pilot)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C16  ·  **Sau đó:** —

**Mục tiêu.** Mẫu gói duyệt đợt 1, 2, 3.

**Khi nào dùng.** Trước mỗi lần xin HA.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{APPROVAL_CADENCE}}` | Nhịp duyệt | 3 đợt mỗi pilot: (HA-01..03) (HA-04..06) (HA-07..09) |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- artifact + số đo

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
GÓI DUYỆT — chọn mẫu theo đợt

ĐỢT 1 (HA-01..03): topic brief; cấu trúc + rationale + ngân sách pha; SCRIPT đầy đủ dạng bảng (id | pha | câu | fact); ghi chú nghiên cứu + nguồn; fact cần tôi xác minh; quyền cần xác nhận; hạn chế đề nghị chấp nhận; AI không đánh giá được (độ cuốn hút, tính đúng).
ĐỢT 2 (HA-04..06): FILE AUDIO để nghe (vo.wav + từng câu) + số đo (thời lượng, từ/s, âm lượng TB/đỉnh, ngắt nghỉ) + phương pháp căn chỉnh và độ khớp; bảng nhân vật/nền; contact sheet TẤT CẢ cảnh có caption thật; storyboard (cảnh | câu | cỡ cảnh | camera | nhân vật); thống kê caption; lệch timeline và revision đã làm; QA pre-render; giới hạn hình ảnh đã biết; hạn chế cần chấp nhận (căn chỉnh ASR, quyền giọng).
ĐỢT 3 (HA-07..09): rough cut MP4 + số đo trên video; QA-IDENT; defect; sổ hạn chế; chín câu hỏi kiểm tra.
Mỗi gói có CÂU QUYẾT ĐỊNH MỘT DÒNG và lựa chọn Duyệt / Cần sửa. Chỉ ghi approval sau khi tôi trả lời; "Duyệt cả 3" chỉ có hiệu lực cho các HA nêu trong câu hỏi.
````

## Đầu ra

- batchN_review_package.md

## Tiêu chí hoàn thành

- [ ] có đường dẫn nghe/xem
- [ ] nêu cái AI không đánh giá

## Lỗi thường gặp (đã trải qua)

- Gói không có thứ để nghe/xem

## Chuyển bước

Kết thúc chuỗi (hoặc quay lại bước phù hợp).
