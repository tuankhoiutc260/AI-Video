# G00 — Video nhân vật 2D trong môi trường 3D: tổng quan và chọn công cụ

Nhóm G là bộ kỹ năng **dùng chung** để dựng một đoạn video dọc ngắn trong đó **nhân vật 2D gốc giữ nguyên là tấm ảnh phẳng** (không dựng lại thành 3D, không vẽ lại) đứng trong một cảnh 3D chi tiết. Nó không gắn với nhân vật hay cảnh cụ thể nào.

## Nguyên tắc bất biến
1. **Ảnh nhân vật gốc là chỉ-đọc.** Chỉ đổi vị trí, co giãn, xoay, chuyển biểu cảm, đổ bóng; không đổi hình dạng, màu, tỷ lệ, trang phục, nét vẽ. Màu nhân vật không được đi qua đường cong tone mapping (xem G03).
2. **Mọi thứ là hàm thuần của số khung hình.** Cùng khung ⇒ cùng ảnh. Nhờ đó render lại từng khung, tiếp tục sau khi bị ngắt, và các công cụ khác nhau dùng chung một "đồng hồ" (xem G02).
3. **Vật lý hợp lý trước, đẹp sau.** Người xem bắt lỗi "lá xuyên qua tàu" nhanh hơn bắt lỗi ánh sáng (xem G03).
4. **Máy yếu là mặc định.** Không giả định GPU rời, WebGPU hay RAM lớn; có chế độ `preview` rẻ và `final` đầy đủ (xem G04).

## Chọn đường nào
| Tiêu chí | Đường Blender (`bpy`, Eevee/Cycles) | Đường mã (Three.js + PixiJS + Babylon.js + Remotion + FFmpeg) |
|---|---|---|
| Chất lượng ánh sáng/vật liệu | cao, PBR, sương thể tích | tốt vừa, đủ cho video demo |
| Cần GPU mạnh | có, treo/TDR trên GPU yếu | không bắt buộc; chạy được bằng ANGLE/Edge |
| Thời gian 300 khung 1080×1920 | từ ~1 giờ (v nhẹ) đến nhiều giờ trên GPU yếu | khoảng 2 phút (final) trên i7-8565U, đã đo |
| Lặp nhanh (thử khung) | chậm | vài giây một khung thử |
| Khi nên dùng | máy mạnh, cần ảnh "điện ảnh" | máy yếu, cần lặp nhanh, cần mã dùng lại |

Mặc định: **đường mã**. Dùng Blender khi người dùng có GPU ≥ 8 GB VRAM và yêu cầu chất lượng cao hơn.

## Vai trò từng công cụ (đường mã)
| Công cụ | Làm gì | Vì sao |
|---|---|---|
| Three.js | cảnh 3D chính, ánh sáng, bóng, DOF | WebGL chạy khắp nơi |
| PixiJS | nhân vật 2D: chuyển biểu cảm, bật/nảy/lắc, tô bóng nội thất | giữ 2D đúng nghĩa, texture đưa vào Three |
| Babylon.js | module độc lập: khói/hơi nước bằng hệ hạt, xuất PNG trong suốt | hạt theo gradient, nổ theo sự kiện chính xác |
| Remotion | dàn timeline, chồng lớp, chuyển cảnh, xuất khung | điều khiển theo khung, `delayRender` |
| FFmpeg | mã hoá H.264 yuv420p + AAC | chuẩn phân phối |

Chỉ dùng Babylon khi nó **có lợi thật** (ở đây: khói). Đừng thêm công cụ cho đủ bộ.

## Bước tiếp
G01 (quy trình) → G02 (đồng hồ chung & kiến trúc) → G03 (vật lý, chiều sâu) → G04 (tài nguyên & máy yếu) → G05 (lỗi đã gặp). Mã mẫu: `ma_nguon_mau/`.
