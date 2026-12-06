# H00 — Công thức phong cách nhân vật: "đầu tròn, thân hạt đậu"

Phong cách nằm ở **cách vẽ**, không ở nội dung: bất kỳ người hay vật nào cũng vẽ được theo cùng một cách. Đây là tóm tắt có số liệu; bản đầy đủ và mã vẽ nằm ở nhánh `master`, thư mục `tools/round-head-characters/`.

## 1. Hệ toạ độ và tỷ lệ (đơn vị kit; gốc (0,0) là tâm đầu, y hướng xuống)
| Phần | Giá trị |
|---|---|
| Đầu | rx 41–46, ry 42–45; đỉnh ≈ −45, cằm ≈ +44; chiếm ~1/3 chiều cao toàn thân |
| Tóc/mũ | vượt đỉnh đầu tới ≈ −65; mép mái dừng −15…−4 để lộ mày |
| Mắt | `ey` +3…+16 (mặt nằm nửa dưới đầu), `ex` 13–15 |
| Miệng | `my` 23–31 |
| Thân | `body.top` 37–40 (nấp sau cằm), `bottom` 104–118 |
| Chân | từ `bottom−6` đến ≈ `bottom+62`; giày ở cuối |
| Trẻ em | đầu to hơn, thân ngắn hơn (`body.bottom` ≈ 104), mắt to và thấp (`erx` 3.8, `ey` 10) |

## 2. Nét mực (quan trọng nhất)
- **Viền ngoài** mọi khối là nét **đen, dày không đều**: dày ở phía bóng (dưới-phải), mảnh ở phía sáng. Đầu ≈ 2,4; tóc/thân ≈ 2,2; vật nhỏ 1–1,6.
- **Đường chi tiết bên trong** (nếp áo, lọn tóc, đường may): màu **đậm hơn màu nền của chính vật đó**, không dùng đen, size 0,8–1,4. Phân cấp "nét chính dày đen / nét phụ mảnh có màu".
- Tay chân thuôn: dày ở vai/hông, mảnh về cổ tay/cổ chân.
- **Cấm** viền ngoài đều nét: làm nhân vật như clip-art.

## 3. Màu, bóng, vệt sáng
- Mỗi mảng màu là **gradient dọc**, sáng–tối chênh khoảng 15–25% độ sáng.
- Tóc/mũ đổ bóng xuống trán (bản sao dịch (1,5; 5), tối, opacity 0,18, cắt theo đầu).
- Vệt sáng: một nét cong màu sáng, opacity 0,5–0,75, trên đỉnh tóc, mũ, giày bóng.
- Đầu mặc định trắng ngà; má hồng nhạt; mắt là chấm đen có **2 điểm sáng**; **không vẽ mũi** (trừ nhân vật có nét riêng).
- Màu áo phải tương phản rõ với nền be (#EEE7DB). Nhân vật chính của video mẫu mặc **áo hoodie cam** để nổi trên nền xanh lục–nâu.

## 4. Chi tiết nhỏ làm nên độ hoàn thiện
Mỗi trang phục có **ít nhất 4 chi tiết**: đường may nét đứt, túi, cúc có điểm sáng, cổ áo riêng, bo gấu kẻ sọc, nếp gấp, hoa văn, phù hiệu, dây kéo. Tóc có 4–7 lọn mảnh, một vệt sáng, mép mái có răng cưa, bóng trên trán. Kim loại có vệt sáng trắng; giày có đế tách màu và vệt sáng.

## 5. Khuôn mặt
Ghép từ **mảnh rời** (mày, mắt, miệng, má, phụ kiện). Đổi cảm xúc = đổi mảnh, giữ nguyên đầu và tóc. Cảm xúc phải đọc được ở cỡ 0,5×; cần thì phóng đại bằng hiệu ứng (mồ hôi, dấu hỏi, lấp lánh). Mái không che mất lông mày.

## 6. Bàn tay và chân
Bàn tay dạng "găng" có ngón cái và hai vạch ngón, cùng màu da với đầu. Tay giơ lên phải đưa ra ngoài `rx + 15` để không bị đầu che.

## 7. Dùng nhân vật 2D trong cảnh 3D (đã kiểm chứng)
- Chiều cao nhân vật ≈ 1,77 m trong cảnh, tấm phẳng dựng đứng, chỉ xoay quanh trục đứng để hướng về camera.
- Bộ biểu cảm tối thiểu: `neutral` → `surprised` → `happy_wave`, chuyển bằng **cross-fade 4 khung**.
- Chuyển động bằng 2D: nảy khi đổi biểu cảm (`1 + 0,07·e^(−x/5)·sin(0,9x)`), nhảy nhẹ khi ngạc nhiên, vẫy tay bằng xoay quanh chân ±0,028 rad ở 7,2 rad/s, thở ±0,6%, rung theo xe vài pixel.
- Ánh sáng nội thất áp lên ảnh gốc bằng lớp phủ: tối dần xuống dưới và sang trái, cộng ánh lò lửa ấm cam nhấp nháy ở phía lò. **Không** đổi màu gốc ngoài các lớp phủ này.
- Màu nhân vật không đi qua tone mapping (xem G03-C).

## 8. Lỗi hay gặp
| Lỗi | Cách tránh |
|---|---|
| Mái che mất mày, cảm xúc yếu | mép mái ≥ 4–6 đơn vị trên `by` |
| Lông mi giống mày giận | bỏ lông mi khi mắt to |
| Đường phẳng như clip-art | viền ngoài dùng nét dày–mảnh, thêm gradient và vệt sáng |
| Áo bị vàng/lệch màu khi vào cảnh | tắt tone mapping cho nhân vật, lớp ánh sáng ấm yếu, blend thường |

## 9. Tạo nhân vật mới
Bộ vẽ nằm ở `bo_ve_nhan_vat/`: `assets/kit.js` (kit SVG), `assets/export.html` + `scripts/export_png.py` (xuất PNG từng biểu cảm), `references/` (`kit-api.md`, `style-guide.md`, `design-recipes.md`). Quy trình: trả lời 6 câu của `design-recipes.md` → viết cấu hình nhân vật → xuất PNG cho `neutral`, `surprised`, `happy_wave` → đặt vào `assets/characters/` của dự án (xem `G_video_2d_trong_3d/ma_nguon_mau/README.md`). Các ví dụ nhân vật có sẵn (`examples/`) không nằm trong repo.

## 10. Duyệt nhân vật khi tạo hình xong
Áp dụng rule **HA-05N** (`00_nen_tang/04_giao_thuc_phe_duyet.md`): tạo hình xong ⇒ gói duyệt ⇒ người dùng `approved` ⇒ mới xuất PNG vào cảnh. Danh sách kiểm ở mục 1–6 của tệp này chính là phần AI tự kiểm.
