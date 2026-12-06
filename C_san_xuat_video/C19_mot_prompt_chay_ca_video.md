# C19 — Một prompt chạy cả video

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C00  ·  **Sau đó:** —

**Mục tiêu.** Prompt tổng để điều phối toàn bộ C00–C17 với Skill, dừng ở từng điểm duyệt.

**Khi nào dùng.** Khi đã có Skill và muốn làm video mới nhanh.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{TOPIC}}` | Chủ đề video mới (nhóm C) | (điền) |
| `{{LEVEL}}` | Mức chủ đề: A đơn giản / B giải thích cơ chế / C kể chuyện phức tạp | A |
| `{{TARGET_DURATION}}` | Thời lượng mục tiêu (giây) | 54–67 (giải thích ngắn: 39–47) |
| `{{VOICE_CHOICE}}` | Cách tạo giọng — do NGƯỜI DÙNG chọn | Windows SAPI (giọng có sẵn) / người dùng thu / công cụ khác |
| `{{VISUAL_TOOLCHAIN}}` | Cách tạo hình — do NGƯỜI DÙNG chọn | dựng bằng mã (Python/PIL + ffmpeg) / người dùng cung cấp asset / chỉ lập kế hoạch |
| `{{APPROVAL_CADENCE}}` | Nhịp duyệt | 3 đợt mỗi pilot: (HA-01..03) (HA-04..06) (HA-07..09) |
| `{{SKILL_DIR}}` | Thư mục Skill video (bộ công cụ tuỳ chọn) (nếu có) để dùng công cụ | {{PROJECT_DIR}}\bo-cong-cu-video |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) | <đường dẫn thư mục dự án> |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- Skill video (bộ công cụ tuỳ chọn)
- chủ đề đã duyệt

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
Hãy dùng Skill video (bộ công cụ tuỳ chọn) ({{SKILL_DIR}}) để tạo video mới.
Chủ đề: {{TOPIC}} (mức {{LEVEL}}); thời lượng {{TARGET_DURATION}}; giọng: {{VOICE_CHOICE}}; hình: {{VISUAL_TOOLCHAIN}}; nhịp duyệt: {{APPROVAL_CADENCE}}.
Cách làm: đọc SKILL.md và workflow/orchestration.md; chạy env_check; init job {{JOB_ID}} ở thư mục {{PROJECT_DIR}}\pilots; làm lần lượt C01→C16 (modules/Mxx_*.md); mỗi artifact nộp qua rc_cli submit kèm --decisions (Rule ID); chạy gate; DỪNG ở mỗi gói duyệt, nộp gói theo C18 và CHỜ tôi trả lời; chỉ ghi approve sau câu trả lời của tôi. Không render trước HA-06; QA chính thức sau HA-07; lỗi → revision (C17). Tuân thủ 01_luat_chu_dao. Cuối cùng viết báo cáo: đã làm / chưa làm / chưa kiểm / hạn chế / việc tiếp theo.
````

## Đầu ra

- video + báo cáo

## Tiêu chí hoàn thành

- [ ] mọi HA có quyết định của tôi
- [ ] trace không lỗi

## Lỗi thường gặp (đã trải qua)

- Cho AI tự duyệt để chạy liền một mạch

## Chuyển bước

Kết thúc chuỗi (hoặc quay lại bước phù hợp).
