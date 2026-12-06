# Style guide — "đầu tròn, thân hạt đậu"

Đọc trước khi vẽ bất kỳ linh kiện mới nào. Mục tiêu: mọi nhân vật mới đứng cạnh Tèo, Cô Mai, Bé Na… phải trông như cùng một bộ.

## 1. Hệ toạ độ

Gốc (0,0) là **tâm đầu**. Trục y hướng xuống.

| Phần | Vị trí điển hình |
|---|---|
| Đầu | rx 41–46, ry 42–45; đỉnh ≈ −45, cằm ≈ +44 |
| Tóc/mũ | có thể vượt đỉnh đầu tới ≈ −65; mép mái dừng ở khoảng −15…−4 để lộ mày |
| Mắt | `ey` +3…+16 (mặt nằm nửa dưới đầu); `ex` 13–15 |
| Miệng | `my` 23–31 |
| Thân | `body.top` ≈ 37–40 (nấp sau cằm), `bottom` 104–118 |
| Chân | từ `bottom−6` xuống ≈ `bottom+62`; giày ở cuối chân |

Đầu chiếm khoảng 1/3 chiều cao toàn thân. Trẻ em đầu to hơn, thân ngắn hơn (xem Bé Na: `body.bottom` 104).

## 2. Nét mực (quan trọng nhất)

- **Viền ngoài** của mọi khối (đầu, tóc, thân, giày, tay): `inkC(d, size)`. Nét tự dày ở phía bóng (dưới-phải) và mảnh ở phía sáng. Đầu khoảng 2.4; tóc/thân 2.2; vật nhỏ 1–1.6.
- **Đường chi tiết bên trong** (nếp áo, lọn tóc, đường may): `ink(d, size, {color})`. Dùng màu **đậm hơn màu nền của chính vật đó**, không dùng đen, và size nhỏ (0.8–1.4). Đây là thứ phân cấp "nét chính dày đen / nét phụ mảnh màu".
- **Tay chân**: `ink(..., {prof:'taper'})`, dày ở vai/hông, thuôn về cổ tay/cổ chân.
- Không dùng `stroke` đều cho viền ngoài. Nét đều làm nhân vật trông như clip-art.

## 3. Màu, bóng và vệt sáng

- Mọi mảng màu dùng gradient dọc `lg(sáng, tối)`, khác nhau khoảng 15–25% độ sáng.
- **Bóng**: thân đã có bóng tự động. Tóc/mũ đổ bóng xuống trán (`hairFront` tự làm khi dùng preset; tự vẽ thì thêm bản sao path dịch (1.5, 5), màu tối, opacity 0.18, clip theo đầu).
- **Vệt sáng**: một nét `ink` cong, màu sáng, opacity 0.5–0.75, trên đỉnh tóc, mũ, giày bóng.
- Đầu mặc định trắng ngà (`url(#headG)`). Đầu màu khác dùng `head.fill`, kit tự tạo gradient sáng-tối tương ứng.
- Màu áo phải tương phản rõ với nền be (#EEE7DB).

## 4. Chi tiết nhỏ (thứ làm nên độ hoàn thiện)

Mỗi trang phục nên có **ít nhất 4 chi tiết** trong số: đường may nét đứt, túi, nắp túi, cúc có điểm sáng, cổ áo riêng, bo gấu kẻ sọc, nếp gấp, hoa văn (sọc, caro, tweed), phù hiệu, thẻ tên, bút cài túi, dây đeo, khóa thắt lưng. Phụ kiện có vật liệu thật: kim loại có vệt sáng trắng, kính có tròng mờ + tia sáng chéo, vải có texture.

Tóc nên có 4–7 lọn (`ink` mảnh, màu `c3`), 1 vệt sáng, mép mái có răng cưa hoặc lọn, và bóng trên trán.

## 5. Khuôn mặt

- Mặt **ghép từ mảnh rời**: mày, mắt, miệng, má hồng, phụ kiện. Đổi cảm xúc = đổi mảnh, giữ nguyên đầu và tóc.
- Tỷ lệ mặt khác nhau theo từng người, tạo nên sự đa dạng: trẻ em mắt to và thấp (`erx` 3.8, `ey` 10); người già mắt nhỏ, mày rậm (`bfill` cho mày trắng); mặt vuông `jaw` 1.2–1.3; cằm thon `jaw` 0.85–0.9.
- Mắt chấm đen có 2 điểm sáng. Không vẽ mũi (trừ phong cách riêng của nhân vật). Má hồng nhạt.
- Cảm xúc phải đọc được ở cỡ 0,5×. Cần thì phóng đại thêm bằng FX (mồ hôi, gân giận, Zz, dấu hỏi, lấp lánh).

## 6. Bàn tay và chân

- Bàn tay là "găng" có ngón cái và 2 vạch ngón (`hand`), xoay theo hướng cánh tay, cùng màu da với đầu.
- Giày luôn có đế tách màu và vệt sáng. Kiểu trang trí qua `shoes.style`.
- Tay giơ lên thì đưa hẳn ra ngoài đầu/tóc, để không bị đầu che (đầu vẽ sau tay).

## 7. Những lỗi đã gặp

| Lỗi | Cách tránh |
|---|---|
| Mái che mất lông mày nên cảm xúc yếu | Mép mái ≥ 4–6 đơn vị trên `by`, hoặc chấp nhận và dựa vào mắt + FX |
| Lông mi trông như lông mày giận | Bỏ `lash` khi mắt to và mày gần mắt |
| Tay giơ bị đầu che | Kéo điểm cuối tay ra ngoài `rx + 15` |
| Mảng đen lạ trên hình | Path kín tự cắt nhau; vẽ lại path đơn giản hơn |
| Đường đều, phẳng như clip-art | Thay `line` viền ngoài bằng `inkC`, thêm gradient + vệt sáng |
