# G03 — Vật lý hợp lý và chiều sâu (danh sách kiểm sau mỗi bản render)

Rút ra từ phản hồi thực: "lá rơi xuyên qua tàu", "có những khung và vùng không tạo được chiều sâu".

## A. Chống "xuyên vật thể"
Mọi hạt/vật bay (lá, bụi, tàn lửa) phải biết về cảnh:
1. **Mặt hạ cánh** (sân ga, mái, mặt đất): lá chạm bề mặt cao nhất nó đã vượt qua, rồi **đứng yên** tại vị trí lúc chạm, nằm phẳng và mờ dần trước khi chu kỳ lặp lại. Tính theo công thức đóng (không lưu trạng thái): `t_chạm = t − (độ_cao_mặt − y)/tốc_độ_rơi`, vị trí tại `t_chạm`.
2. **Vật rắn di chuyển** (đầu máy): đẩy lá sang một bên bằng độ đẩy giảm dần mượt theo khoảng cách (tránh nhảy vọt); lá phía trên mái trượt ra ngoài khi hạ xuống. Hướng đẩy dùng dấu liên tục của x cộng thiên lệch theo hạt để không đảo chiều đột ngột.
3. **Tường** (nhà ga, mép sân ga): kẹp toạ độ để lá trượt dọc tường, không chui vào.
4. **Không nằm dưới gầm** phương tiện (ẩn các lá đã hạ cánh trong hộp phương tiện).
Mẫu mã: xem hàm `update` của lá rơi trong dự án gốc; ý tưởng nằm ở đây vì phụ thuộc cảnh.

## B. Chiều sâu
| Biện pháp | Cách làm | Ghi chú |
|---|---|---|
| **DOF thật** theo cú máy | render cảnh vào render-target HalfFloat kèm DepthTexture; shader gộp mẫu (36 điểm, xoay ngẫu nhiên từng pixel) theo vòng nhoè CoC = `K·|z−lấy_nét|/z`; chiều nét = khoảng cách camera→mục tiêu | `ma_nguon_mau/src/three-engine/dof.js`; K khác nhau từng cú (rộng nhẹ, cận cảnh mạnh) |
| Không để nền sắc bleed vào tiền cảnh | điểm phía sau tâm chỉ lấn tối đa bán kính nhoè của tâm | chống quầng sáng |
| **Lá/vật tiền cảnh sát ống kính** | vài vật rất nhỏ gắn vào camera, trôi tất định; để DOF làm nhoè | quá to hoặc rõ nét trông giả: đã thử và phải thu nhỏ |
| Sương/khí quyển theo khoảng cách | FogExp2 + HDRI | giữ màu nền ấm, tách các lớp xa |
| Lớp tiền–trung–hậu cảnh | tiền cảnh cỏ/đá, trung cảnh phương tiện, hậu cảnh cây thật rồi mờ dần | không dùng billboard rừng phẳng: trông như đám mây |
| Chi tiết bề mặt | gân, đinh tán, tay vịn, đèn, bóng tiếp xúc dưới phương tiện | **chưa làm** trong lần này; còn là điểm yếu ở cảnh gần |

## C. Giữ màu nhân vật 2D khi đi qua hậu kỳ
Tone mapping (ACES) làm lệch màu ảnh gốc. Khi dựng DOF bằng render-target tự quản:
- đặt `renderer.toneMapping = NoToneMapping`, render cảnh ở dạng tuyến tính;
- billboard nhân vật ghi **alpha = 0,5** làm "mặt nạ", dùng `alphaTest` + không blend;
- pass cuối: `mix(ACES(màu), màu_thô, mặt_nạ)` rồi đổi sang sRGB.
Nhờ đó nhân vật (áo cam, da, tóc) giữ nguyên màu, phần cảnh vẫn có đường cong phim.

## D. Danh sách kiểm trước khi giao
- [ ] Không vật bay nào xuyên thân tàu/ga/đất (xem 3–4 khung bất kỳ + khung giữa đường).
- [ ] Mỗi cú máy có lớp nét và lớp nhoè rõ (tiền, trung, hậu).
- [ ] Nhân vật đúng màu so với ảnh gốc.
- [ ] Không vật nhỏ nào trông như "vết bẩn" trên mặt nhân vật (ví dụ lá lướt qua mặt): kiểm các khung nhân vật cận cảnh.
- [ ] Khói bị che đúng bởi thân tàu.
