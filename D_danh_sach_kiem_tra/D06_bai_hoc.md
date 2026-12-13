# D06 — BÀI HỌC CHỦ CHỐT TỪ TOÀN BỘ DỰ ÁN

1. **Bằng chứng trước, kết luận sau.** Mỗi nhận định gắn OBSERVED/MEASURED/INFERRED/UNVERIFIED; quy tắc chỉ "Verified" khi từ CORE có bằng chứng quan sát/đo.
2. **Định nghĩa là nguồn mâu thuẫn số một.** "Cắt cứng", "nhóm caption", "giữ cảnh" định nghĩa khác nhau cho số khác nhau — ghi định nghĩa, tách mâu thuẫn K-## thay vì chọn bên.
3. **Thành thật về giới hạn của AI.** Không nghe được audio, không đánh giá giọng, không đoán thông số; đo + UNVERIFIED. Khoảng trống G-## được liệt kê, không lấp bằng suy đoán.
4. **Mẫu thử trước, hàng loạt sau** (phân tích 3 video thử rồi mới 17 video còn lại; pilot A trước B, C).
5. **Kiểm tra bằng chương trình, không bằng lời.** Đếm, đọc lại, kiểm truy xuất, ca đột biến, chạy từ bản sao sạch.
6. **Không sửa bước cũ**; thay đổi = phiên bản mới; Rule ID bất biến; registry chứa số, schema không chứa số.
7. **Tải CPU & hỏi trước khi tải**: tuần tự, ưu tiên thấp; hỏi trước khi tải mô hình/công cụ.
8. **Kiến trúc không nên chép nguyên đề xuất ban đầu**: tách thu/tạo giọng khỏi đặc tả; timeline 2 lượt; tách tạo asset khỏi render; QA nhiều cổng; thiết kế nhân vật đứng sớm.
9. **Ước lượng provisional luôn lệch** (0,8–2,8 s ở 3 pilot): hiệu chuẩn bằng tổng hợp thử hoặc chờ audio; lập lại kế hoạch qua revision khi lệch > 0,5 s.
10. **Caption**: gắn nhóm đầu/cuối vào ranh giới câu; chọn ngưỡng nhóm để trung vị giữ đúng; văn bản = script.
11. **Căn chỉnh từ**: ASR từng từ + khớp chuỗi dùng được (độ khớp 0,97–0,98) nhưng không phải forced alignment → hạn chế phải được chấp nhận. Không dùng sự kiện word-boundary của SAPI.
12. **Phê duyệt gắn hash và phạm vi** (HA-05 → thiết kế; HA-06 → kế hoạch); artifact stale làm phê duyệt vô hiệu; không tự duyệt; im lặng ≠ đồng ý.
13. **Không render trước HA-06**; render dở thì xóa; QA chính thức sau HA-07.
14. **Gói duyệt phải có thứ để nghe/xem + cái AI không đánh giá được.**
15. **Windows/PowerShell có bẫy riêng** (heredoc, backtick, BOM, cp1252, ffmpeg escape) — xem 03_luu_y_moi_truong.
16. **Chủ đề tranh cãi**: kể kiểu truyền thuyết + nói rõ nghi ngờ; fact `sourced_unverified`, không `disputed`.
17. **Phản hồi "chi tiết không hợp lý / thiếu chiều sâu" nghĩa là lỗi vật lý và lớp cảnh, không phải ánh sáng**: kiểm va chạm của hạt (lá, bụi), DOF theo cú máy, tiền cảnh, màu nhân vật 2D qua tone mapping — xem `G_video_2d_trong_3d/G03`.
18. **Mọi thứ là hàm thuần của số khung + một tệp timeline dùng chung** cho mọi công cụ ⇒ render lại từng khung, resume được, không lệch giữa Three/Pixi/Babylon/âm thanh.
19. **Máy yếu là mặc định**: hai mức chất lượng, rào RAM, tiến độ ghi ra tệp, một luồng, ETA + lệnh theo dõi cho tác vụ dài — xem `G04`.
20. **Đường dẫn dài trên Windows là nguồn lỗi âm thầm** (esbuild ENOENT, `git clone`, Python `open`): dùng đường dẫn ngắn hoặc `core.longpaths`.
21. **Duyệt hình ảnh sớm, từng lớp:** nhân vật duyệt ngay khi tạo hình xong (HA-05N), khung cảnh duyệt trước khi ghép và render đủ khung (HA-05C). Lỗi thẩm mỹ phát hiện sau khi render đủ khung tốn gấp hàng chục lần thời gian sửa.
22. **Đạt kỹ thuật không phải là hay:** thử 3 giây đầu trước khi dựng cả video, bắt đầu bằng bản ngắn, đặt tiêu chí giữ chân trước khi đăng — xem `D07_hau_kiem_video_ngan_flop.md`.
23. **Chừa vùng giao diện nền tảng che:** chữ không sát mép, không nằm dưới nút và phần mô tả; kiểm bằng khung mẫu trước khi dựng.
24. **Mỗi cảnh một điểm nhìn, ít chữ, nhiều chi tiết hình:** quá sơ sài hay quá nhiều chữ đều bị chê.
25. **Nhân vật hài dễ thành đáng sợ:** tránh mắt mũi lệch và răng lộ không đều; cho người làm kênh xem cận mặt sớm.
26. **Lời đọc tạo một lần, cắt theo dòng, đặt theo mốc thời gian:** chốt đơn vị đo và khán giả trước khi tạo, vì đổi chữ trên hình thì giọng cũ lệch.
