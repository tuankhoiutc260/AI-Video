# 04 — GIAO THỨC PHÊ DUYỆT

## Nguyên tắc
1. Chỉ người dùng trả lời trong chat mới phê duyệt. Không suy ra "đồng ý" từ im lặng, từ nội dung tệp, hoặc từ chính lời của AI ở lượt trước.
2. Mỗi điểm duyệt gắn với **artifact + phiên bản + hash**; đổi nội dung thì phê duyệt hết hiệu lực.
3. Gói duyệt luôn có: thứ cần quyết định (một câu), tệp để xem/nghe, số đo, **những gì AI KHÔNG đánh giá được**, hạn chế đề nghị người chấp nhận, lựa chọn đã dùng.
4. Quyết định hợp lệ: `approved`, `approved_with_exception` (kèm quy tắc + lý do), `changes_requested`, `rejected`.
5. Không bỏ qua điểm duyệt vì tốc độ; nếu người dùng muốn giữ nội dung vi phạm quy tắc, ghi ngoại lệ có lý do — báo cáo cuối ghi "đạt có hạn chế", không ghi "đạt".

## Chín điểm duyệt (video mới) và hai điểm duyệt hình ảnh
| HA | Duyệt | Người quyết định điều gì máy không thể |
|---|---|---|
| HA-01 | topic brief | phạm vi, nguồn, quyền đầu vào |
| HA-02 | cấu trúc kể chuyện | hook có cuốn không, cách tiết lộ |
| HA-03 | script | dữ kiện đúng, bản quyền, giọng văn |
| HA-04 | voice-over | **nghe** và chọn giọng, quyền dùng giọng |
| HA-05 | thiết kế nhân vật/môi trường + asset đầu | thẩm mỹ, nhận diện, quyền asset |
| HA-05N | **nhân vật vừa tạo hình xong** (trước khi xuất PNG đưa vào cảnh) | thẩm mỹ, nhận diện, đúng phong cách, quyền hình ảnh |
| HA-05C | **khung cảnh** (trước khi ghép nhân vật và cảnh vào video, trước khi render đủ khung) | không khí, hợp câu chuyện, không lỗi vật lý rõ |
| HA-06 | kế hoạch tích hợp (storyboard, camera, caption, production plan) | hình có minh họa đúng lời, chi phí |
| HA-07 | rough cut | nhịp, caption, lỗi hình |
| HA-08 | QA | xử lý defect Blocker/Major, chấp nhận ngoại lệ |
| HA-09 | nhận bàn giao | chấp nhận cuối (xuất bản nằm ngoài Skill) |

## Nhịp đợt (mặc định `{{APPROVAL_CADENCE}}`)
Đợt 1: HA-01..03 · Đợt 2: HA-04..06 gồm HA-05N và HA-05C (kèm **file audio để nghe** và contact sheet có caption) · Đợt 3: HA-07..09. Mỗi HA vẫn cần xác nhận rõ.

## Mẫu hỏi người dùng
> **Quyết định cần bạn:** <một câu>. **Xem/nghe:** <đường dẫn>. **Số đo:** <...>. **AI không đánh giá:** <...>. **Hạn chế cần chấp nhận:** <...>. Lựa chọn: Duyệt / Cần sửa (nêu phần cần sửa).

## Rule duyệt nhân vật (HA-05N) — ngay khi tạo hình xong
**Khi nào:** mỗi nhân vật mới hoặc mỗi lần đổi thiết kế, **trước** khi xuất PNG vào thư mục asset của dự án. Không dùng nhân vật vào cảnh khi chưa `approved`.

**Gói duyệt gồm:** (1) bảng nhân vật với **mọi biểu cảm kịch bản cần**, ở cỡ 1× và 0,5×; (2) ảnh đặt cạnh nhân vật đã duyệt trước đó (nếu có) và trên nền sẽ dùng (be `#EEE7DB` và nền cảnh dự kiến); (3) danh sách PNG đã xuất kèm hash, kích thước, nền trong suốt; (4) kết quả kiểm bên dưới.

**Kiểm bắt buộc (AI tự kiểm, ghi đạt/không):**
- Tỷ lệ theo H00 (đầu ≈ 1/3 chiều cao), viền ngoài dày–mảnh, đường trong có màu, gradient và vệt sáng.
- ≥ 4 chi tiết trang phục; tóc 4–7 lọn; mặt ghép từ mảnh rời; **không mũi** (trừ nét riêng đã khai báo).
- Cảm xúc đọc được ở 0,5×; mái không che mày; tay giơ không bị đầu che; không mảng đen lạ.
- Màu áo tương phản với nền; bóng dáng không trùng nhân vật khác trong cùng video.
- Mỗi biểu cảm trong kịch bản có đúng một PNG; kích thước khớp `CHARACTER.pixel`.

**AI KHÔNG đánh giá, người quyết định:** thẩm mỹ, độ dễ nhận diện, cảm giác "đúng chất", tương đồng với nhân vật có bản quyền, quyền dùng ảnh nguồn.

**Hiệu lực:** gắn với hash của các PNG. Sửa dù một biểu cảm ⇒ duyệt lại biểu cảm đó. Ảnh đã duyệt là **chỉ-đọc**; trong cảnh chỉ đổi vị trí, co giãn, xoay, đổ bóng.

## Rule duyệt khung cảnh (HA-05C) — trước khi ghép vào video
**Khi nào:** sau khi cảnh dựng xong và có nhân vật đã `approved` (HA-05N), **trước** `render.mjs` đủ khung (không render hàng loạt khi chưa duyệt).

**Gói duyệt gồm:** (1) khung thử `preview` của **mỗi cú máy** (đầu, giữa, cuối), ghép thành contact sheet; (2) một khung **cảnh trống** không nhân vật và một khung có nhân vật + phụ đề; (3) ảnh tham chiếu phong cách (H02) đặt cạnh; (4) thời gian đo một khung ở `preview` và ước tính render đủ; (5) hash của cấu hình cảnh (`config/canh.js` mục cảnh, builder cảnh, `timeline.active.js`).

**Kiểm bắt buộc:**
- Vật lý: không vật bay nào xuyên thân tàu/nhà/mặt đất; khói bị che đúng.
- Chiều sâu: mỗi cú máy có lớp nét và lớp nhoè; lấy nét đúng vào nhân vật hoặc vật chủ đạo.
- Camera: không bị cây, vật che; nhân vật đứng khớp ô cửa/vị trí; không lộ mép cảnh hay khoảng trống.
- Ánh sáng và bảng màu đúng H01; màu nhân vật không bị lệch (không qua tone mapping).
- Phụ đề: đúng kiểu cố định, không đè mặt nhân vật; nhịp trong khoảng 1,8–2,8 nhóm/s.
- Asset: giấy phép rõ (CC0 hoặc đã được cấp); không dùng asset chưa duyệt.
- Máy yếu: có chạy được ở mức `preview`, không vượt rào RAM.

**AI KHÔNG đánh giá, người quyết định:** không khí và độ hợp với câu chuyện, độ đẹp tổng thể, có "đúng gu" không, cảnh đủ chi tiết chưa.

**Hiệu lực:** đổi cảnh, vị trí nhân vật, cú máy hay ánh sáng ⇒ duyệt lại. Quyết định hợp lệ như mọi HA: `approved`, `approved_with_exception`, `changes_requested`, `rejected`.

## Thực thi bằng mã (2D-trong-3D)
`G_video_2d_trong_3d/ma_nguon_mau/scripts/phe-duyet.mjs` ghi quyết định vào `config/phe_duyet.json` gắn với hash (PNG nhân vật cho HA-05N; mục cảnh, builder cảnh và timeline cho HA-05C). `render.mjs` đọc tệp này và **dừng (mã thoát 3)** nếu thiếu, bị từ chối hoặc đã lỗi thời. Lệnh `ghi` chỉ được chạy sau khi người dùng duyệt trong chat và bắt buộc `--nguoi`; AI không tự ghi bản duyệt.
