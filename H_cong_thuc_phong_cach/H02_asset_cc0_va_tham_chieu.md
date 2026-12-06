# H02 — Asset CC0 và ảnh tham chiếu

## Nguồn
Toàn bộ vật liệu, mô hình và bầu trời lấy từ **Poly Haven (CC0, dùng tự do kể cả thương mại)**. Danh sách tải đầy đủ (200 dòng: kích thước byte, đường dẫn đích, URL) ở `asset_cc0_polyhaven.tsv`, tổng khoảng 523 MB. Tải xong đặt vào thư mục asset của dự án. **Hỏi người dùng trước khi tải.**

## Dùng cho gì
| Nhóm | Mã Poly Haven | Vai trò |
|---|---|---|
| Bầu trời HDRI | `kloppenheim_06_4k`, `autumn_hill_view_4k` | nền + ánh sáng môi trường (chọn bản chiều muộn ấm) |
| Vân đất | `brown_mud_leaves_01`, `forest_leaves_02`, `leaf_scattered_gravel`, `gravel_stones` | mặt đất, ba-lát |
| Vân công trình | `red_brick_03`, `cobblestone_floor_01`, `roof_slates_02`, `weathered_planks` | nhà ga, sân ga, sàn cabin |
| Vân kim loại | `green_metal_rust`, `rusty_metal_02`, `rust_coarse_01` | thân đầu máy, ray |
| Cây, thân | `island_tree_02`, `island_tree_03`, `tree_small_02`, `dead_tree_trunk_02`, `tree_stump_01`, `root_cluster_01` | tham chiếu hình dạng; cây trong cảnh dựng bằng ống + thẻ lá |
| Cỏ, cây nhỏ | `grass_medium_01`, `grass_medium_02`, `fern_02`, `dandelion_01`, `nettle_plant`, `dry_branches_medium_01` | cỏ và thảm thực vật |
| Đá | `boulder_01`, `stone_01`, `rock_moss_set_01`, `rock_moss_set_02` | rải nền |
| Đạo cụ sân ga | `Barrel_02`, `wooden_barrels_01`, `wooden_crate_01`, `Lantern_01`, `painted_wooden_bench`, `vintage_suitcase`, `wall_clock` | trang trí |

Mặc định bản code chỉ cần vài vân và một HDRI (đặt tên ngắn: `sky.hdr`, `brick_diff.jpg`, `bark_diff.jpg`, `gravel_*.jpg`…); không cần tải đủ 523 MB. Chất lượng giảm duyên dáng nếu thiếu: cây/vân thủ tục thay thế.

## Ảnh tham chiếu
`tham_chieu/video_mau_4_khung.jpg` — bốn khung đại diện (S1–S4) từ video mẫu cuối cùng. Dùng để đối chiếu: nếu video mới không có độ nhoè nền, ánh ấm chiều muộn, đầu máy xanh–vàng với bánh xe đen vành thép, thì chưa đạt phong cách. Ảnh này là tham chiếu hình thức, không phải asset để ghép vào video.
