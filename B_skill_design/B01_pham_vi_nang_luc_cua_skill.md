# B01 — Phạm vi & năng lực của Skill

- **Nhóm:** Thiết kế và xây Skill (Bước 7–8.1)
- **Trước đó:** A08  ·  **Sau đó:** B02

**Mục tiêu.** Xác định Skill làm gì, không làm gì, ai duyệt, tiêu chí nghiệm thu.

**Khi nào dùng.** Sau khi có Style Bible.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{STYLE_BIBLE_PATH}}` | Style Bible đã chốt (đầu vào của các prompt nhóm B, C) | {{PROJECT_DIR}}\analysis\step-06-style-bible\06_style_bible_v1.md |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- Style Bible + traceability

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 7.1 — PHẠM VI VÀ NĂNG LỰC CỦA SKILL (chỉ thiết kế, chưa viết Skill)

Đầu vào: {{STYLE_BIBLE_PATH}} và các tài liệu bước 6. Đầu ra: analysis\step-07-skill-architecture\07_skill_scope.md gồm:
1. Mục đích Skill; 2. Người dùng mục tiêu; 3. Hợp đồng đầu vào (IN-01…): chủ đề, ý tưởng, script có sẵn, voice-over có sẵn, tài liệu nghiên cứu, hình tham khảo, asset, thời lượng/định dạng, ngôn ngữ, khai báo lựa chọn linh hoạt — mỗi mục: bắt buộc?, dùng để làm gì, ràng buộc;
4. Hợp đồng đầu ra (OUT-01…): topic brief, story structure, script, voice-over spec, timeline, visual plan, character/environment spec, camera plan, caption timeline, AV map, production plan, render, QA report, traceability — kèm Rule ID liên quan;
5. Năng lực lõi (CAP-xx) và phân loại tự động hóa từng nhiệm vụ (T-xx): FULLY AUTOMATED / AI-ASSISTED / HUMAN APPROVAL REQUIRED / MANUAL — có lý do;
6. Điểm phải có người duyệt (HA-01…09): sau topic, structure, script, voice (nghe), thiết kế/asset, kế hoạch tích hợp, rough cut, QA, nhận bàn giao;
7. Non-goals (không dự đoán lượt xem, không đăng bài, không sao chép nội dung kênh nguồn, không khẳng định sự thật thay người...);
8. Hạn chế đã biết (L-xx), gồm mọi khoảng trống G-## và rule Unverified;
9. Tiêu chí nghiệm thu (AC-xx) đo được.
Quy tắc: nhiệm vụ phụ thuộc công cụ phải ghi "phụ thuộc công cụ"; không giả định công cụ có sẵn. Dừng và báo cáo.
````

## Đầu ra

- 07_skill_scope.md

## Tiêu chí hoàn thành

- [ ] mọi T-xx có lớp tự động hóa
- [ ] có đủ 9 điểm duyệt
- [ ] AC đo được

## Lỗi thường gặp (đã trải qua)

- Hứa năng lực mà Style Bible chưa chứng minh (giọng, nhạc, tỷ lệ số)

## Chuyển bước

Chỉ sang `B02` khi tôi yêu cầu.
