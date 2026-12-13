# bo-skill-video-ai

Bộ skill **dùng chung** để làm video AI ngắn: phân tích kênh, thiết kế skill, sản xuất video có cổng duyệt, và dựng video nhân vật 2D trong cảnh 3D. Phần dùng chung không chứa thiết kế nhân vật riêng hay dữ liệu của một kênh cụ thể; những thứ đó nằm riêng trong `du_an_rieng/`.

```
bo-skill-video-ai/
├─ SKILL.md                         cách dùng, bảng chọn prompt
├─ 00_nen_tang/                     biến · luật chủ đạo · bằng chứng & phân loại · lưu ý môi trường · giao thức phê duyệt · mẫu báo cáo
├─ A_phan_tich_kenh/                A01–A09  phân tích kênh → Style Bible
├─ B_thiet_ke_skill/                B01–B05  thiết kế & xây Skill, nâng cấp Style Bible
├─ C_san_xuat_video/                C00–C19  sản xuất video mới (16 bước + chỉnh sửa + gói duyệt + prompt tổng)
├─ D_danh_sach_kiem_tra/            D01 kiểm tra trước khi chạy · D02 chín câu hỏi · D03 cổng chất lượng · D04 QA & hoàn thành · D05 tái sử dụng · D06 bài học · D07 hậu kiểm video ngắn không đạt
├─ G_video_2d_trong_3d/             G00–G06  video nhân vật 2D trong cảnh 3D; G06 nối quy trình C với 2D-trong-3D (kịch bản → cú máy, biểu cảm, phụ đề)
│   └─ ma_nguon_mau/                pipeline chạy được: 2 cảnh mẫu (ga_tau, nha_go), biên dịch kịch bản, phụ đề, DOF, render/encode, khói Babylon
├─ H_cong_thuc_phong_cach/          H00 phong cách nhân vật · H01 phong cách bối cảnh (số liệu thật) · H02 asset CC0 + ảnh tham chiếu · bo_ve_nhan_vat (kit vẽ nhân vật + xuất PNG)
├─ cong_cu/                         video_canvas (dựng video 2D) · render_prompt.py · validate_pack.py · test_pack.py · values.example.json
├─ du_an_rieng/                     dự án của từng kênh (nhân vật, video, tài liệu riêng)
└─ index.json                       chỉ mục máy đọc (34 prompt, biến, liên kết)
```

Mỗi prompt A–C có: mục tiêu · khi nào dùng · biến · đầu vào · **khối prompt sao chép** · đầu ra · tiêu chí hoàn thành · lỗi thường gặp · bước tiếp.
Kiểm tra toàn vẹn: `python cong_cu/validate_pack.py` và `python cong_cu/test_pack.py`.
