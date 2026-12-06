# G06 — Nối quy trình C (sản xuất video) với dựng 2D-trong-3D

Nhóm C viết cho phong cách phẳng 2D (Rich Clips: nhân vật đầu trứng, nền phẳng). Khi dùng phong cách **2D-trong-3D** (nhân vật 2D gốc trong cảnh 3D, camera chuyển động, DOF), các bước C đổi như sau. Làm tuần tự C00 → C19; chỉ các bước dưới đây thay nội dung.

| Bước C | Giữ nguyên | Thay bằng khi dùng 2D-trong-3D |
|---|---|---|
| C00–C08 (chủ đề, cấu trúc, kịch bản, giọng, nhịp, timeline) | toàn bộ | giữ nguyên. Kịch bản là nguồn duy nhất cho thời lượng và phụ đề |
| C09 kế hoạch nhịp hình | mỗi nhịp có ít nhất một cảnh | mỗi câu gán **một tên cú máy** (`wide`, `detail`, `character`, `push`) và **một biểu cảm** (`neutral`, `surprised`, `happy_wave`). Không ghi toạ độ |
| C10 nhân vật & bối cảnh (kèm **HA-05N**, **HA-05C**) | design_spec có trước | nhân vật = ảnh 2D gốc đứng sau cửa sổ (H00); bối cảnh = **tên cảnh** trong `config/canh.js` (`ga_tau`, `nha_go`…) + mô tả H01. Thông số (kích thước, ánh sáng, màu) lấy từ H01 |
| C11 camera & hoạt hình | | các cú máy có sẵn theo cảnh; chuyển động là nội suy giữa vị trí đầu/cuối, có rung và DOF. Cần cú mới → thêm vào `shots` của cảnh, không sửa kịch bản |
| C12 phụ đề | văn bản = đúng từ kịch bản | trình biên dịch tự nhóm 1–2 từ và tính thời gian; kiểu chữ cố định (xem dưới) |
| C13 tích hợp hình–tiếng | | kiểm tra bằng khung thật có phụ đề (contact sheet) |
| C14 tạo tài nguyên | | tải asset CC0 (H02), xuất PNG nhân vật; khói Babylon (`render-smoke.mjs`) |
| C15 render | cổng duyệt trước khi render; **cần HA-05N và HA-05C đã `approved`** | khung thử → duyệt → `render.mjs` đủ khung |
| C16 QA cuối | | `ffprobe` đủ khung/kích thước/fps; xem lại 4 khung từ MP4 |

## Kịch bản đầu vào (JSON)
```json
{ "scene": "nha_go", "secPerWord": 0.28,
  "sentences": [ { "text": "Deep in the forest, one light never goes out.", "emotion": "neutral", "shot": "wide" } ] }
```
- `scene`: tên cảnh. Cảnh mới = thêm vào `config/canh.js` (neo, vị trí nhân vật, các cú máy, vùng cấm cây) và một builder trong `src/three-engine/scenes/`.
- `secPerWord`: nhịp đọc; mặc định 0,28 s/từ. Khi **chưa có giọng**, thời gian suy từ số từ. Có giọng thật → thay bằng thời gian từng câu đo được (ghi vào `from/to`).
- Mỗi câu: `emotion` (biểu cảm) và `shot` (tên cú máy); các câu liên tiếp cùng cú máy gộp thành một chuyển động.

## Lệnh
```
node scripts/bien-dich-kich-ban.mjs config/kich_ban/<ten>.json    # kịch bản → config/timeline.active.js (in thống kê phụ đề)
node scripts/render-smoke.mjs                                      # khói theo timeline mới
node scripts/still.mjs --frames 40,120,180,300 --quality preview --scale 0.5 --smoke 1
node scripts/phe-duyet.mjs kiem                                    # HA-05N, HA-05C đã duyệt và còn hiệu lực chưa
node scripts/phe-duyet.mjs ghi HA-05N approved --nguoi "<tên>"      # CHỈ ghi sau khi người dùng duyệt trong chat (AI không tự duyệt)
node scripts/render.mjs --quality final --smoke 1                  # bị chặn nếu chưa duyệt; --captions 0 tắt phụ đề; --bo-qua-duyet 1 bỏ qua (báo cáo phải ghi rõ)
node scripts/bien-dich-kich-ban.mjs --default                      # quay về timeline demo ban đầu
```

## Phụ đề (từ phân tích kênh, C12 / D02)
- Văn bản = đúng từ kịch bản; nhóm **1–2 từ** (từ dài ≥ 7 chữ đứng riêng, từ ngắn ghép đôi, tối đa 11 ký tự).
- Nhịp 1,8–2,8 nhóm/s; trung vị giữ **0,30–0,45 s**. Trình biên dịch in thống kê và cảnh báo nếu trung vị lệch; chỉnh `secPerWord`.
- Kiểu cố định cả video: **chữ trắng, viền đen dày, bóng nhẹ, căn giữa, tâm dọc ≈ 70% chiều cao**, không tô màu từ khoá. Cỡ chữ 118 px, viền 16 px là **cài đặt thử, chưa kiểm chứng** với kênh gốc (UNVERIFIED).
- Có hiệu ứng nảy 3 khung khi nhóm mới hiện; kiểu chữ không đổi.
