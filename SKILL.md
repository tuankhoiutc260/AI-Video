---
name: bo-skill-video-ai
description: Bộ skill dùng chung cho video AI ngắn gồm (A) phân tích một kênh và dựng Style Bible có bằng chứng, (B) thiết kế và xây AI Skill, (C) sản xuất video mới qua 16 bước có cổng chất lượng và phê duyệt, (D) checklist, và (G) dựng video nhân vật 2D trong cảnh 3D bằng Three.js/PixiJS/Babylon.js/Remotion/FFmpeg hoặc Blender cho máy yếu. (H) công thức phong cách nhân vật và bối cảnh. Dùng khi lặp lại quy trình cho kênh/video khác hoặc cần dựng cảnh 2D-trong-3D; không chứa thiết kế nhân vật riêng.
---

# Bộ Skill Video AI — dùng chung

Bộ này là **bản tổng hợp dùng chung** của quy trình làm video AI: prompt nhóm A–C, checklist nhóm D và kỹ năng dựng 2D-trong-3D nhóm G. Mọi thứ đặc thù (thiết kế nhân vật riêng, biến thật của một kênh, ví dụ pilot) đã được tách khỏi bộ này (dự án riêng đặt ở `du_an_rieng/`, không phải một phần của bộ skill).

## Cách dùng (4 bước)
1. **Dán luật**: `00_core/01_MASTER_RULES.md` (khối trong ``` ```) vào đầu phiên hoặc vào `CLAUDE.md`.
2. **Điền biến**: `00_core/00_VARIABLES.md` (hoặc `python tools/render_prompt.py --list` rồi `--set`).
3. **Chạy từng prompt theo thứ tự** trong nhóm, mỗi prompt xong thì **dừng**, đọc báo cáo, quyết định rồi mới sang prompt kế.
4. **Phê duyệt** chỉ bằng lời của bạn trong chat (`00_core/04_APPROVAL_PROTOCOL.md`).

```
python tools/render_prompt.py C04 --set TOPIC="Why airplane windows have a tiny hole" --set LEVEL=B --with-master > prompt.txt
```

## Tôi muốn… → dùng prompt

| Mục tiêu | Prompt |
|---|---|
| Phân tích kênh mới, từ đầu | A01 → A02 → A03 → A04 → A05 → A06 → A07 → A08 (→ A09) |
| Đóng khoảng trống đo được (nghe/caption px/tỷ lệ) | A09 |
| Thiết kế Skill từ Style Bible | B01 → B02 → B03 → B04 |
| Nâng cấp Style Bible an toàn | B05 |
| Làm video mới (có Skill) — nhanh | C00 → C19 |
| Làm video mới — từng bước | C00 → C01 … C16 (C17 khi có lỗi/đổi ý; C18 mỗi đợt duyệt) |
| Chỉ kiểm một video/script có sẵn | C05 (script) / C16 (QA) |
| Sửa lỗi sau khi đã duyệt | C17 |
| Tạo lại phong cách nhân vật / bối cảnh của video mẫu | H00 → H01 → H02 (kèm G03) |
| Dựng video nhân vật 2D trong cảnh 3D | G00 → G01 → G02 → G03 (G04, G05 khi cần) |
| Làm một short có kịch bản + phụ đề từ quy trình C | C00–C08 rồi G06 (biên dịch kịch bản → cú máy, biểu cảm, phụ đề) |
| Tạo nhân vật mới đúng phong cách | H00 + `H_cong_thuc_phong_cach/bo_ve_nhan_vat` (kit + xuất PNG) |
| Duyệt nhân vật / duyệt khung cảnh | `00_nen_tang/04_giao_thuc_phe_duyet.md`: HA-05N (nhân vật xong), HA-05C (trước khi ghép vào video) |
| Thêm một bối cảnh mới | G06 (đăng ký cảnh trong `config/canh.js` + builder trong `three-engine/scenes/`) |
| Dựng video 2D bằng mã (canvas + âm thanh tự tổng hợp) | `cong_cu/video_canvas/` |
| Video đăng lên bị lướt / ít người xem | `D_danh_sach_kiem_tra/D07_hau_kiem_video_ngan_flop.md` |
| Người dùng chê "chi tiết không hợp lý / thiếu chiều sâu" | G03 |

## Bản đồ

```
A_channel_analysis (9)  →  B_skill_design (5)  →  C_video_production (20)
        │                         │                        │
   Style Bible V1           Skill + registry         video + QA + lịch sử
00_core: luật · bằng chứng · môi trường · phê duyệt · mẫu báo cáo   D_checklists · E_examples · tools
```

## Năm điều không được quên
1. Không đoán — đo hoặc ghi UNVERIFIED. 2. Mỗi prompt dừng đúng phạm vi. 3. Không tự duyệt; im lặng ≠ đồng ý. 4. Không render trước khi duyệt kế hoạch. 5. Kiểm đầu ra bằng chương trình rồi mới báo "xong".
