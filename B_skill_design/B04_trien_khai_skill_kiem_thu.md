# B04 — Triển khai Skill & kiểm thử

- **Nhóm:** Thiết kế và xây Skill (Bước 7–8.1)
- **Trước đó:** B03  ·  **Sau đó:** C00

**Mục tiêu.** Biến kiến trúc thành Skill chạy được, có test, có truy xuất.

**Khi nào dùng.** Sau B03.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{SKILL_DIR}}` | Thư mục Skill Rich Clips (nếu có) để dùng công cụ | {{PROJECT_DIR}}\rich-clips-suite |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |

## Đầu vào cần có

- toàn bộ bước 6 và 7

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 8.1 — TRIỂN KHAI AI SKILL

1. Kiểm tra môi trường THẬT (không giả định): nền tảng chạy Skill, cấu trúc thư mục, công cụ (python, gói, ffmpeg/ffprobe, TTS, mô hình), đọc/ghi tệp, khả năng gọi công cụ sản xuất video, dependency. Báo bảng "có/không".
2. Cấu trúc Skill, TÁCH hướng dẫn khỏi dữ liệu: SKILL.md; hướng dẫn từng module; registry (rule + tham số + finding ID); references (Style Bible); schemas/templates/examples; qa; config (DAG, gate, phê duyệt, mã lỗi); scripts (CLI, orchestrator, validators); tests.
3. Triển khai từng module theo dependency map; mỗi module có: mục tiêu, input, output, quy trình, validation, error handling, ví dụ.
4. Orchestration: truyền dữ liệu đúng hợp đồng; kho artifact bất biến (version + hash); mode guard; khóa sau duyệt; stale; gate; phê duyệt gắn hash; revision.
5. Kiểm thử độc lập TRƯỚC khi chạy cả workflow: input hợp lệ, input thiếu, input sai định dạng, output đúng schema, lỗi dependency; ca đột biến (cố ý vi phạm từng Verified Rule); chạy từ bản sao sạch (không phụ thuộc dữ liệu dự án).
6. Truy xuất: quyết định phong cách → Rule ID → finding ID → nguồn; quyết định thiếu Rule ID bị từ chối.
7. Chạy workflow tối thiểu từ topic đến production plan; báo cáo 08_implementation_report.md (kèm khác biệt so với thiết kế, lỗi đã gặp/sửa, giới hạn, việc chưa làm).
Không phụ thuộc việc đọc lại video nguồn trong mỗi lần chạy. Dừng và báo cáo.
````

## Đầu ra

- Skill hoàn chỉnh
- 08_implementation_report.md

## Tiêu chí hoàn thành

- [ ] test đạt
- [ ] workflow tối thiểu chạy
- [ ] truy xuất đạt
- [ ] chạy được từ bản sao sạch

## Lỗi thường gặp (đã trải qua)

- Viết code trước khi dò công cụ
- Thiếu ca test cho input thiếu/sai định dạng
- Không ghi khác biệt so với thiết kế

## Chuyển bước

Chỉ sang `C00` khi tôi yêu cầu.
