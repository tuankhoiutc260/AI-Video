# C07 — Narrative beat analysis

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C05  ·  **Sau đó:** C08

**Mục tiêu.** Chia script thành beat (nhóm câu cùng mục đích) và gắn withholds/answers.

**Khi nào dùng.** Song song với C06 sau HA-03.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- script
- story_plan

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
NARRATIVE BEAT ANALYSIS
Nhóm câu thành beat (mỗi beat một mục đích: nêu tình huống, leo thang, đổi hướng, tiết lộ, hệ quả, kết). Mỗi beat: id, sentence_ids, phase, key_terms, withholds (fact bị giữ lại), answers (fact được trả lời). Beat chia MỌI câu đúng một lần; beat chứa câu trả lời của withheld_info phải có answers. Kiểm: thông tin bị giữ lại luôn được trả lời trước câu cuối. Đầu ra nằm trong narrative_timeline (xem C08).
````

## Đầu ra

- danh sách beat

## Tiêu chí hoàn thành

- [ ] beat phủ mọi câu
- [ ] withholds/answers khớp

## Lỗi thường gặp (đã trải qua)

- Beat chia theo độ dài thay vì theo mục đích

## Chuyển bước

Chỉ sang `C08` khi tôi yêu cầu.
