# C02 — Topic validation (Gate 1)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C01  ·  **Sau đó:** C03  ·  **Cổng chất lượng:** Gate 1

**Mục tiêu.** Kiểm topic brief và xin duyệt HA-01.

**Khi nào dùng.** Sau C01.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- topic_brief

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
TOPIC VALIDATION (GATE-1)
Chạy kiểm: có IN-01/ý tưởng; có unusual_element + core_mechanism + withheld_info; format 1080x1920 @30; thời lượng nằm trong khoảng 39–67 s (lệch phải có lý do); fact ledger hợp lệ; quyền không blocked (pending/unknown → cảnh báo, phải làm rõ trước khi render); ngôn ngữ khác tiếng Anh → cờ "số liệu chưa hiệu chuẩn".
Kết quả gate: PASS / FAIL / PASS WITH LIMITATIONS theo chính sách mức nghiêm trọng (Blocker luôn FAIL; Major cần tôi chấp nhận).
Gói duyệt HA-01: tóm tắt topic, fact cần tôi xác minh, quyền, hạn chế cần chấp nhận, AI KHÔNG đánh giá được gì (độ cuốn hút). Chờ tôi trả lời — không tự duyệt.
````

## Đầu ra

- gate_result Gate 1
- gói duyệt

## Tiêu chí hoàn thành

- [ ] đúng chính sách PWL
- [ ] không tự duyệt

## Lỗi thường gặp (đã trải qua)

- Cho qua khi quyền còn "unknown"

## Chuyển bước

Chỉ sang `C03` khi tôi yêu cầu.
