---
name: rich-clips-prompts
description: Bộ prompt tái sử dụng để (A) phân tích một kênh video ngắn và dựng Style Bible có bằng chứng, (B) thiết kế và xây AI Skill từ Style Bible, (C) sản xuất video mới qua 16 bước có cổng chất lượng và phê duyệt của người dùng. Gồm luật làm việc, hệ bằng chứng, giao thức duyệt, 34 prompt sao chép được, checklist, ví dụ và công cụ điền biến. Dùng khi muốn lặp lại quy trình Rich Clips cho video/kênh khác.
---

# Rich Clips — Bộ Prompt

Bộ này là **phiên bản prompt của toàn bộ quy trình** đã chạy ở dự án Rich Clips (Bước 1 → 8.2). Không cần Skill phần mềm để dùng; nếu có `rich-clips-suite`, các prompt nhóm C dùng công cụ của nó.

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

## Bản đồ

```
A_channel_analysis (9)  →  B_skill_design (5)  →  C_video_production (20)
        │                         │                        │
   Style Bible V1           Skill + registry         video + QA + lịch sử
00_core: luật · bằng chứng · môi trường · phê duyệt · mẫu báo cáo   D_checklists · E_examples · tools
```

## Năm điều không được quên
1. Không đoán — đo hoặc ghi UNVERIFIED. 2. Mỗi prompt dừng đúng phạm vi. 3. Không tự duyệt; im lặng ≠ đồng ý. 4. Không render trước khi duyệt kế hoạch. 5. Kiểm đầu ra bằng chương trình rồi mới báo "xong".
