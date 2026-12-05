# F08 — Xuất PNG và đưa nhân vật vào video

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [assets/export.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/export.html) · [scripts/export_png.py](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/scripts/export_png.py) · [C10](https://github.com/tuankhoiutc260/AI-Video/blob/master/C_video_production/C10_character_environment_planning.md)

**Mục tiêu.** Xuất ảnh nền trong suốt (toàn thân + từng đầu cảm xúc) để dựng video, và nối với quy trình C_video_production.

**Khi nào dùng.** Khi nhân vật đã duyệt và cần asset cho video.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{MOODS}}` | Cảm xúc cần xuất (bỏ trống = tất cả) | vui buon tuc_gian |
| `{{SCALE}}` | Độ phóng (px trên mỗi đơn vị) | 4 |

## Đầu vào cần có

- Nhân vật đã duyệt

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
XUẤT ASSET NHÂN VẬT
Trong {{CHAR_DIR}} có export.html (https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/assets/export.html) và scripts/export_png.py (https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/scripts/export_png.py).
- Xem thử một ảnh: http://localhost:8765/export.html?src=./characters.js&i=0&part=figure&scale={{SCALE}} (part=head&mood=vui cho đầu).
- Xuất hàng loạt: `python export_png.py --base http://localhost:8765 --out png --scale {{SCALE}} --moods {{MOODS}}` → `<ten>__toan_than.png`, `<ten>__<mood>.png`. Cần Playwright + Chromium: HỎI TÔI TRƯỚC KHI CÀI.
Nối với quy trình video: ở bước C10 (character & environment planning) dùng skill này thay cho hình đầu trứng; design_spec ghi tên nhân vật, cấu hình, cảm xúc dùng cho từng beat; ở C14 (production asset) dùng PNG đã xuất. Mỗi asset ghi provenance = "round-head-characters (tự tạo)".
````

## Đầu ra

- Thư mục png/ (nền trong suốt)
- Ghi chú asset cho C10/C14

## Tiêu chí hoàn thành

- [ ] mỗi nhân vật có ảnh toàn thân + đủ cảm xúc cần
- [ ] nền trong suốt, cắt sát viền
- [ ] tên tệp không dấu

## Lỗi thường gặp (đã trải qua)

- Chưa chạy http.server → export trắng.
- Tự cài Playwright không hỏi.

## Chuyển bước

Quay lại `C10`/`C14` của quy trình video.
