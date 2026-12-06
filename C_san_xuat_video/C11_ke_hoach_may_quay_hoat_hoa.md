# C11 — Camera/animation planning

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C09  ·  **Sau đó:** C12  ·  **Cổng chất lượng:** Gate 6

**Mục tiêu.** Kế hoạch camera, chuyển cảnh, hoạt hình ở mức hiệu ứng nhìn thấy.

**Khi nào dùng.** Sau C09.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- visual_beat_plan
- narrative_timeline

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
CAMERA / ANIMATION PLANNING
- Camera: tên hiệu ứng nhìn thấy (push_in, pull_out, drift_horizontal, drift_vertical, hold); KHÔNG dùng pan/tilt/dolly/orbit; mỗi chuyển động có purpose; khung gần như luôn chuyển động.
- Chuyển cảnh: mặc định cross-dissolve ≥ 5 frame (đã dùng 8), overlay hoặc đẩy camera; cắt cứng ≤ 2/phút trừ khi khai báo biến thể.
- Hoạt hình nhân vật/vật thể: chỉ ở dạng THỬ NGHIỆM có đánh dấu (experimental_used); KHÔNG đặc tả easing/anticipation/follow-through (UNVERIFIED).
- stats kèm định nghĩa cách đếm sự kiện đổi hình (không trộn định nghĩa).
Kiểm câu hỏi "camera và animation có phục vụ nội dung không?": mỗi move có mục đích trả lời được.
````

## Đầu ra

- camera_plan

## Tiêu chí hoàn thành

- [ ] không thuật ngữ máy quay
- [ ] mọi move có purpose
- [ ] experimental khai báo

## Lỗi thường gặp (đã trải qua)

- Đặt easing như yêu cầu phong cách

## Chuyển bước

Chỉ sang `C12` khi tôi yêu cầu.
