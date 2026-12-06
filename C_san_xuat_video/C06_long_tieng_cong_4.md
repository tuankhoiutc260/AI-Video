# C06 — Voice-over (Gate 4)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C05  ·  **Sau đó:** C07  ·  **Cổng chất lượng:** Gate 4

**Mục tiêu.** Đặc tả + tạo voice-over bằng công cụ người dùng đã chọn; đo; căn chỉnh từ.

**Khi nào dùng.** Sau HA-03.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{VOICE_CHOICE}}` | Cách tạo giọng — do NGƯỜI DÙNG chọn | Windows SAPI (giọng có sẵn) / người dùng thu / công cụ khác |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |
| `{{ASR_MODEL}}` | Mô hình phiên âm (phải hỏi trước khi tải) | whisper.cpp ggml-base.en.bin (~142 MB) |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- script đã duyệt

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
VOICE-OVER
Công cụ do tôi chọn: {{VOICE_CHOICE}}. Dò công cụ thật (env_check); không giả định. Hỏi trước khi tải mô hình ({{ASR_MODEL}}).
1. voice_spec: targets lấy từ registry (từ/s 3,4–4,2; ngắt nghỉ giữa câu ≲ 0,25 s; âm lượng TB −19…−16 dB, đỉnh ≤ −1,7 dB), sentence_beats, và danh sách "KHÔNG quy định" (giới tính, accent, cảm xúc, người/máy, nhạc, SFX, ambience).
2. Tạo audio: chọn tốc độ giọng bằng cách TỔNG HỢP THỬ rồi đo từ/s tổng (kể cả ngắt nghỉ) gần 3,8; từng câu một; cắt lặng đầu/cuối; ghép với ngắt nghỉ cố định (~0,17 s); chuẩn hóa âm lượng (gain + limiter) rồi ĐO LẠI trên tệp (volumedetect).
3. Căn chỉnh từ: ASR từng từ rồi khớp chuỗi với từ của script, nội suy từ không khớp (method asr_segments — ghi rõ KHÔNG phải forced alignment); không dùng sự kiện word-boundary của SAPI (không khớp audio).
4. Ghi quyền giọng pending cho tới khi tôi xác nhận.
5. AI không nghe được: gói HA-04 kèm ĐƯỜNG DẪN FILE AUDIO để tôi nghe + số đo + hạn chế cần chấp nhận (căn chỉnh ASR, quyền giọng).
````

## Đầu ra

- audio/vo.wav + từng câu
- voice_spec
- voice_alignment

## Tiêu chí hoàn thành

- [ ] số đo trên tệp thật
- [ ] nêu rõ phương pháp căn chỉnh
- [ ] không tuyên bố đã nghe

## Lỗi thường gặp (đã trải qua)

- Đặt tốc độ giọng theo cảm giác
- Tin sự kiện word-boundary của SAPI

## Chuyển bước

Chỉ sang `C07` khi tôi yêu cầu.
