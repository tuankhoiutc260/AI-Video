# rich-clips-prompts

Gom lại toàn bộ ý chính của dự án (Bước 1 → 8.2) thành bộ prompt dùng lại được.

```
rich-clips-prompts/
├─ SKILL.md                     cách dùng, bảng chọn prompt
├─ 00_core/                     biến · luật làm việc · hệ bằng chứng · lưu ý môi trường · giao thức duyệt · mẫu báo cáo
├─ A_channel_analysis/          A01–A09  phân tích kênh → Style Bible
├─ B_skill_design/              B01–B05  thiết kế & xây Skill, nâng cấp Style Bible
├─ C_video_production/          C00–C19  sản xuất video mới (16 bước + revision + gói duyệt + prompt tổng)
├─ D_checklists/                D01 preflight · D02 chín câu hỏi · D03 chín cổng · D04 QA-IDENT & hoàn thành · D05 tái sử dụng · D06 bài học
├─ E_examples/                  biến thật, ví dụ pilot A, kịch bản trao đổi
├─ F_characters/                F01–F08  bộ prompt nhân vật (gọi lại skill round-head-characters)
├─ tools/                       render_prompt.py · validate_pack.py · test_pack.py · values.example.json · builder/
│   └─ round-head-characters/   skill vẽ nhân vật "đầu tròn, thân hạt đậu" (SVG) · người · động vật · anime
└─ index.json                   chỉ mục máy đọc (34 prompt, biến, liên kết)
```

Mỗi prompt có: mục tiêu · khi nào dùng · biến · đầu vào · **khối prompt sao chép** · đầu ra · tiêu chí hoàn thành · lỗi thường gặp · bước tiếp.
Bộ phần mềm tương ứng: `rich-clips-suite` (kiểm tra bằng `python tools/validate_pack.py`).
Tái tạo bộ từ nguồn: `tools/builder/` (`python pp_build.py`).
