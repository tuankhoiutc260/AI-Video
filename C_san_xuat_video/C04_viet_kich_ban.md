# C04 — Script generation

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C03  ·  **Sau đó:** C05

**Mục tiêu.** Viết script từng câu: hook, bối cảnh, leo thang, tiết lộ, kết.

**Khi nào dùng.** Sau HA-02.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{TOPIC}}` | Chủ đề video mới (nhóm C) | (điền) |
| `{{TARGET_DURATION}}` | Thời lượng mục tiêu (giây) | 54–67 (giải thích ngắn: 39–47) |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |
| `{{SKILL_DIR}}` | Thư mục Skill video (bộ công cụ tuỳ chọn) (nếu có) để dùng công cụ | {{PROJECT_DIR}}\bo-cong-cu-video |

## Đầu vào cần có

- topic_brief
- story_plan

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
SCRIPT GENERATION cho: {{TOPIC}}
Viết MỚI hoàn toàn (không dùng lại câu/tình huống của video nguồn).
- Từng câu có id (S01…), phase, text, word_count, fact_refs, visual_anchors (kind: object|action|text_in_scene|character + term). Mỗi câu nêu vật/hành động then chốt phải có anchor để sau này có hình minh họa.
- Mật độ lời ≈ thời lượng × 3,4–4,2 từ/s (tham chiếu 3,72); câu trung bình ≈ 9–20 từ; nhịp ngắn–dài xen kẽ.
- Câu đầu: nghịch lý/hành động bất thường, KHÔNG chào hỏi; thông tin bị giữ lại được trả lời TRƯỚC câu cuối; reveal rõ (ví dụ mở bằng "You see," ở khoảng 50–85% thời lượng — chỉ là gợi ý); KHÔNG CTA.
- Chủ đề có tranh cãi: "Legend says…" và nói rõ nghi ngờ trong script.
- Không khẳng định điều chưa có nguồn; fact chưa xác minh giữ nhãn.
Đầu ra: script (payload JSON). Tự đếm từ, ước tính thời lượng, chạy quét CTA/chào hỏi/trùng 5-gram với nguồn trước khi nộp. Nếu có Skill video (bộ công cụ tuỳ chọn) tại {{SKILL_DIR}}: dùng `python scripts/rc_cli.py` (init/submit/gate/approve/…); đọc modules/Mxx_*.md tương ứng; mọi quyết định phong cách kèm Rule ID (--decisions).
````

## Đầu ra

- script.json

## Tiêu chí hoàn thành

- [ ] đủ anchor
- [ ] mật độ lời trong khoảng
- [ ] không CTA
- [ ] không trùng nguồn

## Lỗi thường gặp (đã trải qua)

- Câu quá dài/ngắn đều đều
- Quên anchor nên cảnh không minh họa được

## Chuyển bước

Chỉ sang `C05` khi tôi yêu cầu.
