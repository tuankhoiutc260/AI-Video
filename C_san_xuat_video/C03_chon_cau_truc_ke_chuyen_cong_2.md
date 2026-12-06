# C03 — Story structure selection (Gate 2)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C02  ·  **Sau đó:** C04  ·  **Cổng chất lượng:** Gate 2

**Mục tiêu.** Chọn hook, cấu trúc, cách tiết lộ, kết; ngân sách pha.

**Khi nào dùng.** Sau HA-01.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{LEVEL}}` | Mức chủ đề: A đơn giản / B giải thích cơ chế / C kể chuyện phức tạp | A |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |
| `{{SKILL_DIR}}` | Thư mục Skill video (bộ công cụ tuỳ chọn) (nếu có) để dùng công cụ | {{PROJECT_DIR}}\bo-cong-cu-video |

## Đầu vào cần có

- topic_brief đã duyệt
- Style Bible mục 05

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
STORY STRUCTURE
Chọn và GIẢI THÍCH (rationale) + nêu phương án đã loại:
- Hook: unusual_action | paradox_claim | conditional | challenge; câu đầu không chào hỏi, có yếu tố bất thường (STY-CORE-001); withheld_info_ref trỏ về fact trong sổ.
- Cấu trúc: five_phase (mặc định: hook / bối cảnh / leo thang / tiết lộ / kết, tỷ trọng tham chiếu ≈ 8/18/38/27/9%); explainer_short (giải thích ngắn, bỏ pha leo thang); biến thể OPTIONAL (mid_reveal, implicit_reveal, escalation_chain...) PHẢI khai báo.
- Tiết lộ: lời/hình/hỗn hợp; sớm/giữa/muộn. Kết: giải thích đóng / đảo chiều / cao trào hình / câu hỏi. KHÔNG CTA (STY-CORE-003).
- Ngân sách pha: share từng pha (tổng 1 ± 0,01), mục tiêu giây + số từ.
Lưu ý: không có quy tắc chọn cấu trúc theo chủ đề (rule Unverified STY-UNV-001) — đây là quyết định của tôi; bạn chỉ đề xuất.
Đầu ra: story_plan. Chạy GATE-2; gói duyệt HA-02. Nếu có Skill video (bộ công cụ tuỳ chọn) tại {{SKILL_DIR}}: dùng `python scripts/rc_cli.py` (init/submit/gate/approve/…); đọc modules/Mxx_*.md tương ứng; mọi quyết định phong cách kèm Rule ID (--decisions).
````

## Đầu ra

- story_plan
- gate_result Gate 2

## Tiêu chí hoàn thành

- [ ] có rationale + phương án thay thế
- [ ] cta_present=false
- [ ] biến thể OPT đã khai báo

## Lỗi thường gặp (đã trải qua)

- Tuyên bố "cấu trúc X đúng cho chủ đề Y" như quy tắc đã xác minh

## Chuyển bước

Chỉ sang `C04` khi tôi yêu cầu.
