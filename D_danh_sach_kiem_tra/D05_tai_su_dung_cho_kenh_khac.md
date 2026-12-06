# D05 — TÁI SỬ DỤNG CHO KÊNH/PHONG CÁCH KHÁC

## Cái gì GIỮ nguyên (độc lập với kênh)
Luật làm việc (01_luat_chu_dao), hệ bằng chứng, giao thức duyệt, kiến trúc 14 module, 9 cổng, quy trình revision, kho artifact/hash, quy trình pilot 16 bước, bộ công cụ sản xuất (vẽ 2D, SAPI, whisper, ffmpeg) khi kiểu hình phù hợp.

## Cái gì phải ĐỔI (riêng kênh)
| Thành phần | Việc phải làm |
|---|---|
| Style Bible | chạy lại nhóm A với kênh mới (A01→A08); không dùng số liệu kênh cũ |
| Registry tham số + rule | dựng lại từ Style Bible mới (B05/maintenance); ngưỡng HARD chỉ từ Verified Rule |
| Hằng số định danh trong schema | nhân vật (đầu trứng, viền dày), caption (kiểu, vị trí), danh sách tier môi trường, template cấu trúc — thay bằng đặc điểm CORE của kênh mới |
| Validator | chỉnh các kiểm theo rule mới; thêm/bớt kiểm; chạy lại ca đột biến |
| Bộ vẽ (`rcdraw`, `scenelib`) | thay nếu kênh mới có phong cách hình khác (ảnh thật, 3D, anime…) |
| Từ điển quét (CTA, chào hỏi) | đổi theo ngôn ngữ kênh |
| Chỉ mục băm nguồn | dựng lại từ phiên âm của kênh mới |
| Tham số ngôn ngữ | ngôn ngữ ≠ tiếng Anh: số từ/s, từ/nhóm chưa hiệu chuẩn — đo lại ở A06/A09 |

## Thứ tự khuyến nghị
A01 → A09 (kênh mới) → B05 (dựng lại registry/validator) → chạy bộ test + hồi quy trên video mẫu → C00 → C01…C16 cho video đầu tiên (pilot) → B05 điều chỉnh theo bài học.

## Khi chỉ đổi CHỦ ĐỀ (cùng kênh/Style Bible)
Chỉ nhóm C: C00 → C16 (hoặc C19). Không cần chạy lại A/B.
