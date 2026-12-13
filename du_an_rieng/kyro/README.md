# Kyro — dự án riêng

Thiết kế nhân vật và nội dung của một kênh cụ thể. Phần dùng chung nằm ở `cong_cu/video_canvas/`, kit vẽ ở `H_cong_thuc_phong_cach/bo_ve_nhan_vat/`.
Bài học từ đợt đăng đầu: `D_danh_sach_kiem_tra/D07_hau_kiem_video_ngan_flop.md`.

| Thư mục | Nội dung |
|---|---|
| `nhan_vat/` | Kyro (biểu cảm, dáng) và bối cảnh từng thiên thể |
| `video_30s/` | Bản 30 giây, đơn vị feet |
| `video_dai/` | Bản 84,5 giây (đã đăng thử) |
| `anh/` | Ảnh đại diện, ảnh bìa và mã tạo ra chúng |
| `tai_lieu/` | Prompt sản xuất, lời đọc |

Dựng lại (chạy từ gốc repo; bỏ tham số cuối nếu không có giọng đọc):

```
bash cong_cu/video_canvas/dung_video.sh du_an_rieng/kyro/video_30s short.html out/tam out/kyro_30s.mp4 giong.mp3
```

Video đầu tiên đã đăng: `video_dai/kyro_01.mp4` (bản nén để đẩy được lên GitHub; bản gốc 24 MB giữ trên máy).

Không lưu trong repo: các video render khác, file giọng đọc gốc (quyền sử dụng theo gói của công cụ tạo giọng), các bản nháp nhân vật cũ.
