# D02 — CHÍN CÂU HỎI KIỂM TRA TRONG SẢN XUẤT VIDEO

| # | Câu hỏi | Cách kiểm | Tự động? | Ai chốt |
|---|---|---|---|---|
| 1 | Có giữ được nhận diện nhân vật? | cùng đặc tả nhân vật ở mọi cảnh; render lặp cho kết quả giống hệt; xem bảng nhân vật + contact sheet (đầu trứng, viền đen, mặt rời, trang phục phân vai) | một phần (cấu trúc) | người dùng ở HA-05 |
| 2 | Có giữ được phong cách môi trường? | một tier khai báo; ≥2 lớp + kỹ thuật chiều sâu mỗi location; palette nhất quán | một phần | HA-05 |
| 3 | Hình minh họa đúng lời thoại? | mỗi visual_anchor → một cảnh; `illustration_map` lệch ≤ 1 s cho ≥ 90% | có | tự động + HA-06 |
| 4 | Storytelling có tạo curiosity gap? | hook nghịch lý; thông tin bị giữ lại; có câu trả lời trước câu cuối | cấu trúc: có; độ cuốn hút: không | HA-02 |
| 5 | Reveal có đủ rõ? | beat `answers` khớp `withholds`; câu reveal nêu cơ chế trực tiếp | cấu trúc: có; độ rõ: không | HA-03 |
| 6 | Caption có dễ đọc? | trắng viền đen dày, tâm ≈70% chiều cao, 1–2 từ, 1,8–2,8 nhóm/s, giữ trung vị 0,30–0,45 s, không lời nào thiếu caption; xem khung có caption; đo pixel trên video | số liệu: có; "dễ đọc": quan sát | HA-07 |
| 7 | Timing có hợp lý? | 3,4–4,2 từ/s, ngắt nghỉ ≲0,25 s, âm lượng −19…−16 dB/đỉnh ≤ −1,7 dB, thời lượng 39–67 s | có | tự động |
| 8 | Camera và animation phục vụ nội dung? | mỗi chuyển động có `purpose`; không cắt cứng dày; animation thử nghiệm có khai báo | quy tắc: có; hiệu quả: không | HA-06/07 |
| 9 | Audio–Visual có đồng bộ? | `av_map` (spoken_at vs shown_at); chuyển cảnh gần ranh giới câu (ưu tiên); xem rough cut | số liệu: có; cảm nhận: không | HA-07 |

Quy tắc: câu nào cần phán đoán của người thì AI **không tuyên bố đạt** — chỉ trình bằng chứng và hỏi.
