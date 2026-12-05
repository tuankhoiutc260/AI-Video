# Design recipes — nhân vật đa dạng

Phong cách cố định ở **cách vẽ** (đầu tròn to, thân hạt đậu, nét mực, chi tiết nhỏ), không cố định ở **nội dung**. Bất kỳ ai hay sinh vật nào cũng vẽ được theo cách này.

## Từ mô tả tới cấu hình

Với mỗi nhân vật, tự trả lời 6 câu rồi mới viết cấu hình:
1. **Bóng dáng nhận ra từ xa?** Tóc/mũ/tai/đuôi tạo đường viền riêng. Hai nhân vật cạnh nhau không được trùng bóng dáng đầu.
2. **Tuổi?** Quyết định tỷ lệ mặt và thân (bảng dưới).
3. **Nghề/vai trò?** Quyết định trang phục và 2–3 phụ kiện kể chuyện (bút trong túi, còi, thẻ tên, dụng cụ).
4. **Tính cách?** Quyết định tư thế mặc định và cảm xúc mặc định (`mood`).
5. **Màu chủ đạo?** Một màu áo nổi, tương phản với nền và khác các nhân vật khác.
6. **Cảm xúc cần cho kịch bản?** Chọn từ EMOTIONS; thiếu thì ghép mới.

## Tỷ lệ theo tuổi và dáng

| Kiểu | head | face | body | legs |
|---|---|---|---|---|
| Trẻ nhỏ | rx 46 ry 44 jaw .9 | erx 3.8 ery 5.8, ey 10 | top 40 bottom 104 | bottom ≈ 161 |
| Thanh niên | rx 42–44, jaw .9–1 | erx 2.8–3.4 | top 38–40 bottom 112–116 | mặc định |
| Trung niên to con | rx 46 jaw 1.2–1.3 | mắt nhỏ 2.9×4, mày dày bw 3.4 | ht 24 hm 32 hb 30 | mặc định |
| Người già | rx 42 ry 44 | mắt nhỏ, mày `bfill` trắng | hơi nhỏ, `vest`/áo len | mặc định |
| Cao gầy | ry 45 jaw .85 | ey thấp | hm 24, bottom +10 | bottom +15 |
| Thấp mập | rx 46 ry 42 | | ht 24 hm 34 hb 32, bottom −8 | bottom −10 |

## Đa dạng ngoại hình

- **Màu da**: `head.fill` (ví dụ #F1D3B8, #E0B48C, #C68B62, #8D5A3B, #5E3A26). Tay và tai tự theo màu này. Má hồng tự hoà vào da sẫm.
- **Tóc**: preset có sẵn + đổi màu (đen, nâu, vàng, bạc, nhuộm). Kiểu mới (afro, búi, tết, đầu đinh, tóc dài, khăn trùm…) đăng ký vào `HAIR` theo mẫu trong `kit-api.md`.
- **Đặc điểm khuôn mặt**: kính, râu, tàn nhang, nếp nhăn, râu lún phún, khuyên tai, sẹo nhỏ, nốt ruồi. Mỗi thứ là một ACCESSORY nhỏ.
- **Khuyết tật/thiết bị hỗ trợ** (xe lăn, nạng, máy trợ thính): vẽ trong `extras.behind`/`front`, đối xử trung tính như một phụ kiện.

## Nghề và trang phục gợi ý (preset gần nhất → chi tiết thêm)

| Vai | Bắt đầu từ | Thêm |
|---|---|---|
| Bác sĩ, dược sĩ | `labcoat` | ống nghe (`extras.torso`), thẻ tên |
| Đầu bếp | `plain` trắng | mũ đầu bếp (HAIR mới), tạp dề có túi |
| Công nhân | `hoodie`/`plain` cam | mũ bảo hộ vàng, áo phản quang (sọc) |
| Giáo viên | `vest`/`suit` không cà vạt | sách, phấn |
| Nông dân | `plain` nâu | nón lá (HAIR mới), quần xắn ống |
| Shipper | `polo` + `plaid:false` | mũ bảo hiểm, thùng hàng sau lưng (`extras.behind`) |
| Học sinh | `pioneer` | ba lô, khăn quàng |
| Cảnh sát/bảo vệ | `guard` + `police_cap` | còi, bộ đàm |

## Động vật

**Động vật phải ra dáng động vật**: không mặc áo quần, không đi giày, không có bàn tay găng, không đứng hai chân như người. Dùng `c.animal`; kit tự đổi sang thân thú ngồi bốn chân (chân trước thẳng, đùi sau phồng hai bên, bàn chân có ngón), mõm, mũi, miệng chữ ω, ria, đuôi.

```js
{ name: 'MƯỚP', head: {rx: 46, ry: 41, jaw: 1.05, fill: '#E9A35C'},
  face: {ex: 16, ey: 4, erx: 3.8, ery: 5.6, my: 24, by: -9, bl: 7, bw: 1.2, blush: .6},
  animal: {ears: 'cat', tail: 'cat', fur: ['#F2B36E', '#C9782E'], marks: 'tabby', stripe: '#A85B22', whiskers: true, nose: '#E77F86'} }
```

| Loài | ears | tail | marks / khác |
|---|---|---|---|
| Mèo | `cat` | `cat` | `tabby`, `whiskers: true` |
| Chó | `dog` (tai cụp, màu `ear`) | `dog` | `patch` quanh mắt, `collar`, `tag`, mũi đen |
| Thỏ | `rabbit` | `stub` | lông trắng, má hồng `blush: 1` |
| Gấu | `bear` | `stub` | mõm sáng `muzzle` |
| Cáo | `fox` (lòng tai tối) | `bushy` (chóp trắng `tip`) | |

- Mắt to hơn người (erx 3.6–3.8), mày mảnh và ngắn (bw 1.1–1.4) để mặt thú vẫn biểu cảm.
- Miệng `smile/flat/smirk` tự đổi thành miệng thú; các miệng khác (há, nghiến) giữ nguyên dưới mũi. Muốn miệng người: `animal.mouth: 'human'`.
- Chỉ thêm đồ người (nơ, khăn, mũ) khi kịch bản yêu cầu, và thêm như phụ kiện trên con vật chứ không thay thân.
- Loài mới: thêm `ANIMAL_EAR.x`, `TAIL.x`; dáng đứng/đi bốn chân: viết hàm vẽ riêng theo mẫu `animalFigure` trong kit.js.

## Nhân vật hoạt hình / anime

Phong cách này vẽ lại được nhân vật kiểu anime: phóng đại đặc điểm nhận dạng (tóc, màu áo, hào quang), giữ đầu tròn và thân hạt đậu. Ví dụ đầy đủ: `assets/examples/anime.js`.

- **Tóc gai**: `hair.preset: 'spiky'`. Đổi `c1/c2/c3/hl` để ra tóc đen, vàng, lam…
- **Mắt có tròng màu**: `face.iris: '#1FB4F0'` (mọi kiểu mắt chấm tự thành mắt anime có tròng, đồng tử, điểm sáng, mi trên dày).
- **Võ phục**: `outfit.preset: 'gi'` với `shirt`, `under` (áo lót), `belt`, `emblem` (màu huy hiệu, `false` để bỏ).
- **Tay chiến đấu**: `arms: {sleeve: màu da, w: 9, hand: 'fist', band: màu băng cổ tay}`; tư thế `fight` hoặc `power`.
- **Quần ống rộng + bốt**: `legs: {baggy: true, pants}`, `shoes: {style: 'boot', c, sole, trim}`.
- **Hào quang / trạng thái biến hình**: `aura: {c1, c2, head: true}`. Một "trạng thái" là cấu hình gốc trải ra rồi ghi đè vài trường: `{...base, hair: {...}, face: {...base.face, iris}, aura, pose: 'power'}`.
- Cảm xúc hành động: `tu_tin`, `quyet_tam`, `het_lon`, `kiet_suc`.
- Tóc hoặc hào quang cao thì truyền `headroom: 50–70` cho `renderSheet`.
- **Bản quyền**: nhân vật của tác phẩm có chủ sở hữu (anime, game, phim) chỉ nên vẽ để thử nghiệm riêng. Với video đăng công khai hoặc kiếm tiền, thiết kế nhân vật gốc cùng thể loại (đổi tên, màu, biểu tượng, chi tiết nhận diện).

## Robot và giả tưởng

- **Robot**: `head.fill` xám bạc; ăng-ten; đinh tán là chấm tròn; khớp tay là vòng tròn nhỏ.
- **Phù thuỷ/hiệp sĩ/siêu anh hùng**: mũ/mũ giáp là HAIR mới; áo choàng là `extras.behind`; vũ khí/đũa là `extras.front`.

## Từ ảnh thật

1. Chỉ lấy người. Bỏ nền, chữ, logo, tên đầy đủ, ngày sinh.
2. Lập bảng đặc điểm nhận dạng, theo thứ tự ưu tiên:
   - **bóng dáng đầu**: kiểu tóc (mái, rẽ ngôi, độ bồng), tai, mũ
   - **khuôn mặt**: kính (kiểu gọng, màu), râu, dáng mặt (thon/vuông), nét mặt thường trực
   - **trang phục**: màu chủ đạo, kiểu cổ, logo → thay bằng huy hiệu tròn chung chung, túi, thẻ
   - **phụ kiện**: dây đeo, đồng hồ, ống tay, áo buộc hông, túi…
   - **tư thế** trong ảnh (khoanh tay, chống hông…) → `pose`
3. Phóng đại 2–3 đặc điểm mạnh nhất (vd. tai to, tóc bồng, dây đeo nhiều màu). Lược bớt phần còn lại.
4. Mỗi đặc điểm thiếu preset thì thêm linh kiện; ghi rõ cho người dùng phần nào còn lệch so với ảnh.
5. Giữ sản phẩm ở máy người dùng; chỉ chia sẻ khi họ quyết định.
