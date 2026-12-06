# D01 — PREFLIGHT (trước khi bắt đầu một dự án/video)

- [ ] Dán `00_nen_tang/01_luat_chu_dao.md` vào đầu phiên (hoặc vào `CLAUDE.md`).
- [ ] Điền `00_nen_tang/00_bien_so.md` (ít nhất: PROJECT_DIR, CHANNEL_URL hoặc TOPIC, CONTENT_LANGUAGE).
- [ ] Dò công cụ THẬT, không giả định: `python --version`, gói cần thiết (`jsonschema`, `Pillow`, `numpy`…), `ffmpeg -version`, `ffprobe -version`, `yt-dlp` (nhóm A), TTS (nhóm C), mô hình ASR (hỏi trước khi tải).
- [ ] Dung lượng đĩa đủ (video mẫu + khung hình + render); thư mục dự án ghi được.
- [ ] Chính sách tải CPU đã nói rõ (tuần tự, ưu tiên thấp).
- [ ] Nhóm B/C: Style Bible + registry đã có và đúng phiên bản; Skill (nếu dùng) chạy được `python tests/run_tests.py`.
- [ ] Nhóm C: người dùng đã duyệt chủ đề, giọng, cách tạo hình, nhịp duyệt (C00). Chưa duyệt → chưa sản xuất.
- [ ] Biết điểm dừng: mỗi prompt kết thúc bằng báo cáo + dừng.
