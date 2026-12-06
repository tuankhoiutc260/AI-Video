---
name: round-head-characters
description: Vẽ nhân vật hoạt hình 2D phong cách "đầu tròn, thân hạt đậu" (đầu tròn trắng to, mặt nhỏ đặt thấp, tay chân nét đơn, quần áo nhiều chi tiết, nét mực dày–mảnh) bằng SVG + perfect-freehand, kèm bảng biểu cảm. Dùng skill này bất cứ khi nào người dùng muốn tạo, sửa, thêm nhân vật, bảng nhân vật (character sheet), bộ cảm xúc/biểu cảm, chuyển ảnh người thật thành nhân vật hoạt hình, hoặc làm asset nhân vật cho video/YouTube Shorts theo phong cách này — kể cả khi họ chỉ nói "tạo thêm một nhân vật", "làm bảng cảm xúc", "vẽ lại em tôi thành nhân vật", hay nhắc tới Tèo, Sếp Hùng, Cô Mai, Ông Tư, Chú Long, Bé Na.
---

# Nhân vật "đầu tròn, thân hạt đậu"

Skill này dựng nhân vật bằng **cấu hình**, không vẽ lại từ đầu. Toàn bộ nét vẽ nằm trong `assets/kit.js`. Một nhân vật mới thường chỉ là 10–20 dòng dữ liệu. Đó là lý do skill rẻ token: đừng viết lại kit, đừng chép tọa độ cũ. Hãy ghép linh kiện có sẵn, và chỉ vẽ thêm đúng phần còn thiếu.

## Tệp trong skill

| Tệp | Dùng khi |
|---|---|
| `assets/kit.js` | Bộ máy vẽ và mọi thư viện linh kiện (HAIR, OUTFIT, POSE, ACCESSORY, EMOTIONS, EYE, MOUTH, FX). Chép nguyên, không sửa trừ khi bổ sung linh kiện dùng chung. |
| `assets/sheet.js` | Dàn trang bảng nhân vật: `layout: 'columns'` (nhiều nhân vật) hoặc `'single'` (một nhân vật + lưới cảm xúc lớn). |
| `assets/examples/characters.js` | 8 cấu hình mẫu đã kiểm tra. Mở ra để chép cấu hình gần giống nhất. |
| `assets/examples/gallery.html` | Trang mẫu dùng `renderSheet`. |
| `assets/examples/animals.js` + `animals.html` | Động vật đúng dáng thú (mèo, chó, thỏ) dùng `c.animal`. |
| `assets/examples/anime.js` + `anime.html` | Võ sĩ anime: tóc gai, mắt tròng màu, võ phục, hào quang, hai trạng thái. |
| `assets/examples/extend.html` | Mẫu đăng ký linh kiện mới (tóc afro, khuyên tai, cảm xúc mới) và nhân vật động vật dùng `extras`. |
| `assets/export.html` | Trang vẽ một hình/một đầu trên nền trong suốt, cắt sát viền (tham số `src`, `i`, `part` = `figure` hoặc `head`, `mood`, `scale`). `scripts/export_png.py` dùng trang này. |
| `references/style-guide.md` | Quy tắc phong cách. **Đọc trước khi vẽ linh kiện mới.** |
| `references/kit-api.md` | Toàn bộ trường cấu hình và cách đăng ký linh kiện mới. Đọc khi cần trường bạn chưa thấy trong ví dụ. |
| `references/design-recipes.md` | Cách thiết kế nhân vật đa dạng (tuổi, dáng, nghề, dân tộc, động vật, giả tưởng) và cách chuyển ảnh thật thành nhân vật. |
| `scripts/export_png.py` | Xuất PNG nền trong suốt cho từng nhân vật × cảm xúc (cần Playwright). |

## Quy trình

1. **Hiểu yêu cầu.** Mỗi nhân vật cần: tên, vai trò/tuổi/tính cách (1 dòng), dáng đầu, tóc, trang phục, phụ kiện, tư thế, cảm xúc mặc định, và các cảm xúc cần có. Thiếu gì thì tự chọn hợp lý theo tính cách, không hỏi dồn. Nếu có ảnh tham chiếu, làm theo mục "Từ ảnh thật" trong `references/design-recipes.md`.

2. **Dựng thư mục làm việc** trong dự án của người dùng (không làm trong thư mục skill):
   ```
   <dự án>/characters/
     kit.js, sheet.js        ← chép từ assets/
     characters.js           ← cấu hình nhân vật của dự án
     parts.js                ← (tuỳ chọn) linh kiện mới của dự án
     index.html              ← trang bảng nhân vật
   ```
   `index.html` chỉ cần: `<svg id="sheet">` + một module import `renderSheet` và `CHARACTERS`, giống `assets/examples/gallery.html`.

3. **Viết cấu hình.** Chép cấu hình mẫu gần nhất trong `characters.js` rồi đổi. Ghép preset có sẵn trước:
   - Tóc: `messy, bald_sides, bob, wild_white, pigtails, curtain, police_cap, none`
   - Trang phục: `plain, hoodie, suit, labcoat, vest, guard, pioneer, polo`
   - Tư thế: `down, wave, point_up, hip, hold_straps, cross`
   - Phụ kiện: `glasses (rect|round), mustache, wrinkles, smile_lines, stubble, freckles, age_spots`
   - Cảm xúc: `binh_thuong, vui, dac_y, ngac_nhien, lo_lang, tuc_gian, buon, so_hai, buon_ngu, nguong, boi_roi, phan_khich, nghiem`
   - Tuỳ biến không cần linh kiện mới: `head.rx/ry/jaw` (dáng mặt), `head.fill` (màu da/lông), `face.*` (tỷ lệ mặt), `body` (dáng thân), `legs.pants`, `ears`, màu mọi thứ.

4. **Thiếu linh kiện thì vẽ mới, nhưng đúng chỗ.** Thiết kế là không giới hạn: kiểu tóc, mũ, áo, đuôi, cánh, tai thú, vũ khí, nhạc cụ… đều thêm được. Đăng ký vào thư viện trong `parts.js` (ví dụ `HAIR.afro = (h, cl, c) => ({back, front})`) để dùng lại cho nhân vật sau. Món chỉ dùng một lần thì dùng `extras` trong cấu hình. Trước khi vẽ, đọc `references/style-guide.md`: nét mực, chi tiết nhỏ, bóng và vệt sáng là thứ làm nên chất lượng. Một linh kiện thiếu chúng sẽ trông lạc kiểu ngay.

5. **Xem và kiểm tra bằng mắt.** Trang dùng ES module nên phải chạy qua server cục bộ: `python -m http.server 8765` trong thư mục `characters/`, rồi mở `http://localhost:8765/`. Phóng to (ví dụ đặt `svg.style.width='3600px'`) và chụp từng nhân vật. Soát:
   - đầu là phần lớn nhất; mặt nằm nửa dưới đầu; tóc/mũ không che mắt
   - tay chân không bị đầu, tóc hay vật khác che mất; bàn tay và giày đọc được
   - mỗi cảm xúc phân biệt được ở cỡ nhỏ (lưới `columns` thu nhỏ 0,52)
   - không có lỗi console; không có mảng đen lạ (thường do path kín bị đảo chiều)

6. **Bàn giao.** Gửi trang (và PNG nếu cần). Nói rõ linh kiện nào mới thêm, nằm ở đâu, để lần sau dùng lại.

## Loại nhân vật

- **Người**: cấu hình thường (outfit, pose, legs, shoes).
- **Động vật**: luôn dùng `animal: {...}`. Con vật ngồi bốn chân, có tai, mõm, đuôi, lông theo loài, không mặc quần áo, không đi giày, không có bàn tay người. Chỉ thêm đồ người (nơ, khăn, mũ) khi kịch bản yêu cầu.
- **Hoạt hình / anime**: tóc `spiky`, `face.iris`, `gi`, `arms.hand: 'fist'`, `aura`; mỗi trạng thái biến hình là cấu hình gốc ghi đè vài trường. Nhân vật có bản quyền chỉ để thử nghiệm riêng; video công khai thì thiết kế nhân vật gốc cùng thể loại.

Chi tiết từng loại: `references/design-recipes.md`.

## Nguyên tắc tiết kiệm token

- Không đọc lại hay chép lại `kit.js` vào câu trả lời. Import nó.
- Cấu hình trước, linh kiện mới sau, sửa kit cuối cùng.
- Linh kiện mới viết ngắn: dùng `shape`, `ink`, `line`, `mirror` (vẽ một bên rồi lật), `lg` (gradient), `clip`.
- Cảm xúc mới thường chỉ là một dòng trong `EMOTIONS` ghép từ EYE/MOUTH/FX có sẵn.

## Lưu ý

- Thư viện nét `perfect-freehand` tải từ `esm.sh`, nên trang cần mạng khi mở. Nếu cần chạy offline, hỏi người dùng trước khi tải thư viện về đặt cạnh `kit.js` và đổi dòng import.
- Nhân vật dựa trên người thật: giữ ở máy người dùng. Không đưa tên đầy đủ, ngày sinh, logo tổ chức lên bảng trừ khi họ yêu cầu, và không tự đăng công khai.
- Không sao chép nhân vật có bản quyền của người khác. Lấy cảm hứng về phong cách thì được.
