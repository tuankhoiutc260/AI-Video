# G05 — Lỗi đã gặp và cách xử lý

| Triệu chứng | Nguyên nhân | Cách xử lý |
|---|---|---|
| `esbuild.exe ENOENT` khi `npm install` | đường dẫn >260 ký tự | cài `node_modules` ở thư mục ngắn, nối bằng junction |
| Remotion: "browserExecutable doesn't exist" | `\` bị nuốt trong chuỗi JS | dùng `/` |
| `renderMedia` + `imageSequence` + h264 báo lỗi | không hỗ trợ tổ hợp này | dùng `renderFrames` + FFmpeg |
| Tiến trình nền thoát mã 1, log rỗng | thư mục làm việc đã bị xoá | `cd` đường dẫn tuyệt đối, không xoá cwd |
| MP4 ra `yuvj420p` | dải màu full | `in_range=pc:out_range=tv,format=yuv420p` + `-color_range tv` |
| `PCFSoftShadowMap` không tồn tại (three ≥ 0.187) | đã bị gỡ | dùng `PCFShadowMap` |
| Nhân vật chuyển vàng/cam sai | tone mapping | mặt nạ alpha 0,5, pass cuối bỏ qua tone map (G03-C) |
| Rừng xa trông như đám mây be | billboard phẳng | cây thật mật độ giảm theo khoảng cách |
| Khói như bóng bay cứng | hạt cạnh sắc | texture mềm, mờ về 0 ở mép, nổ trong 8 khung |
| Hơi nước quá đặc | alpha cao | giảm alpha, ngắn tuổi thọ |
| Phía sau cửa sổ cabin thấy xuyên | không có vật chắn | thêm tấm tối chắn phía xa |
| Bụi cây che cú máy | đặt sai chỗ | dời, kiểm tia nhìn của camera với loại trừ cây |
| Lá xuyên thân tàu / mặt đất | hạt không có va chạm | G03-A |
| Cảnh phẳng, thiếu chiều sâu | không DOF, không tiền cảnh | G03-B |
| Lá gần camera trông như hình sao nét, giả | quá to, quá nét | thu nhỏ (~0,06 m) và để DOF nhoè |
| `git clone` lỗi "Filename too long" | đường dẫn kho sâu | `git -c core.longpaths=true` hoặc làm ở đường dẫn ngắn |
