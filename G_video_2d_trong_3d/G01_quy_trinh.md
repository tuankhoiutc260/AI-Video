# G01 — Quy trình làm một video 2D-trong-3D

## 0. Chuẩn bị (hỏi trước khi cài/tải)
- Kiểm tra: Node, ffmpeg, trình duyệt Chromium/Edge, RAM trống, tên GPU (`Get-CimInstance Win32_VideoController`).
- **Chưa có gì thì hỏi người dùng trước khi cài hoặc tải** (Blender, ffmpeg, bộ asset CC0).
- Tìm thư mục asset sẵn có để **tái sử dụng**; không ghi đè bản gốc.

## 1. Chốt thông số vào một tệp cấu hình trung tâm
Kích thước, fps, số khung, ánh sáng (độ cao/phương vị mặt trời), sương, phơi sáng, các cú máy (vị trí đầu/cuối, mục tiêu, fov, rung, độ mờ DOF), dòng biểu cảm nhân vật, đường dẫn đầu ra, hai mức chất lượng `preview` / `final`. Mẫu: `ma_nguon_mau/config/scene.config.js`.

## 1b. Duyệt nhân vật trước khi dùng (HA-05N)
Tạo hình xong ⇒ gói duyệt nhân vật (bảng mọi biểu cảm, cỡ 1× và 0,5×, PNG kèm hash) ⇒ chờ `approved` rồi mới xuất PNG vào `assets/characters/`. Chi tiết: `00_nen_tang/04_giao_thuc_phe_duyet.md`.

## 2. Dựng khung thử trước, duyệt, rồi mới render cả video
1. Render 4 khung đại diện (mỗi cú máy một khung) ở `preview`, scale 0,5:
   `node scripts/still.mjs --frames 30,110,185,270 --quality preview --scale 0.5 --smoke 1`
2. Ghép thành một ảnh liền (`ffmpeg ... hstack=4`) và xem.
3. Sửa, lặp lại đến khi ổn; mỗi vòng chỉ vài chục giây.
3b. **Duyệt khung cảnh (HA-05C):** gửi contact sheet các cú máy, khung cảnh trống, khung có nhân vật + phụ đề, thời gian một khung. **Chưa có `approved` thì không chạy `render.mjs` đủ khung.**
4. Render `final` đủ 300 khung: `node scripts/render.mjs --quality final --smoke 1` → tự mã hoá MP4 khi chạy đủ dải.

## 3. Với tác vụ dài: báo ETA và lệnh theo dõi
Báo thời gian ước tính ngay khi khởi chạy kèm một lệnh PowerShell đọc `render/progress.json`. Ước tính = thời gian một khung (đo ở khung thử) × số khung + thời gian dựng cảnh.

## 4. Xác minh đầu ra thật
`ffprobe`: h264, yuv420p, 1080×1920, 30 fps, 300 khung, 10,0 s, có luồng AAC. Xem một contact sheet 4 khung từ chính file MP4 (không chỉ từ khung rời).

## 5. Vòng phản hồi
Phản hồi kiểu "chi tiết không hợp lý / thiếu chiều sâu" ⇒ đi thẳng vào danh sách kiểm G03, không đoán.
