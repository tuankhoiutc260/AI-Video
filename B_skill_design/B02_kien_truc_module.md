# B02 — Kiến trúc module

- **Nhóm:** Thiết kế và xây Skill (Bước 7–8.1)
- **Trước đó:** B01  ·  **Sau đó:** B03

**Mục tiêu.** Thiết kế module độc lập, kiểm thử được, nâng cấp được; hợp đồng dữ liệu JSON.

**Khi nào dùng.** Sau B01.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |

## Đầu vào cần có

- 07_skill_scope.md
- Style Bible

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 7.2 — KIẾN TRÚC MODULE

Đề xuất của tôi (bạn được phép điều chỉnh có lý do): 12 module — Topic Research & Selection; Story Structure Selector; Script Writer; Voice-over Planner; Narrative Timeline Builder; Visual Beat Planner; Character & Environment Designer; Camera & Animation Planner; Caption Planner; Audio-Visual Integrator; Production & Render; Audio-Visual QA. Quy trình đề xuất: Topic → Story → Script → Voice-over → Narrative beat → Word/Sentence timeline → Visual beat plan → AV mapping → Visual timing → Caption timing → Camera/animation → Production → AV QA → Final render.
Việc cần làm: ĐÁNH GIÁ quy trình này (đừng chấp nhận nguyên) — đặc biệt: timeline từng từ chỉ có sau khi có audio (cân nhắc timeline 2 lượt provisional/aligned); voice-over thật hay đặc tả; tạo asset (không xác định) tách khỏi ráp/render; QA nên chạy ở nhiều cổng chứ không chỉ sau render; thiết kế nhân vật/môi trường nên đứng sớm; caption chỉ phụ thuộc script + timing từ nên chạy song song được.
Đầu ra (analysis\step-07-skill-architecture\): 07_skill_architecture.md (nguyên tắc, ánh xạ module, bảng rule→module cho MỌI rule, registry tham số, cách cập nhật Style Bible không phá module, chiến lược kiểm thử), 07_module_specifications.md (mục đích, trách nhiệm, input, output, rule áp dụng, validator, tự động hóa, HA, chế độ độc lập, lỗi, retry), 07_workflow_diagram.md (Mermaid), 07_data_contracts.md (JSON Schema 2020-12 + ví dụ + ràng buộc tham chiếu chéo + mức validation), 07_dependency_map.md (ma trận, tầng song song, vô hiệu hóa), 07_error_handling.md (mã lỗi, lớp retry R0–R4, định tuyến lỗi QA).
Kiểm tra bằng chương trình: DAG không chu trình; mọi rule được gán ≥1 module; mọi ví dụ hợp lệ schema và có ca âm bị từ chối. Ngưỡng số đặt trong registry tham số, KHÔNG trong schema. Dừng và báo cáo.
````

## Đầu ra

- 6 tài liệu 07_* + schemas/ + examples/

## Tiêu chí hoàn thành

- [ ] DAG hợp lệ
- [ ] mọi rule có module
- [ ] ví dụ dương/âm đã chạy

## Lỗi thường gặp (đã trải qua)

- Cứng nhắc theo thứ tự đề xuất
- Nhét số liệu phong cách vào schema
- Quên vòng phản hồi có giới hạn

## Chuyển bước

Chỉ sang `B03` khi tôi yêu cầu.
