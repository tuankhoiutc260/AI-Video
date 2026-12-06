# C09 — Visual beat planning

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C08  ·  **Sau đó:** C10

**Mục tiêu.** Gán cảnh, cỡ cảnh, nhân vật, vật thể và hình minh họa cho từng câu/anchor.

**Khi nào dùng.** Sau timeline provisional và thiết kế (C10).

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |
| `{{SKILL_DIR}}` | Thư mục Skill video (bộ công cụ tuỳ chọn) (nếu có) để dùng công cụ | {{PROJECT_DIR}}\bo-cong-cu-video |

## Đầu vào cần có

- narrative_timeline
- design_spec
- script

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
VISUAL BEAT PLANNING
Mỗi beat ≥1 cảnh: location_id/characters/props phải có trong design_spec; shot_size dùng đủ face_close, object_close, wide (xen kẽ); mỗi visual_anchor → một mục illustrates {term, sentence_id, target_time_s trong beat ± 1 s}; tỷ lệ anchor có hình ≥ 90%; khung đầu có nhân vật hoặc đạo cụ gây tò mò và THAY ĐỔI khung ≤ 5 s (mục tiêu ≈ 3 s); thông tin quan trọng có chữ trong cảnh. Không minh họa được → script_feedback (tối đa 2 vòng về C04, qua revision). Cảnh sơ đồ phẳng khai báo graphic_scene.
Kiểm 9 câu hỏi (mục Hình minh họa đúng lời?) bằng illustration_map. Nếu có Skill video (bộ công cụ tuỳ chọn) tại {{SKILL_DIR}}: dùng `python scripts/rc_cli.py` (init/submit/gate/approve/…); đọc modules/Mxx_*.md tương ứng; mọi quyết định phong cách kèm Rule ID (--decisions).
````

## Đầu ra

- visual_beat_plan

## Tiêu chí hoàn thành

- [ ] coverage ≥ ngưỡng
- [ ] đủ cỡ cảnh
- [ ] first_frame ổn

## Lỗi thường gặp (đã trải qua)

- Bỏ anchor không ghi lý do
- Khung đầu rỗng

## Chuyển bước

Chỉ sang `C10` khi tôi yêu cầu.
