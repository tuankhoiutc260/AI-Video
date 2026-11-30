# 00 — BIẾN DÙNG TRONG CÁC PROMPT

Điền giá trị trước khi dán prompt (hoặc đặt vào `tools/values.json` rồi dùng `tools/render_prompt.py`). Cột 3 là giá trị đã dùng trong dự án Rich Clips.

| Biến | Ý nghĩa | Giá trị mặc định / ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{CHANNEL_URL}}` | Kênh YouTube cần phân tích — ví dụ đã dùng: xem E_examples/E01 | <URL kênh> |
| `{{N_VIDEOS}}` | Số video mẫu | 20 |
| `{{SELECTION_CRITERIA}}` | Tiêu chí chọn video mẫu | Shorts có lượt xem cao nhất |
| `{{CONTENT_LANGUAGE}}` | Ngôn ngữ nội dung video | en |
| `{{REPORT_LANGUAGE}}` | Ngôn ngữ báo cáo (Rule ID, tên trường luôn bằng tiếng Anh) | vi |
| `{{PILOT_ANALYSIS_VIDEOS}}` | Video phân tích thử trước khi làm hàng loạt (đa dạng: dài/ngắn, cảnh sáng/tối, có/không nhân vật) | v01, v03, v09 |
| `{{CORE_THRESHOLD}}` | Ngưỡng một đặc điểm được coi là CORE (tỷ lệ video có bằng chứng ĐO ĐƯỢC/QUAN SÁT ĐƯỢC) | ≥ 85% (17/20) |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |
| `{{ASR_MODEL}}` | Mô hình phiên âm (phải hỏi trước khi tải) | whisper.cpp ggml-base.en.bin (~142 MB) |
| `{{SKILL_DIR}}` | Thư mục Skill Rich Clips (nếu có) để dùng công cụ | {{PROJECT_DIR}}\rich-clips-suite |
| `{{STYLE_BIBLE_PATH}}` | Style Bible đã chốt (đầu vào của các prompt nhóm B, C) | {{PROJECT_DIR}}\analysis\step-06-style-bible\06_style_bible_v1.md |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |
| `{{TOPIC}}` | Chủ đề video mới (nhóm C) | (điền) |
| `{{LEVEL}}` | Mức chủ đề: A đơn giản / B giải thích cơ chế / C kể chuyện phức tạp | A |
| `{{TARGET_DURATION}}` | Thời lượng mục tiêu (giây) | 54–67 (giải thích ngắn: 39–47) |
| `{{VOICE_CHOICE}}` | Cách tạo giọng — do NGƯỜI DÙNG chọn | Windows SAPI (giọng có sẵn) / người dùng thu / công cụ khác |
| `{{VISUAL_TOOLCHAIN}}` | Cách tạo hình — do NGƯỜI DÙNG chọn | dựng bằng mã (Python/PIL + ffmpeg) / người dùng cung cấp asset / chỉ lập kế hoạch |
| `{{APPROVAL_CADENCE}}` | Nhịp duyệt | 3 đợt mỗi pilot: (HA-01..03) (HA-04..06) (HA-07..09) |
| `{{REVISION_ID}}` | Mã revision đang mở | REV-001 |
