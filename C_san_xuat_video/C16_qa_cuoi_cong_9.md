# C16 — Final QA (Gate 9)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C15  ·  **Sau đó:** C17  ·  **Cổng chất lượng:** Gate 9

**Mục tiêu.** QA nhiều lớp, có số đo trên video; xin duyệt HA-08/09.

**Khi nào dùng.** Sau HA-07 (QA chính thức); số đo thử có thể làm trước để trình HA-07.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- render_report
- qa/qa_rules

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
FINAL QA
1. Đo trên VIDEO đã render: định dạng; âm lượng; từ/s; độ phủ caption trong lúc có lời (đo pixel vùng caption); 12 khung mẫu; tỷ lệ cửa sổ 0,5 s đứng yên.
2. qa_report (post_render): QA-IDENT-01…05 (nhân vật đầu trứng viền đen; không gian nhiều lớp; caption đúng định dạng; hook nghịch lý không CTA; voice liên tục đều); mọi Verified Rule có kết quả hoặc not_applicable kèm lý do; skipped_unverified liệt kê TẤT CẢ rule Unverified (không chấm); defects có severity + route_to_module.
3. Chín câu hỏi kiểm tra trong sản xuất (xem D_danh_sach_kiem_tra/D02): ghi rõ câu nào đã kiểm tự động, câu nào cần tôi.
4. decision: pass CHỈ khi không còn blocker/major và mọi mục cần người đã xử lý; nếu có ngoại lệ được chấp nhận → "đạt có hạn chế" + danh sách.
5. Gói HA-08/09: qa_report, sổ hạn chế, video. Quyết định xuất bản nằm ngoài Skill.
````

## Đầu ra

- qa_report
- gate_result Gate 9
- báo cáo giao nộp

## Tiêu chí hoàn thành

- [ ] số đo trên tệp thật
- [ ] Unverified chỉ liệt kê

## Lỗi thường gặp (đã trải qua)

- Ghi "đạt Style Bible" khi còn ngoại lệ
- Chấm rule Unverified

## Chuyển bước

Chỉ sang `C17` khi tôi yêu cầu.
