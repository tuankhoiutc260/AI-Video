# F_characters — Bộ prompt nhân vật "đầu tròn, thân hạt đậu"

Gọi lại việc vẽ nhân vật trong bất kỳ phiên nào. Bộ máy vẽ và tài liệu nằm ở [`tools/round-head-characters/`](https://github.com/tuankhoiutc260/AI-Video/tree/master/tools/round-head-characters); các prompt dưới đây trỏ thẳng tới đó.

## Gọi nhanh trong phiên mới

Dán một dòng (thay phần trong ngoặc):

```text
Đọc https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/F_characters/F01_khoi_dong_phien.md và làm theo khối Prompt trong đó, rồi làm tiếp prompt F0x cùng thư mục với: <thông tin nhân vật>.
```

Hoặc mở tệp prompt bên dưới, chép khối **Prompt** (F01 trước, rồi prompt việc cần làm), thay `{{BIẾN}}`.

## Danh sách prompt

| Mã | Việc | Tệp |
|---|---|---|
| F01 | Khởi động phiên: nạp skill từ GitHub, dựng thư mục | [F01](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F01_khoi_dong_phien.md) |
| F02 | Tạo nhân vật người từ mô tả | [F02](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F02_tao_nhan_vat_tu_mo_ta.md) |
| F03 | Chuyển ảnh người thật thành nhân vật | [F03](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F03_nhan_vat_tu_anh.md) |
| F04 | Nhân vật động vật (đúng dáng thú) | [F04](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F04_dong_vat.md) |
| F05 | Nhân vật anime + trạng thái biến hình | [F05](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F05_anime_trang_thai.md) |
| F06 | Thêm cảm xúc / linh kiện mới vào thư viện | [F06](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F06_cam_xuc_linh_kien_moi.md) |
| F07 | Vòng góp ý, sửa, cập nhật repo | [F07](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F07_gop_y_sua_va_cap_nhat_repo.md) |
| F08 | Xuất PNG nền trong suốt, nối vào quy trình video (C10/C14) | [F08](https://github.com/tuankhoiutc260/AI-Video/blob/master/F_characters/F08_xuat_png_dua_vao_video.md) |

## Bản đồ tài liệu trên GitHub

| Cần gì | Mở |
|---|---|
| Quy trình 6 bước, preset, luật | [SKILL.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/SKILL.md) |
| Quy tắc phong cách (nét, bóng, chi tiết) | [references/style-guide.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/style-guide.md) |
| Mọi trường cấu hình, đăng ký linh kiện | [references/kit-api.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/kit-api.md) |
| Thiết kế đa dạng: tuổi, nghề, màu da, động vật, anime, từ ảnh | [references/design-recipes.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/design-recipes.md) |
| Bộ máy vẽ / dàn trang | [assets/kit.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/kit.js) · [assets/sheet.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/sheet.js) |
| Mẫu người / động vật / anime | [assets/examples/characters.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/characters.js) · [assets/examples/animals.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/animals.js) · [assets/examples/anime.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/anime.js) |
| Trang tổng hợp đánh số (để góp ý) | [assets/examples/all.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/all.html) |
| Ví dụ mở rộng linh kiện | [assets/examples/extend.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/extend.html) |
| Bản v3 đã duyệt (không sửa) | [assets/examples/character_sheet_v3.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/character_sheet_v3.html) |
| Xuất PNG | [assets/export.html](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/export.html) · [scripts/export_png.py](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/scripts/export_png.py) |

## Luật chung

- Phong cách cố định ở cách vẽ, không giới hạn nội dung: người mọi tuổi, nghề, màu da; động vật; anime; robot; giả tưởng.
- Động vật luôn dùng `animal` — không vẽ thú như người.
- Nhân vật từ ảnh người thật: giữ ở máy, không đưa lên repo công khai.
- Nhân vật có bản quyền: chỉ thử nghiệm riêng; video công khai dùng nhân vật gốc cùng thể loại.
- Trang cần mạng (perfect-freehand) và phải mở qua `python -m http.server`.
