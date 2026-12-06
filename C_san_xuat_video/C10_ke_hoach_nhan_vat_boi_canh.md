# C10 — Character & environment planning

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C05  ·  **Sau đó:** C09  ·  **Cổng chất lượng:** Gate 6

**Mục tiêu.** Thiết kế nhân vật và môi trường nhận diện được, nhất quán.

**Khi nào dùng.** Sau HA-03 (song song với giọng).

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{VISUAL_TOOLCHAIN}}` | Cách tạo hình — do NGƯỜI DÙNG chọn | dựng bằng mã (Python/PIL + ffmpeg) / người dùng cung cấp asset / chỉ lập kế hoạch |
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |
| `{{SKILL_DIR}}` | Thư mục Skill video (bộ công cụ tuỳ chọn) (nếu có) để dùng công cụ | {{PROJECT_DIR}}\bo-cong-cu-video |

## Đầu vào cần có

- topic_brief
- story_plan
- script

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
CHARACTER & ENVIRONMENT PLANNING
Nhân vật (mọi nhân vật): hình 2D ĐẦU TRỨNG, viền ĐEN DÀY, tay chân nét mảnh, tay tròn nhỏ; đầu là phần lớn nhất; mặt ghép từ phần tử RỜI (mắt, mày, miệng); bộ biểu cảm lặp lại (half_lidded, wide_eyes, toothy_grin, furrowed_or_gritted); vai trò phân biệt bằng TRANG PHỤC/phụ kiện, KHÔNG bằng hình đầu; màu áo tương phản nền; cùng một thiết kế ở mọi cảnh.
Môi trường: chọn đúng MỘT tier và khai báo (a 3D chi tiết / b stylized / c toon phẳng / d đồ họa nhiều lớp); mỗi location ≥2 lớp + ≥1 kỹ thuật chiều sâu (phối cảnh, tiền cảnh mờ, hậu cảnh mờ, chồng lớp) trừ cảnh đồ họa; logic màu/thời điểm; đạo cụ trung tâm ≥2 góc.
KHÔNG đặt: tỷ lệ số đầu/thân, độ dày viền px, bóng đổ (UNVERIFIED). Mọi asset có provenance + license_status. Với công cụ {{VISUAL_TOOLCHAIN}}: nếu dựng bằng mã, nói rõ chất lượng đơn giản hơn kênh gốc. Đầu ra: design_spec + (khi sản xuất) tệp asset. Nếu có Skill video (bộ công cụ tuỳ chọn) tại {{SKILL_DIR}}: dùng `python scripts/rc_cli.py` (init/submit/gate/approve/…); đọc modules/Mxx_*.md tương ứng; mọi quyết định phong cách kèm Rule ID (--decisions).
````

## Đầu ra

- design_spec
- bảng nhân vật/nền (khi sản xuất)

## Tiêu chí hoàn thành

- [ ] đủ phần tử mặt rời
- [ ] vai trò bằng trang phục
- [ ] một tier khai báo

## Lỗi thường gặp (đã trải qua)

- Thêm tỷ lệ số vì "trông đẹp"
- Đổi hình đầu để phân vai

## Chuyển bước

Chỉ sang `C09` khi tôi yêu cầu.
