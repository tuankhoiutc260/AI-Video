# B03 — Điều khiển thực thi & kiểm soát chất lượng

- **Nhóm:** Thiết kế và xây Skill (Bước 7–8.1)
- **Trước đó:** B02  ·  **Sau đó:** B04

**Mục tiêu.** Chế độ chạy, trạng thái, cổng chất lượng, phê duyệt, xử lý revision, nhất quán.

**Khi nào dùng.** Sau B02.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- tài liệu 07_*

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 7.3 — ĐIỀU KHIỂN THỰC THI

1. Execution modes: ANALYSIS, PLANNING, PRODUCTION, REVIEW, ITERATION (mỗi mode: module được chạy, được ghi gì, không được làm gì, điều kiện vào/ra).
2. Workflow state: NOT_STARTED, IN_PROGRESS, WAITING_FOR_INPUT, WAITING_FOR_APPROVAL, COMPLETED, FAILED, NEEDS_REVISION (chuyển trạng thái, trạng thái tổng hợp khi nhiều nhánh song song).
3. Quality gates 1–9: Topic, Story, Script, Voice-over, Timeline, Visual Plan, AV Integration, Render, Final QA. MỖI gate có điều kiện PASS, FAIL, PASS WITH LIMITATIONS (chính sách mức nghiêm trọng: Blocker luôn FAIL; Major cần người chấp nhận; Minor tự ghi; Unverified không ảnh hưởng).
4. Human approval: ma trận HA (cái gì, ai quyết định điều gì máy không thể, từ chối thì quay về đâu, khi nào hết hiệu lực).
5. Revision: xác định module gây lỗi (đi ngược upstream, validator trước), dữ liệu bị ảnh hưởng (bao đóng phụ thuộc, mức phần tử), KHÔNG chạy lại module không liên quan, tạo revision mới, kiểm tra lại phụ thuộc (validator trước, sinh lại sau; carry-forward khi vẫn hợp lệ).
6. Consistency: nhân vật, môi trường, voice–script, caption–narration, hình–lời, Style Bible (ghim hash phiên bản).
7. Đầu vào thiếu: phân loại BLOCKING / DEFAULTABLE / DEGRADE và giao thức hỏi.
Đầu ra: 07_execution_control.md, 07_quality_gates.md, 07_approval_matrix.md, 07_revision_strategy.md (+ schema gate_result, job_state, approval_record, revision_record, đã kiểm ví dụ dương/âm).
Tiêu chí hoàn thành Step 7: không phải đoán — module nào làm gì, nhận/trả gì, khi nào chạy, khi nào cần duyệt, khi nào dừng, lỗi xử lý ra sao. Dừng và báo cáo.
````

## Đầu ra

- 4 tài liệu 07_* + 4 schema

## Tiêu chí hoàn thành

- [ ] mỗi gate có PASS/FAIL/PWL
- [ ] ma trận duyệt đủ 9 điểm
- [ ] có quy trình revision tối thiểu

## Lỗi thường gặp (đã trải qua)

- Cho phép PWL với Blocker
- Phê duyệt chỉ gắn id mà không gắn hash

## Chuyển bước

Chỉ sang `B04` khi tôi yêu cầu.
