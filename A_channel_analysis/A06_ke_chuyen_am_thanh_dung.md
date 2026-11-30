# A06 — Kể chuyện, âm thanh & dựng

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A05  ·  **Sau đó:** A07

**Mục tiêu.** Phân tích voice-over, nhạc/SFX, nhịp dựng, caption–giọng, cấu trúc kể chuyện, tích hợp hình–lời.

**Khi nào dùng.** Sau A05.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{ASR_MODEL}}` | Mô hình phiên âm (phải hỏi trước khi tải) | whisper.cpp ggml-base.en.bin (~142 MB) |
| `{{CONTENT_LANGUAGE}}` | Ngôn ngữ nội dung video | en |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- video + audio
- kết quả bước 1–4

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 5 — KỂ CHUYỆN, ÂM THANH VÀ DỰNG (đào sâu)

Yêu cầu của tôi là "nghe trực tiếp". Nếu bạn KHÔNG nghe được audio: nói rõ ngay, KHÔNG giả vờ nghe; thay bằng đo (ffmpeg volumedetect/ebur128/silencedetect, F0 nếu có công cụ) + phiên âm. Mọi nhận định cần "nghe" (giới tính, accent, cảm xúc, có/không nhạc nền, SFX, ambience) ghi UNVERIFIED trừ khi đo được.
Trước khi tải mô hình ASR ({{ASR_MODEL}}) phải hỏi tôi.
Phân tích và ghi vào analysis\step-05-storytelling-audio-editing\ (10 tệp):
05_voice_over_analysis.md (từ/s, ngắt nghỉ, âm lượng, F0 nhất quán), 05_music_sound_effects.md, 05_editing_pacing_analysis.md (vi mô/vĩ mô, giữ cảnh, cắt cứng vs hòa trộn), 05_caption_synchronization.md (độ phủ lời, nhịp nhóm, lệch caption–giọng), 05_storytelling_deep_analysis.md (hook, cấu trúc pha, tiết lộ, kết, curiosity gap), 05_audio_visual_integration.md (hình minh họa đúng lời, độ lệch), 05_av_timeline.csv (mỗi dòng một sự kiện; định nghĩa tập trường ở đầu tệp, ví dụ: video, t_start, t_end, loại sự kiện, câu/từ, pha, cỡ cảnh, caption, âm lượng...), 05_cross_video_comparison.md, 05_analysis_gaps.md, 05_execution_summary.md.
Quy tắc: định nghĩa rõ mỗi số đo (ví dụ "cắt cứng" là gì, "nhóm caption" là gì) vì định nghĩa khác nhau cho số khác nhau (đó là nguồn mâu thuẫn chính); {{CPU_POLICY}}. Dừng sau bước 5, không sang bước 6.
````

## Đầu ra

- analysis/step-05-storytelling-audio-editing/ (10 tệp)

## Tiêu chí hoàn thành

- [ ] không có nhận định "nghe" nào không có phép đo
- [ ] mỗi số đo có định nghĩa
- [ ] khoảng trống G-## liệt kê

## Lỗi thường gặp (đã trải qua)

- Giả vờ nghe và mô tả giọng
- Trộn hai định nghĩa "cắt cứng" rồi báo mâu thuẫn

## Chuyển bước

Chỉ sang `A07` khi tôi yêu cầu.
