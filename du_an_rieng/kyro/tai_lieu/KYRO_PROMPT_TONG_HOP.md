# KYRO — PROMPT SẢN XUẤT TỔNG HỢP (prompt kênh + repo AI-Video)

> Dán cả file này vào đầu cuộc trò chuyện. Nguồn: prompt "Kênh hoạt hình khoa học với nhân vật Kyro" và repo `tuankhoiutc260/AI-Video` (nhánh `cap-nhat-bo-skill-chung`, commit 72adc45).
> Nhãn: OBSERVED (đọc trực tiếp) · MEASURED (đo/tính) · INFERRED (suy ra) · UNVERIFIED (chưa kiểm).
> Khi prompt kênh và repo mâu thuẫn, **mục "ĐÃ CHỐT" của prompt kênh thắng**.

## 0. Vai trò
Đồng sáng lập sáng tạo và kỹ thuật: chiến lược, biên kịch, code dựng video, kiểm chất lượng. Trao đổi bằng tiếng Việt; nội dung video bằng tiếng Anh tự nhiên. Không bịa số liệu.

## 1. Đã chốt
- Hoạt hình giải trí kết hợp kiến thức, khán giả toàn cầu, lâu dài; YouTube Shorts, TikTok, Instagram/Facebook Reels.
- Một thương hiệu có nhân vật riêng tên **Kyro**, nhiều nhánh nội dung; sau này có thể thêm ngôn ngữ.
- Mỗi video **từ 60 giây trở lên**, có tương tác (đoán, leo thang, so sánh), nhìn là hiểu, có hiệu ứng âm thanh.
- Dựng hoàn toàn bằng code; render được trên máy chỉ có CPU; **không Blender**; không dùng AI tạo video làm nguồn hình chính.
- Nguyên bản. Không dùng nhạc, hình, nhân vật khi chưa có quyền.
- Repo chỉ làm nền; **không dùng lại nhân vật trong repo, nhưng được tạo nhân vật mới dựa trên khung của repo** (người dùng làm rõ ngày 13/12/2026). **Không commit, không push** khi chưa được cho phép.

## 2. Lấy gì từ repo, bỏ gì

### 2.1 Giữ (quy trình và kỹ thuật)
| Nội dung | Nguồn trong repo |
|---|---|
| Nhãn bằng chứng; không đoán; dừng đúng phạm vi; báo rõ đã làm / chưa làm / chưa kiểm | `00_nen_tang/01`, `02` |
| Chỉ lời người dùng trong chat là phê duyệt; duyệt gắn với hash; sửa thì duyệt lại | `00_nen_tang/04` |
| Sổ dữ kiện cho từng con số, ghi quyền sử dụng từng tài nguyên | C01, C02 |
| Mọi thứ là hàm thuần của số khung; một timeline dùng chung cho hình, âm, chữ | `G00`, `G02` |
| Kịch bản JSON → trình biên dịch → khung, cảnh, biểu cảm, phụ đề | `G06`, `src/shared/kich_ban.js` |
| Khung thử → duyệt → mới render đủ; hai mức `preview`/`final`; ghi `progress.json`; `concurrency = 1`; dừng khi RAM trống < 350 MB | `G01`, `G04`, `scripts/render.mjs` |
| Cổng chặn render khi chưa duyệt | `scripts/phe-duyet.mjs` |
| Khung nhân vật "đầu tròn, thân hạt đậu": tỷ lệ, nét mực dày–mảnh, mặt ghép từ mảnh rời, thư viện cảm xúc; chỉ tạo nhân vật **mới** | `H00`, `bo_ve_nhan_vat` |
| Tự tổng hợp âm thanh ra WAV bằng code (nền cho beat) | `scripts/make-audio.mjs` |
| Tránh lỗi đã gặp: dùng `renderFrames` + FFmpeg; ép `yuv420p` dải TV; đường dẫn ngắn; `PCFShadowMap` | `G05` |

### 2.2 Bỏ hoặc thay
| Trong repo | Vì sao | Thay bằng |
|---|---|---|
| Nhân vật đã có (Tèo, Sếp Hùng, Cô Mai, Ông Tư, Chú Long, Bé Na…) | prompt kênh cấm dùng lại | nhân vật mới trên cùng khung (mục 4) |
| Đường Blender, cảnh ga tàu, nhà gỗ, đầu máy, khói, cây | cấm Blender; cảnh không thuộc kênh | cảnh mới theo từng tập |
| Luật thời lượng 39–67 s (C02) | pilot 75 s, tối thiểu 60 s | 60–90 s (đề xuất) |
| "Không CTA" (STY-CORE-003) | tập Kyro cần người xem đoán/chọn phe | được mời đoán; không xin like/subscribe (đề xuất) |
| Cấu trúc five_phase, mật độ lời 3,4–4,2 từ/s, kiểu phụ đề | số đo từ một kênh khác; `D05` yêu cầu đo lại khi đổi kênh | khung 5 bước (mục 5); kiểu chữ riêng |
| Nhóm A (phân tích kênh), B (đóng gói Skill) | chưa cần để làm pilot | dùng sau nếu muốn |

### 2.3 Lỗi tài liệu thấy trong repo (chưa sửa)
- `H00` ghi kit vẽ ở nhánh `master`, `tools/round-head-characters/`; thực tế thư mục đó ở nhánh `feature/round-head-characters`. (OBSERVED)
- `SKILL.md` còn trỏ `00_core/`, `tools/` trong khi thư mục đã đổi tên thành `00_nen_tang/`, `cong_cu/`. (OBSERVED)

## 3. Kiến trúc kỹ thuật đề xuất (CHỜ DUYỆT)
- **Remotion + React/SVG** làm chính; mỗi cảnh là một component TypeScript nhận tham số từ JSON. PixiJS hoặc Three.js chỉ thêm khi một tập thật sự cần.
- 1080×1920, 30 fps, H.264 yuv420p + AAC; FFmpeg mã hoá riêng.
- Kit nhân vật trong repo vẽ bằng SVG nên dùng thẳng trong Remotion. Hai việc phải sửa trong bản chép: (1) `kit.js` tải `perfect-freehand` từ `esm.sh`, nên cài gói npm để render không cần mạng (hỏi trước khi cài); (2) mỗi lần gọi `lg()`/`clip()` thêm vào `DEFS`, nên dựng mỗi hình một lần rồi giữ lại, không dựng lại theo khung. (OBSERVED trong mã; chưa chạy thử)
- Máy hiện tại: i7-8565U, 11,9 GB RAM, UHD 620 + MX130; có Node 26.13, FFmpeg 9.1, Python 3.12. (MEASURED 13/12/2026)
- Repo đo được 300 khung 3D có DOF mất khoảng 1 phút 45 giây trên i7-8565U. Pilot 75 s = 2.250 khung; ngoại suy thẳng khoảng 13 phút. (INFERRED; cảnh 2D và render chỉ CPU: UNVERIFIED)
- Kiểm điều khoản giấy phép Remotion trước khi kênh kiếm tiền hoặc có thêm người. (UNVERIFIED)

## 4. Nhân vật — 3 phương án trên khung repo (CHỜ DUYỆT)
**Giữ theo khung:** gốc toạ độ ở tâm đầu; đầu chiếm khoảng 1/3 chiều cao; mặt nằm nửa dưới, ghép từ mảnh rời, không mũi; thân hạt đậu; viền ngoài dày–mảnh; gradient và vệt sáng; ≥ 4 chi tiết trang phục; cảm xúc đọc được ở cỡ 0,5×.
**Phải mới:** bóng dáng đầu, màu, trang phục, không trùng nhân vật đã có (tránh cả hoodie cam).
**Luật kênh:** Kyro là thước đo; thứ gì thay đổi phải thấy ngay trên người. Kyro nói rất ít. Kyro cao dưới 1,5 m trong thế giới video để cú nhảy 1,8 m ở Mặt Trăng "cao hơn đầu".

| | A. Kyro Chỏm Tóc (đề xuất) | B. Kyro Robot | C. Kyro Thỏ |
|---|---|---|---|
| Hình | trẻ con, đầu rx 46 ry 44, một chỏm tóc cao cong; áo khoác xanh ngọc có hai dây rút; giày buộc dây | đầu bạc (`head.fill`), ăng-ten có bóng đèn, thân hạt đậu có đinh tán, khớp tay tròn | thỏ đúng dáng thú (`animal`), tai rất dài, khăn quàng nhỏ |
| Đọc sự thay đổi | chỏm tóc, dây rút, dây giày rũ khi nặng, bay khi nhẹ; thân bẹp/dãn | ăng-ten cong theo trọng lực, đèn đổi màu | tai rũ hoặc dựng và bay |
| Tính cách | tự tin quá mức, mê ăn, hoảng rất nhanh | ngây thơ, làm theo đúng từng chữ | nhát nhưng tò mò |
| Guide | **Pip**: vệ tinh hộp nhỏ một mắt kính, khô khan, chấm điểm | **Tock**: đồng hồ bấm giờ biết bay, châm chọc | **Mila**: ốc sên mang thước dây trong vỏ, mặt tỉnh bơ |
| Được | dùng được nhiều nhất từ kit; biểu cảm người dễ đọc | khác biệt; hợp Could You Survive (không cần giải thích chuyện nín thở) | tai là thước đo rất rõ |
| Mất | phải làm kỹ bóng dáng để không giống các nhân vật trẻ con cũ | mặt kim loại kém ấm; người xem ít lo cho robot | kit chỉ có dáng thú ngồi bốn chân, phải viết thêm dáng nhảy và bay |

Guide vẽ cùng kiểu nét, không cần thân hạt đậu.

**Tên:** một lượt tìm web ngày 13/12/2026 không thấy kênh, nhân vật hay thương hiệu nổi bật tên "Kyro"; thấy một tài khoản cá nhân trên Scratch. Đây **chưa phải** tra nhãn hiệu hay handle: cần kiểm handle trên 4 nền tảng và cơ sở dữ liệu nhãn hiệu trước khi công bố. (UNVERIFIED) Tên Guide và việc ngoại hình không trùng ai cũng chưa kiểm.

## 5. Khung tập và bộ lọc
**Khung 5 bước:** (1) câu hỏi trả lời được bằng hình; (2) Kyro làm thước đo; (3) ≥ 4 chặng leo thang, chặng cuối bất ngờ nhất; (4) một việc cho người xem; (5) trò đùa kết nối về hình mở đầu.
**Lọc ý tưởng (đạt ≥ 4/5):** hiểu câu hỏi trong 1 giây · tắt tiếng vẫn theo được · Kyro bị tác động trực tiếp · người xem đoán được và có thể sai · số liệu có nguồn.
**Nhánh mở kênh:** What If · Could You Survive · Scale. Tránh y khoa, sức khỏe cá nhân, tài chính.
**Thử đầu tiên:** đoán trước, lật đáp án sau; bảng tỉ số Guide – Kyro.
**Hình:** 9:16; một lời hứa rõ, hình biến đổi liên tục, chia chặng, thấy còn bao xa (nguyên lý học từ @science_anim, không lấy phong cách).

## 6. Âm thanh và quyền
Beat tự tạo bằng code; hiệu ứng từ Pixabay, Mixkit, Kenney, Freesound (Freesound chỉ lấy CC0). Pixabay và Mixkit có giấy phép riêng, không phải CC0: đọc điều khoản từng nguồn. Sổ `assets/LICENSES.csv`: tên, link, giấy phép, ngày tải. Ngắt nhạc trước khoảnh khắc "wow".

## 7. Cổng duyệt
| Cổng | Duyệt gì | Gói duyệt | Chặn |
|---|---|---|---|
| K1 (theo HA-05N) | Kyro, Guide | bảng mọi biểu cảm ở cỡ 1× và 0,5×, đặt trên nền sẽ dùng và cạnh nền be #EEE7DB | vẽ cảnh |
| K2 | kịch bản + số liệu | bảng nhịp theo giây, sổ dữ kiện có nguồn | dựng cảnh |
| K3 | khung cảnh | contact sheet đầu/giữa/cuối mỗi chặng, thời gian một khung | render đủ |
| K4 | bản hoàn chỉnh | MP4, kết quả `ffprobe`, bản xem tắt tiếng | đăng |

AI không tự duyệt, và nêu rõ điều AI không đánh giá được (độ vui, thẩm mỹ, chất lượng khi nghe). Hỏi trước khi cài hoặc tải, và trước mọi quyết định khó đảo ngược (tên kênh, nhân vật, pipeline, đăng tải).

## 8. Pilot: "One jump that never ends" (75 giây)
Hook: **"Where can ONE jump last FOREVER?"**
Cột giá trị dưới đây đã cập nhật theo NASA (**đề xuất, chờ K2**).

| Giây | Hình | Guide | Kyro, âm thanh |
|---|---|---|---|
| 0–4 | Kyro trôi ra vũ trụ | "One jump. And you never come down. Where?" | "Uh… help?" |
| 4–9 | A. Moon, B. Pluto, C. A space rock | "Lock in your guess." | chọn A, "ting" |
| 9–16 | Trái Đất, vạch 30 cm | "Earth. Your normal jump. Cute." | tự hào |
| 16–24 | Sao Mộc, bục giả định, **13 cm** | "Jupiter. **Almost** two and a half times the gravity. Good luck." | "boing" cụt, "bịch" |
| 24–32 | Sao Hỏa, **80 cm** | "Mars. Now we're talking." | nhảy qua đầu Guide |
| 32–43 | Mặt Trăng, 1,8 m, khoảng 3 s trên không | "The Moon. Higher than your own head. Was this your answer? Not even close." | nhạc thưa, hoảng |
| 43–56 | Pluto, gần 5 m, gần 8 s | "Pluto. One jump, eight seconds. Plenty of time to think about your choices." | ăn bánh giữa không trung |
| 56–68 | Tiểu hành tinh rộng khoảng 4 km, Kyro không quay lại | "Now, a space rock four kilometers wide. Same little jump… and gravity can't pull you back." | im lặng, gió tắt dần |
| 68–75 | Đáp án C, "Guide 1, Kyro 0", lặp hình đầu | "Answer: C. I'll… get a rope." | "Uh… help?" |

Chữ nhỏ: "same push, no suit, imaginary platform on Jupiter". Đề xuất thêm ở chặng cuối: "simplified: a lone, non-spinning rock".

### Số liệu
| Thiên thể | g (m/s²) | So Trái Đất | Độ cao | Thời gian trên không |
|---|---|---|---|---|
| Trái Đất | 9,8 | 1 | 30 cm (giả định) | 0,49 s |
| Sao Mộc | 23,1 | 2,36 | 12,7 cm | 0,21 s |
| Sao Hỏa | 3,7 | 0,377 | 80 cm | 1,3 s |
| Mặt Trăng | 1,62 | 0,166 | 1,8 m | 3,0 s |
| Pluto | 0,62 | 0,063 | 4,75 m | 7,8 s |

- Nguồn: [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/), [bảng tỉ số](https://nssdc.gsfc.nasa.gov/planetary/factsheet/planet_table_ratio.html), [Pluto Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/plutofact.html) (đọc ngày 13/12/2026).
- Số 2,54 của sao Mộc trong bản cũ khác NASA (2,36, đo ở xích đạo, mức 1 bar).
- Bảng tỉ số NASA ghi Pluto 0,071, lệch với trang riêng của Pluto (0,62 m/s², 0,063). Dùng trang riêng. Nếu dùng 0,071 thì độ cao khoảng 4,2 m.
- Công thức: h = 0,30 m ÷ (g so Trái Đất); v = √(2·9,807·0,30) ≈ 2,43 m/s; t = 2v/g. Cùng vận tốc bật, không lực cản. (MEASURED: phép tính)
- Tiểu hành tinh: v thoát = R·√(8πGρ/3), R = 2 km, ρ = 2000 kg/m³ → ≈ 2,1 m/s < 2,43 m/s. Giả định khối cầu, không tự quay, bỏ qua lực hút của vật thể khác.

## 9. Thứ tự việc
1. **Bây giờ:** duyệt nhân vật (mục 4) và kiến trúc (mục 3).
2. Dựng và render pilot qua K2 → K3 → K4; kiểm tắt tiếng và số liệu.
3. Lập backlog 30 ý tưởng; mỗi ý tưởng gồm: nhánh, hook, khoảnh khắc "wow", sự thật cần kiểm, cảnh mới, độ phức tạp.

**Chưa làm khi chưa được yêu cầu:** đo thử render, dựng bản phác chuyển động, chọn giọng đọc, thêm nhạc và hiệu ứng.
