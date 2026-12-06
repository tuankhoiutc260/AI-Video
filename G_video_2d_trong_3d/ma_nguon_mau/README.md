# Mã nguồn mẫu 2D-trong-3D

Pipeline đầy đủ: Three.js (cảnh) + PixiJS (nhân vật 2D) + Babylon.js (khói) + Remotion (timeline, phụ đề) + FFmpeg. Hai cảnh mẫu: `ga_tau` (ga tàu, đầu máy hơi nước) và `nha_go` (nhà gỗ giữa rừng thu).

## Cần chuẩn bị (không có trong repo)
- `assets/characters/character_neutral.png`, `character_surprised.png`, `character_happy_wave.png` (ảnh 2D của nhân vật, xuất từ kit ở `H_cong_thuc_phong_cach/bo_ve_nhan_vat`), kích thước khớp `CHARACTER.pixel` trong `config/scene.config.js`.
- `assets/textures/` (vân, HDRI `hdri/sky.hdr`, `bark_diff.jpg`, `planks_*`, `brick_*`, `cobble_*`, `slate_*`, `gravel_*`, `ground_*`, `rust_*`) và tên tệp ngắn theo danh sách ở `H02`.
- `npm install` (cài ở đường dẫn ngắn trên Windows), Edge hoặc Chromium, FFmpeg.

## Chạy
```
node scripts/bien-dich-kich-ban.mjs config/kich_ban/vi_du_nha_go.json
node scripts/render-smoke.mjs
node scripts/still.mjs --frames 40,120,180,300 --quality preview --scale 0.5 --smoke 1
node scripts/render.mjs --quality final --smoke 1
```
Thêm cảnh mới: xem `G06`.
