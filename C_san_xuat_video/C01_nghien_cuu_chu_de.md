# C01 — Topic research

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C00  ·  **Sau đó:** C02

**Mục tiêu.** Biến chủ đề thành topic brief có sổ dữ kiện và ghi chú nghiên cứu.

**Khi nào dùng.** Sau C00 (chủ đề đã duyệt).

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{TOPIC}}` | Chủ đề video mới (nhóm C) | (điền) |
| `{{LEVEL}}` | Mức chủ đề: A đơn giản / B giải thích cơ chế / C kể chuyện phức tạp | A |
| `{{TARGET_DURATION}}` | Thời lượng mục tiêu (giây) | 54–67 (giải thích ngắn: 39–47) |
| `{{CONTENT_LANGUAGE}}` | Ngôn ngữ nội dung video | en |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |
| `{{SKILL_DIR}}` | Thư mục Skill video (bộ công cụ tuỳ chọn) (nếu có) để dùng công cụ | {{PROJECT_DIR}}\bo-cong-cu-video |

## Đầu vào cần có

- chủ đề đã duyệt

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
TOPIC RESEARCH cho: {{TOPIC}} (mức {{LEVEL}}, ngôn ngữ {{CONTENT_LANGUAGE}}, thời lượng {{TARGET_DURATION}}).
1. Tìm nguồn (tìm kiếm web, chế độ thường); GHI LẠI nguồn nhưng KHÔNG chép văn bản. Chưa mở toàn văn thì nói rõ.
2. Xác định: unusual_element (hành động/khẳng định bất thường), core_mechanism (cơ chế thật), withheld_info (điều bị giữ lại đến sau).
3. Sổ dữ kiện (fact ledger): mỗi dữ kiện một dòng; verification = sourced_unverified (có nguồn nhưng chưa ai xác minh) | unverified | verified_by_human (CHỈ khi tôi nói đã xác minh) | disputed (có tranh cãi — sẽ làm hỏng gate script, nên viết "Legend says" và ghi sourced_unverified kèm lưu ý).
4. Chủ đề có tranh cãi lịch sử: nêu rõ mức nghi ngờ, kể kiểu "truyền thuyết", kết bằng điều chưa chắc chắn.
5. Quyền (rights) từng mục: origin + license_status (cleared/pending/unknown/blocked) — KHÔNG tự điền cleared.
6. Ghi chú nghiên cứu: nguồn, khác biệt giữa các nguồn, cái tôi cần tự xác minh.
Đầu ra: research\research_notes.md + topic_brief (payload JSON). Nếu có Skill video (bộ công cụ tuỳ chọn) tại {{SKILL_DIR}}: dùng `python scripts/rc_cli.py` (init/submit/gate/approve/…); đọc modules/Mxx_*.md tương ứng; mọi quyết định phong cách kèm Rule ID (--decisions).
````

## Đầu ra

- research/research_notes.md
- topic_brief.json

## Tiêu chí hoàn thành

- [ ] mọi dữ kiện có nhãn xác minh
- [ ] nguồn là liên kết, không chép văn bản
- [ ] quyền chưa tự điền cleared

## Lỗi thường gặp (đã trải qua)

- Dùng nhãn disputed rồi bị chặn ở gate script
- Chép đoạn văn từ nguồn

## Chuyển bước

Chỉ sang `C02` khi tôi yêu cầu.
