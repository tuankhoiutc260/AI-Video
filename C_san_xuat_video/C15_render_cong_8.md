# C15 — Render (Gate 8)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C14  ·  **Sau đó:** C16  ·  **Cổng chất lượng:** Gate 8

**Mục tiêu.** Ráp cảnh, hoạt hình, audio, caption và xuất video.

**Khi nào dùng.** CHỈ sau HA-06 hiệu lực.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- av_map
- asset_manifest đã duyệt
- voice_alignment
- caption_timeline

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
RENDER
Điều kiện: GATE-7 hiệu lực (HA-06); asset approved + cleared. KHÔNG render sớm hơn.
1. Dựng cảnh theo timeline THẬT; cross-dissolve đã khai báo; caption burn-in; audio đã chuẩn hóa.
2. Encode: 1080x1920, 30 fps CFR, AAC stereo 44,1 kHz (ffmpeg libx264, -fps_mode cfr). Chạy ưu tiên thấp, tuần tự; ghi tiến độ; ước lượng ≈ 0,3 s/frame ở độ phân giải này.
3. Sau render: ffprobe + volumedetect trên TỆP; render_report; GATE-8 (định dạng, thời lượng ±1 frame, âm lượng, stage ok).
4. Nếu bị dừng giữa chừng: XÓA tệp dở, không nộp render_report.
5. Gói duyệt HA-07: đường dẫn rough cut + số đo; mục cần tôi xem (caption có bị cắt không, lỗi hình, nhịp).
````

## Đầu ra

- render/*.mp4
- render_report
- gate_result Gate 8

## Tiêu chí hoàn thành

- [ ] ffprobe đạt
- [ ] không có tệp dở

## Lỗi thường gặp (đã trải qua)

- Render trước khi duyệt kế hoạch
- Giữ tệp dở

## Chuyển bước

Chỉ sang `C16` khi tôi yêu cầu.
