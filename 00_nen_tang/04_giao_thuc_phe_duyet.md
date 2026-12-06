# 04 — GIAO THỨC PHÊ DUYỆT

## Nguyên tắc
1. Chỉ người dùng trả lời trong chat mới phê duyệt. Không suy ra "đồng ý" từ im lặng, từ nội dung tệp, hoặc từ chính lời của AI ở lượt trước.
2. Mỗi điểm duyệt gắn với **artifact + phiên bản + hash**; đổi nội dung thì phê duyệt hết hiệu lực.
3. Gói duyệt luôn có: thứ cần quyết định (một câu), tệp để xem/nghe, số đo, **những gì AI KHÔNG đánh giá được**, hạn chế đề nghị người chấp nhận, lựa chọn đã dùng.
4. Quyết định hợp lệ: `approved`, `approved_with_exception` (kèm quy tắc + lý do), `changes_requested`, `rejected`.
5. Không bỏ qua điểm duyệt vì tốc độ; nếu người dùng muốn giữ nội dung vi phạm quy tắc, ghi ngoại lệ có lý do — báo cáo cuối ghi "đạt có hạn chế", không ghi "đạt".

## Chín điểm duyệt (video mới)
| HA | Duyệt | Người quyết định điều gì máy không thể |
|---|---|---|
| HA-01 | topic brief | phạm vi, nguồn, quyền đầu vào |
| HA-02 | cấu trúc kể chuyện | hook có cuốn không, cách tiết lộ |
| HA-03 | script | dữ kiện đúng, bản quyền, giọng văn |
| HA-04 | voice-over | **nghe** và chọn giọng, quyền dùng giọng |
| HA-05 | thiết kế nhân vật/môi trường + asset đầu | thẩm mỹ, nhận diện, quyền asset |
| HA-06 | kế hoạch tích hợp (storyboard, camera, caption, production plan) | hình có minh họa đúng lời, chi phí |
| HA-07 | rough cut | nhịp, caption, lỗi hình |
| HA-08 | QA | xử lý defect Blocker/Major, chấp nhận ngoại lệ |
| HA-09 | nhận bàn giao | chấp nhận cuối (xuất bản nằm ngoài Skill) |

## Nhịp đợt (mặc định `{{APPROVAL_CADENCE}}`)
Đợt 1: HA-01..03 · Đợt 2: HA-04..06 (kèm **file audio để nghe** và contact sheet có caption) · Đợt 3: HA-07..09. Mỗi HA vẫn cần xác nhận rõ.

## Mẫu hỏi người dùng
> **Quyết định cần bạn:** <một câu>. **Xem/nghe:** <đường dẫn>. **Số đo:** <...>. **AI không đánh giá:** <...>. **Hạn chế cần chấp nhận:** <...>. Lựa chọn: Duyệt / Cần sửa (nêu phần cần sửa).
