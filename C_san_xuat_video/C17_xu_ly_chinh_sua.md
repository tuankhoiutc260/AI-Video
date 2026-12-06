# C17 — Revision handling

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C16  ·  **Sau đó:** —

**Mục tiêu.** Sửa lỗi/đổi ý đúng chỗ, không chạy lại module không liên quan.

**Khi nào dùng.** Khi gate fail, bị từ chối, QA có defect, hoặc tôi đổi ý.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{REVISION_ID}}` | Mã revision đang mở | REV-001 |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- artifact bị lỗi
- nguyên nhân

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
REVISION {{REVISION_ID}}
1. Xác định module gây lỗi: chạy lại validator từ upstream xa nhất; module xa nhất còn fail là gốc; nếu mọi upstream hợp lệ nhưng đầu vào đổi sau khi tạo → lỗi ở upstream đã đổi (stale), không phải module hiện tại.
2. Dữ liệu bị ảnh hưởng: bao đóng phụ thuộc, thu hẹp theo phần tử (câu/cảnh/shot/nhóm caption/asset). Thời lượng đổi → chỉ tính lại thời gian, không sinh lại nội dung trừ khi lệch > ngưỡng.
3. Tạo revision (trigger, root, changed, rerun_plan: regenerate / incremental / revalidate_only / skip_unaffected, approvals_invalidated) và HIỂN THỊ kế hoạch cho tôi nếu ảnh hưởng ≥3 module.
4. Sửa ở nguồn (artifact đã khóa chỉ ghi qua revision); sinh lại av_map TRONG revision nếu M11 bị stale.
5. Kiểm lại phụ thuộc theo thứ tự: validator trước — pass thì carry-forward (phê duyệt giữ nguyên nếu hash phần được duyệt không đổi), fail thì sinh lại.
6. Đánh giá lại gate bị ảnh hưởng; gửi duyệt lại HA bị mất hiệu lực; đóng revision khi không còn stale/invalid. Quá 3 vòng QA → dừng và hỏi tôi.
````

## Đầu ra

- revision_record
- lịch sử revision

## Tiêu chí hoàn thành

- [ ] module không liên quan không bị chạy lại
- [ ] HA mất hiệu lực đúng chỗ

## Lỗi thường gặp (đã trải qua)

- Vá ở hạ lưu
- Quên đóng revision nên job kẹt ITERATION

## Chuyển bước

Kết thúc chuỗi (hoặc quay lại bước phù hợp).
