# C14 — Production (asset)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C13  ·  **Sau đó:** C15

**Mục tiêu.** Tạo/nhập asset theo thiết kế; kiểm nhất quán; ghi provenance.

**Khi nào dùng.** Sau HA-05 (thiết kế + asset đầu) — asset đầu tiên có thể làm trước để xin duyệt.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{VISUAL_TOOLCHAIN}}` | Cách tạo hình — do NGƯỜI DÙNG chọn | dựng bằng mã (Python/PIL + ffmpeg) / người dùng cung cấp asset / chỉ lập kế hoạch |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- design_spec
- visual_beat_plan

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
PRODUCTION (ASSET) với {{VISUAL_TOOLCHAIN}}
1. production_plan: mọi tác vụ có automation (FULLY_AUTOMATED / AI_ASSISTED / HUMAN_APPROVAL_REQUIRED / MANUAL) và tool_status THẬT; công cụ chưa có → MANUAL hoặc blocked_by_tools.
2. Tạo asset theo assets_needed (nhân vật với đủ biểu cảm, nền từng location, prop trung tâm nhiều góc); lưu tệp + sha256 + design_ref; provenance + license_status.
3. consistency_checks cho mọi nhân vật (render lặp / so nhiều khung); đây chỉ chứng minh cùng một đặc tả — nhất quán thị giác vẫn cần tôi xem.
4. Sinh lại tối đa 2 lần/asset; hơn nữa → hỏi tôi.
5. Asset chỉ chuyển sang approved SAU HA-05.
{{CPU_POLICY}}.
````

## Đầu ra

- assets/
- asset_manifest
- production_plan

## Tiêu chí hoàn thành

- [ ] mọi asset có provenance
- [ ] tool_status thật

## Lỗi thường gặp (đã trải qua)

- Hứa công cụ chưa tồn tại

## Chuyển bước

Chỉ sang `C15` khi tôi yêu cầu.
