# -*- coding: utf-8 -*-
"""Part 3: track B - design and build the AI skill (Steps 7-8.1)."""
from pp_core import P

P('B01', 'B', 'Phạm vi & năng lực của Skill', 'Xác định Skill làm gì, không làm gì, ai duyệt, tiêu chí nghiệm thu.',
  'Sau khi có Style Bible.', ['STYLE_BIBLE_PATH', 'PROJECT_DIR'], ['Style Bible + traceability'],
  """
BƯỚC 7.1 — PHẠM VI VÀ NĂNG LỰC CỦA SKILL (chỉ thiết kế, chưa viết Skill)

Đầu vào: {{STYLE_BIBLE_PATH}} và các tài liệu bước 6. Đầu ra: analysis\\step-07-skill-architecture\\07_skill_scope.md gồm:
1. Mục đích Skill; 2. Người dùng mục tiêu; 3. Hợp đồng đầu vào (IN-01…): chủ đề, ý tưởng, script có sẵn, voice-over có sẵn, tài liệu nghiên cứu, hình tham khảo, asset, thời lượng/định dạng, ngôn ngữ, khai báo lựa chọn linh hoạt — mỗi mục: bắt buộc?, dùng để làm gì, ràng buộc;
4. Hợp đồng đầu ra (OUT-01…): topic brief, story structure, script, voice-over spec, timeline, visual plan, character/environment spec, camera plan, caption timeline, AV map, production plan, render, QA report, traceability — kèm Rule ID liên quan;
5. Năng lực lõi (CAP-xx) và phân loại tự động hóa từng nhiệm vụ (T-xx): FULLY AUTOMATED / AI-ASSISTED / HUMAN APPROVAL REQUIRED / MANUAL — có lý do;
6. Điểm phải có người duyệt (HA-01…09): sau topic, structure, script, voice (nghe), thiết kế/asset, kế hoạch tích hợp, rough cut, QA, nhận bàn giao;
7. Non-goals (không dự đoán lượt xem, không đăng bài, không sao chép nội dung kênh nguồn, không khẳng định sự thật thay người...);
8. Hạn chế đã biết (L-xx), gồm mọi khoảng trống G-## và rule Unverified;
9. Tiêu chí nghiệm thu (AC-xx) đo được.
Quy tắc: nhiệm vụ phụ thuộc công cụ phải ghi "phụ thuộc công cụ"; không giả định công cụ có sẵn. Dừng và báo cáo.
""",
  ['07_skill_scope.md'], ['mọi T-xx có lớp tự động hóa', 'có đủ 9 điểm duyệt', 'AC đo được'], ['Hứa năng lực mà Style Bible chưa chứng minh (giọng, nhạc, tỷ lệ số)'], 'A08', 'B02')

P('B02', 'B', 'Kiến trúc module', 'Thiết kế module độc lập, kiểm thử được, nâng cấp được; hợp đồng dữ liệu JSON.',
  'Sau B01.', ['PROJECT_DIR'], ['07_skill_scope.md', 'Style Bible'],
  """
BƯỚC 7.2 — KIẾN TRÚC MODULE

Đề xuất của tôi (bạn được phép điều chỉnh có lý do): 12 module — Topic Research & Selection; Story Structure Selector; Script Writer; Voice-over Planner; Narrative Timeline Builder; Visual Beat Planner; Character & Environment Designer; Camera & Animation Planner; Caption Planner; Audio-Visual Integrator; Production & Render; Audio-Visual QA. Quy trình đề xuất: Topic → Story → Script → Voice-over → Narrative beat → Word/Sentence timeline → Visual beat plan → AV mapping → Visual timing → Caption timing → Camera/animation → Production → AV QA → Final render.
Việc cần làm: ĐÁNH GIÁ quy trình này (đừng chấp nhận nguyên) — đặc biệt: timeline từng từ chỉ có sau khi có audio (cân nhắc timeline 2 lượt provisional/aligned); voice-over thật hay đặc tả; tạo asset (không xác định) tách khỏi ráp/render; QA nên chạy ở nhiều cổng chứ không chỉ sau render; thiết kế nhân vật/môi trường nên đứng sớm; caption chỉ phụ thuộc script + timing từ nên chạy song song được.
Đầu ra (analysis\\step-07-skill-architecture\\): 07_skill_architecture.md (nguyên tắc, ánh xạ module, bảng rule→module cho MỌI rule, registry tham số, cách cập nhật Style Bible không phá module, chiến lược kiểm thử), 07_module_specifications.md (mục đích, trách nhiệm, input, output, rule áp dụng, validator, tự động hóa, HA, chế độ độc lập, lỗi, retry), 07_workflow_diagram.md (Mermaid), 07_data_contracts.md (JSON Schema 2020-12 + ví dụ + ràng buộc tham chiếu chéo + mức validation), 07_dependency_map.md (ma trận, tầng song song, vô hiệu hóa), 07_error_handling.md (mã lỗi, lớp retry R0–R4, định tuyến lỗi QA).
Kiểm tra bằng chương trình: DAG không chu trình; mọi rule được gán ≥1 module; mọi ví dụ hợp lệ schema và có ca âm bị từ chối. Ngưỡng số đặt trong registry tham số, KHÔNG trong schema. Dừng và báo cáo.
""",
  ['6 tài liệu 07_* + schemas/ + examples/'], ['DAG hợp lệ', 'mọi rule có module', 'ví dụ dương/âm đã chạy'], ['Cứng nhắc theo thứ tự đề xuất', 'Nhét số liệu phong cách vào schema', 'Quên vòng phản hồi có giới hạn'], 'B01', 'B03')

P('B03', 'B', 'Điều khiển thực thi & kiểm soát chất lượng', 'Chế độ chạy, trạng thái, cổng chất lượng, phê duyệt, xử lý revision, nhất quán.',
  'Sau B02.', ['PROJECT_DIR'], ['tài liệu 07_*'],
  """
BƯỚC 7.3 — ĐIỀU KHIỂN THỰC THI

1. Execution modes: ANALYSIS, PLANNING, PRODUCTION, REVIEW, ITERATION (mỗi mode: module được chạy, được ghi gì, không được làm gì, điều kiện vào/ra).
2. Workflow state: NOT_STARTED, IN_PROGRESS, WAITING_FOR_INPUT, WAITING_FOR_APPROVAL, COMPLETED, FAILED, NEEDS_REVISION (chuyển trạng thái, trạng thái tổng hợp khi nhiều nhánh song song).
3. Quality gates 1–9: Topic, Story, Script, Voice-over, Timeline, Visual Plan, AV Integration, Render, Final QA. MỖI gate có điều kiện PASS, FAIL, PASS WITH LIMITATIONS (chính sách mức nghiêm trọng: Blocker luôn FAIL; Major cần người chấp nhận; Minor tự ghi; Unverified không ảnh hưởng).
4. Human approval: ma trận HA (cái gì, ai quyết định điều gì máy không thể, từ chối thì quay về đâu, khi nào hết hiệu lực).
5. Revision: xác định module gây lỗi (đi ngược upstream, validator trước), dữ liệu bị ảnh hưởng (bao đóng phụ thuộc, mức phần tử), KHÔNG chạy lại module không liên quan, tạo revision mới, kiểm tra lại phụ thuộc (validator trước, sinh lại sau; carry-forward khi vẫn hợp lệ).
6. Consistency: nhân vật, môi trường, voice–script, caption–narration, hình–lời, Style Bible (ghim hash phiên bản).
7. Đầu vào thiếu: phân loại BLOCKING / DEFAULTABLE / DEGRADE và giao thức hỏi.
Đầu ra: 07_execution_control.md, 07_quality_gates.md, 07_approval_matrix.md, 07_revision_strategy.md (+ schema gate_result, job_state, approval_record, revision_record, đã kiểm ví dụ dương/âm).
Tiêu chí hoàn thành Step 7: không phải đoán — module nào làm gì, nhận/trả gì, khi nào chạy, khi nào cần duyệt, khi nào dừng, lỗi xử lý ra sao. Dừng và báo cáo.
""",
  ['4 tài liệu 07_* + 4 schema'], ['mỗi gate có PASS/FAIL/PWL', 'ma trận duyệt đủ 9 điểm', 'có quy trình revision tối thiểu'], ['Cho phép PWL với Blocker', 'Phê duyệt chỉ gắn id mà không gắn hash'], 'B02', 'B04')

P('B04', 'B', 'Triển khai Skill & kiểm thử', 'Biến kiến trúc thành Skill chạy được, có test, có truy xuất.',
  'Sau B03.', ['PROJECT_DIR', 'SKILL_DIR', 'CPU_POLICY'], ['toàn bộ bước 6 và 7'],
  """
BƯỚC 8.1 — TRIỂN KHAI AI SKILL

1. Kiểm tra môi trường THẬT (không giả định): nền tảng chạy Skill, cấu trúc thư mục, công cụ (python, gói, ffmpeg/ffprobe, TTS, mô hình), đọc/ghi tệp, khả năng gọi công cụ sản xuất video, dependency. Báo bảng "có/không".
2. Cấu trúc Skill, TÁCH hướng dẫn khỏi dữ liệu: SKILL.md; hướng dẫn từng module; registry (rule + tham số + finding ID); references (Style Bible); schemas/templates/examples; qa; config (DAG, gate, phê duyệt, mã lỗi); scripts (CLI, orchestrator, validators); tests.
3. Triển khai từng module theo dependency map; mỗi module có: mục tiêu, input, output, quy trình, validation, error handling, ví dụ.
4. Orchestration: truyền dữ liệu đúng hợp đồng; kho artifact bất biến (version + hash); mode guard; khóa sau duyệt; stale; gate; phê duyệt gắn hash; revision.
5. Kiểm thử độc lập TRƯỚC khi chạy cả workflow: input hợp lệ, input thiếu, input sai định dạng, output đúng schema, lỗi dependency; ca đột biến (cố ý vi phạm từng Verified Rule); chạy từ bản sao sạch (không phụ thuộc dữ liệu dự án).
6. Truy xuất: quyết định phong cách → Rule ID → finding ID → nguồn; quyết định thiếu Rule ID bị từ chối.
7. Chạy workflow tối thiểu từ topic đến production plan; báo cáo 08_implementation_report.md (kèm khác biệt so với thiết kế, lỗi đã gặp/sửa, giới hạn, việc chưa làm).
Không phụ thuộc việc đọc lại video nguồn trong mỗi lần chạy. Dừng và báo cáo.
""",
  ['Skill hoàn chỉnh', '08_implementation_report.md'], ['test đạt', 'workflow tối thiểu chạy', 'truy xuất đạt', 'chạy được từ bản sao sạch'], ['Viết code trước khi dò công cụ', 'Thiếu ca test cho input thiếu/sai định dạng', 'Không ghi khác biệt so với thiết kế'], 'B03', 'C00')

P('B05', 'B', 'Nâng cấp Style Bible mà không phá Skill', 'Cập nhật rule/ngưỡng an toàn, chạy lại có chọn lọc.',
  'Khi có bằng chứng mới (A09) hoặc pilot cho thấy ngưỡng sai.', ['PROJECT_DIR', 'SKILL_DIR'], ['Style Bible hiện tại', 'bằng chứng mới'],
  """
NÂNG CẤP STYLE BIBLE

1. Phân loại thay đổi: PATCH (lời/độ tin cậy) / MINOR (đổi ngưỡng, thêm rule, thăng/hạ cấp UNVERIFIED↔Verified) / MAJOR (đổi định danh CORE hoặc schema).
2. Rule ID bất biến: đổi nghĩa = ID mới + ghi supersedes; rule bỏ = deprecated, không xóa. Phiên bản Style Bible mới là tệp mới, không ghi đè.
3. Dựng lại registry; so rule→module cũ/mới; chỉ chạy lại VALIDATOR của module bị ảnh hưởng; sinh lại nội dung chỉ khi validator fail. Job đang chạy giữ hash cũ (E-STY-003) trừ khi tôi yêu cầu nâng cấp.
4. Chạy toàn bộ test + hồi quy trên video mẫu; không chấp nhận thay đổi làm rule đang pass chuyển thành fail mà không có lý do.
Đầu ra: báo cáo thay đổi + registry mới + kết quả test. Dừng và hỏi tôi duyệt.
""",
  ['Style Bible V1.x', 'registry mới', 'báo cáo thay đổi'], ['không ghi đè phiên bản cũ', 'test đạt', 'danh sách module bị ảnh hưởng'], ['Đổi ngưỡng trong code thay vì registry'], 'A09', None)
