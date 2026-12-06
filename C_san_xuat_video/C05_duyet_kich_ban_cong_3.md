# C05 — Script review (Gate 3)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C04  ·  **Sau đó:** C06  ·  **Cổng chất lượng:** Gate 3

**Mục tiêu.** Kiểm script bằng validator + xin duyệt HA-03.

**Khi nào dùng.** Sau C04.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- script

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
SCRIPT REVIEW (GATE-3)
1. Chạy validator: hook không chào hỏi; không CTA (quét lại, không tin tự khai báo); withheld trả lời trước câu cuối; mật độ lời; câu trung bình; trùng nguồn (5-gram); fact_refs thuộc sổ; anchor mỗi câu.
2. Tự đọc lại như người xem: curiosity gap có thật không? reveal có đủ rõ không? câu nào thừa? (ghi nhận xét, KHÔNG tự sửa nội dung đã chạy validator mà không nộp lại).
3. Gói duyệt HA-03: script đầy đủ + fact cần xác minh (T-08) + bản quyền (T-09) + giọng văn. Fact chưa xác minh = hạn chế Major, cần tôi chấp nhận rõ ràng.
Không tự duyệt. Nếu tôi yêu cầu sửa: dùng revision (xem C17), đừng tạo script song song.
````

## Đầu ra

- gate_result Gate 3
- gói duyệt

## Tiêu chí hoàn thành

- [ ] kết quả từng validator
- [ ] fact cần xác minh nêu rõ

## Lỗi thường gặp (đã trải qua)

- Chỉ báo "ổn" mà không chạy validator

## Chuyển bước

Chỉ sang `C06` khi tôi yêu cầu.
