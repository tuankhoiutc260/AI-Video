# H01 — Công thức phong cách bối cảnh: ga tàu mùa thu, đầu máy hơi nước

Một ga nhỏ ở vùng quê vào chiều muộn mùa thu: ấm, hơi sương, nhiều lá vàng–cam–đỏ, đầu máy xanh lục cổ có chi tiết vàng. Mọi giá trị dưới đây đã chạy thật (video 10 s, 9:16).

## 1. Hệ toạ độ
Tay phải, Y lên, mét. Đường ray dọc trục Z tại x = 0, mặt ray cao **0,3 m**. Đầu máy chạy về **+Z**. Camera ở phía **−X**; sân ga và nhà ga ở phía **+X**. Đầu máy: `z(t) = −7 + 0,5·t + 0,05·t²` (m, s).

## 2. Ánh sáng và khí quyển
| Thông số | Giá trị |
|---|---|
| Bầu trời | HDRI chiều muộn (xem H02), xoay để mặt trời của HDRI trùng hướng đèn |
| Mặt trời | độ cao **23°**, phương vị **215°** (đo từ +X về +Z), màu `#ffc58a`, cường độ 3,4; bóng bản đồ 2048, vùng ±38 m |
| Ánh bán cầu | nhẹ, bù vùng tối |
| Sương | FogExp2 màu `#d8c3a2`, mật độ **0,0105** |
| Phơi sáng | **0,8**, đường cong ACES; màu nhân vật 2D bỏ qua đường cong |
| Cổng lò lửa | điểm sáng `#ff8a3a`, nhấp nháy theo sin chồng |

Mặt trời **không** được ngược sáng với camera (đã đổi 305° → 215° vì ngược sáng làm mặt đầu máy tối).

## 3. Bảng màu
| Vật | Màu |
|---|---|
| Thân đầu máy | xanh lục sẫm `#1d4b37`, có vệt gỉ và muội |
| Hộp khói, ống khói | đen `#1b1b1f` |
| Viền, vòm, khung cửa | vàng đồng `#d4a233` (kim loại, bóng) |
| Bánh xe | `#26282c`, gỉ cam; vành thép `#a7adb3` |
| Thanh truyền | thép sáng |
| Gạch nhà ga | `#c9b09b`; đá lát `#a39b8c`; mái đá phiến `#7e8088` |
| Mái hiên sân ga | xanh `#2e5a47`; sắt `#2a4a3a`; kem `#d9cfae` |
| Vạch an toàn | vàng `#e0b33a` |
| Đèn ấm | `#ffcf86` |
| Lá | `#c9341a`, `#e08a24`, `#e8c040`, `#b04a1a`, `#d46a20` |

## 4. Kích thước chính (m)
- Nồi hơi đường kính 1,74, dài 6,2; hộp khói cao 1,15; ống khói đỉnh cao ≈ 4,6 so với ray.
- Cabin 2,4 × 2,8 × 2,3, mái 2,9 × 3,0; tender 2,3 × 2,0 × 4,4. Biển số "17" trên cabin; chữ tên trên tender.
- Bánh dẫn động bán kính **0,95**, 8 nan. Nhịp khói cứ **1,5 m** đường đi.
- Sân ga x 2,1–7,4, z 6–50, cao **1,0**. Nhà ga x 7,4–13,4, z 13–35, tường cao 3,8, mái đầu hồi cao thêm 2,6. Mái hiên sân ga cao ≈ 3,85 so với mặt sân, nghiêng nhẹ.

## 5. Thực vật và mặt đất (bản `final`)
| Thành phần | Giá trị |
|---|---|
| Cây | 14 cây chủ chốt + rừng ~230 cây, mật độ giảm theo khoảng cách; 5 loài: `broad` (lá phong), `oak` (vàng), `birch` (vỏ nhạt), `rustoak` (đỏ gỉ), `fir` (thông) |
| Cấu trúc cây | thân + cành là ống có vân vỏ CC0, tán là thẻ lá có alpha dạng instance |
| Cỏ | **26 000** bụi 5 lá, lắc theo gió trong vertex shader |
| Lá dưới đất | 7000 |
| Lá rơi | 500, công thức đóng theo khung, có va chạm (G03-A) |
| Đá, gốc, khúc gỗ, bụi cây | rải quanh nền; không đặt trong hành lang đường ray, nhà ga hay tia nhìn cú máy S1 |
| Đất | mặt phẳng nhấp nhô, vân đất lá + sỏi ba-lát dưới ray, tà vẹt instance |

## 6. Bốn cú máy (video dọc 1080×1920, 30 fps, 300 khung)
| Cú | Khung | Vị trí đầu → cuối | Mục tiêu | fov | DOF K | Rung |
|---|---|---|---|---|---|---|
| S1 toàn cảnh | 0–74 | thế giới (−13,5; 2,2; −22) → (−9,5; 2,5; −15) | cabin → xa dần | 58 → 40 | 12 | 0,012 |
| S2 bánh xe | 75–149 | (−7,6; 1,0; −4,4) → (−7,0; 1,1; −2,4) | bánh dẫn động | 50 → 48 | 30 | 0,02 |
| S3 nhân vật | 150–224 | theo đầu máy (−7,4; 3,5; −2,0) → (−6,4; 3,5; −2,7) | cửa sổ cabin | 36 → 32 | 26 | 0,008 |
| S4 đẩy vào | 225–299 | theo đầu máy (−5,9; 3,45; −3,0) → (−4,3; 3,5; −3,35) | gần mặt nhân vật | 30 → 25 | 34 | 0,006 |

Quy luật nhịp: rộng (giới thiệu) → cận cơ khí (nhịp) → cận nhân vật (cảm xúc) → đẩy vào (cao trào). Chuyển cảnh có dip tối ngắn, vào/ra mờ.

## 7. Hiệu ứng
- **Khói/hơi** (Babylon): hạt tối rồi chuyển xám trắng và tan; nổ 8 khung mỗi nhịp, 620 hạt/giây; khói bị che đúng bởi thân tàu (proxy không ghi màu). Hơi xi-lanh phun hai bên chỉ trong lúc tàu mới chạy (khung < 160), mờ nhẹ.
- **Hậu kỳ:** DOF theo cú, vignette nhẹ, nhuộm màu mềm (soft-light) ấm.
- **Âm thanh:** tổng hợp tiếng nền + 6 nhịp phì phò đúng nhịp khói.

## 8. Thứ còn thiếu (điểm yếu đã biết)
Cabin còn phẳng (chưa có gân, đinh tán, tay vịn, đèn), chưa có bóng tiếp xúc dưới đầu máy. Cảnh gần nên bổ sung hai thứ này trước khi dùng làm cảnh chính.

## 9. Duyệt khung cảnh trước khi ghép vào video
Áp dụng rule **HA-05C** (`00_nen_tang/04_giao_thuc_phe_duyet.md`): contact sheet các cú máy + khung cảnh trống + khung có nhân vật và phụ đề ⇒ người dùng `approved` ⇒ mới render đủ khung. Mục 2–7 của tệp này là chuẩn để đối chiếu.
