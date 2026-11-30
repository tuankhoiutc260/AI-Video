# -*- coding: utf-8 -*-
"""Part 4: track C - produce a NEW video (pilot protocol, steps 1-16 + revision + batches)."""
from pp_core import P

SK = 'Nếu có Skill Rich Clips tại {{SKILL_DIR}}: dùng `python scripts/rc_cli.py` (init/submit/gate/approve/…); đọc modules/Mxx_*.md tương ứng; mọi quyết định phong cách kèm Rule ID (--decisions).'

P('C00', 'C', 'Đề xuất & duyệt chủ đề, công cụ, nhịp duyệt', 'Chốt ≥3 chủ đề MỚI (3 mức) và các lựa chọn công cụ TRƯỚC khi sản xuất.',
  'Đầu mỗi đợt pilot / video mới.', ['PROJECT_DIR', 'STYLE_BIBLE_PATH'], ['Style Bible', 'danh sách tiêu đề 20 video nguồn'],
  """
CHỌN CHỦ ĐỀ MỚI (chưa sản xuất gì)

Đề xuất tối thiểu 3 chủ đề, mức khác nhau: A) đơn giản, dễ thể hiện bằng hình; B) cần giải thích một hiện tượng/cơ chế; C) có cấu trúc kể chuyện phức tạp hơn (đảo chiều, tiết lộ giữa chừng...).
Mỗi chủ đề: tiêu đề, hook nghịch lý một câu, điều bị giữ lại, cơ chế/sự thật cốt lõi, rủi ro dữ kiện (có tranh cãi? cần nguồn?), cấu trúc dự kiến, thời lượng.
Kiểm tra: KHÔNG trùng chủ đề/tình huống/câu chữ với các video nguồn (so với danh sách tiêu đề trong 01_video_inventory.md); kiểm bằng chỉ mục băm 5-gram nếu có Skill.
Hỏi tôi ĐỒNG THỜI (một lần): (1) duyệt chủ đề; (2) cách tạo giọng: {{VOICE_CHOICE}} (tôi chọn; bạn chỉ liệt kê cái máy thực sự có, đã dò); (3) cách tạo hình: {{VISUAL_TOOLCHAIN}} (nêu rõ chất lượng sẽ đơn giản hơn kênh gốc nếu dựng bằng mã); (4) nhịp duyệt {{APPROVAL_CADENCE}}.
Chưa làm gì khác cho tới khi tôi trả lời. {{CPU_POLICY}}.
""",
  ['danh sách chủ đề + câu hỏi duyệt'], ['≥3 chủ đề 3 mức', 'đã kiểm không trùng nguồn', 'đã hỏi giọng/hình/nhịp duyệt'], ['Chọn chủ đề dễ trùng 20 video nguồn', 'Tự chọn giọng/công cụ thay người dùng'], 'B04', 'C01')

P('C01', 'C', 'Topic research', 'Biến chủ đề thành topic brief có sổ dữ kiện và ghi chú nghiên cứu.',
  'Sau C00 (chủ đề đã duyệt).', ['TOPIC', 'LEVEL', 'TARGET_DURATION', 'CONTENT_LANGUAGE', 'JOB_ID'], ['chủ đề đã duyệt'],
  """
TOPIC RESEARCH cho: {{TOPIC}} (mức {{LEVEL}}, ngôn ngữ {{CONTENT_LANGUAGE}}, thời lượng {{TARGET_DURATION}}).
1. Tìm nguồn (tìm kiếm web, chế độ thường); GHI LẠI nguồn nhưng KHÔNG chép văn bản. Chưa mở toàn văn thì nói rõ.
2. Xác định: unusual_element (hành động/khẳng định bất thường), core_mechanism (cơ chế thật), withheld_info (điều bị giữ lại đến sau).
3. Sổ dữ kiện (fact ledger): mỗi dữ kiện một dòng; verification = sourced_unverified (có nguồn nhưng chưa ai xác minh) | unverified | verified_by_human (CHỈ khi tôi nói đã xác minh) | disputed (có tranh cãi — sẽ làm hỏng gate script, nên viết "Legend says" và ghi sourced_unverified kèm lưu ý).
4. Chủ đề có tranh cãi lịch sử: nêu rõ mức nghi ngờ, kể kiểu "truyền thuyết", kết bằng điều chưa chắc chắn.
5. Quyền (rights) từng mục: origin + license_status (cleared/pending/unknown/blocked) — KHÔNG tự điền cleared.
6. Ghi chú nghiên cứu: nguồn, khác biệt giữa các nguồn, cái tôi cần tự xác minh.
Đầu ra: research\\research_notes.md + topic_brief (payload JSON). {{SK}}
""".replace('{{SK}}', SK), ['research/research_notes.md', 'topic_brief.json'], ['mọi dữ kiện có nhãn xác minh', 'nguồn là liên kết, không chép văn bản', 'quyền chưa tự điền cleared'], ['Dùng nhãn disputed rồi bị chặn ở gate script', 'Chép đoạn văn từ nguồn'], 'C00', 'C02', None)

P('C02', 'C', 'Topic validation (Gate 1)', 'Kiểm topic brief và xin duyệt HA-01.',
  'Sau C01.', ['JOB_ID'], ['topic_brief'],
  """
TOPIC VALIDATION (GATE-1)
Chạy kiểm: có IN-01/ý tưởng; có unusual_element + core_mechanism + withheld_info; format 1080x1920 @30; thời lượng nằm trong khoảng 39–67 s (lệch phải có lý do); fact ledger hợp lệ; quyền không blocked (pending/unknown → cảnh báo, phải làm rõ trước khi render); ngôn ngữ khác tiếng Anh → cờ "số liệu chưa hiệu chuẩn".
Kết quả gate: PASS / FAIL / PASS WITH LIMITATIONS theo chính sách mức nghiêm trọng (Blocker luôn FAIL; Major cần tôi chấp nhận).
Gói duyệt HA-01: tóm tắt topic, fact cần tôi xác minh, quyền, hạn chế cần chấp nhận, AI KHÔNG đánh giá được gì (độ cuốn hút). Chờ tôi trả lời — không tự duyệt.
""", ['gate_result Gate 1', 'gói duyệt'], ['đúng chính sách PWL', 'không tự duyệt'], ['Cho qua khi quyền còn "unknown"'], 'C01', 'C03', 'Gate 1')

P('C03', 'C', 'Story structure selection (Gate 2)', 'Chọn hook, cấu trúc, cách tiết lộ, kết; ngân sách pha.',
  'Sau HA-01.', ['LEVEL', 'JOB_ID'], ['topic_brief đã duyệt', 'Style Bible mục 05'],
  """
STORY STRUCTURE
Chọn và GIẢI THÍCH (rationale) + nêu phương án đã loại:
- Hook: unusual_action | paradox_claim | conditional | challenge; câu đầu không chào hỏi, có yếu tố bất thường (STY-CORE-001); withheld_info_ref trỏ về fact trong sổ.
- Cấu trúc: five_phase (mặc định: hook / bối cảnh / leo thang / tiết lộ / kết, tỷ trọng tham chiếu ≈ 8/18/38/27/9%); explainer_short (giải thích ngắn, bỏ pha leo thang); biến thể OPTIONAL (mid_reveal, implicit_reveal, escalation_chain...) PHẢI khai báo.
- Tiết lộ: lời/hình/hỗn hợp; sớm/giữa/muộn. Kết: giải thích đóng / đảo chiều / cao trào hình / câu hỏi. KHÔNG CTA (STY-CORE-003).
- Ngân sách pha: share từng pha (tổng 1 ± 0,01), mục tiêu giây + số từ.
Lưu ý: không có quy tắc chọn cấu trúc theo chủ đề (rule Unverified STY-UNV-001) — đây là quyết định của tôi; bạn chỉ đề xuất.
Đầu ra: story_plan. Chạy GATE-2; gói duyệt HA-02. {{SK}}
""".replace('{{SK}}', SK), ['story_plan', 'gate_result Gate 2'], ['có rationale + phương án thay thế', 'cta_present=false', 'biến thể OPT đã khai báo'], ['Tuyên bố "cấu trúc X đúng cho chủ đề Y" như quy tắc đã xác minh'], 'C02', 'C04', 'Gate 2')

P('C04', 'C', 'Script generation', 'Viết script từng câu: hook, bối cảnh, leo thang, tiết lộ, kết.',
  'Sau HA-02.', ['TOPIC', 'TARGET_DURATION', 'JOB_ID'], ['topic_brief', 'story_plan'],
  """
SCRIPT GENERATION cho: {{TOPIC}}
Viết MỚI hoàn toàn (không dùng lại câu/tình huống của video nguồn).
- Từng câu có id (S01…), phase, text, word_count, fact_refs, visual_anchors (kind: object|action|text_in_scene|character + term). Mỗi câu nêu vật/hành động then chốt phải có anchor để sau này có hình minh họa.
- Mật độ lời ≈ thời lượng × 3,4–4,2 từ/s (tham chiếu 3,72); câu trung bình ≈ 9–20 từ; nhịp ngắn–dài xen kẽ.
- Câu đầu: nghịch lý/hành động bất thường, KHÔNG chào hỏi; thông tin bị giữ lại được trả lời TRƯỚC câu cuối; reveal rõ (ví dụ mở bằng "You see," ở khoảng 50–85% thời lượng — chỉ là gợi ý); KHÔNG CTA.
- Chủ đề có tranh cãi: "Legend says…" và nói rõ nghi ngờ trong script.
- Không khẳng định điều chưa có nguồn; fact chưa xác minh giữ nhãn.
Đầu ra: script (payload JSON). Tự đếm từ, ước tính thời lượng, chạy quét CTA/chào hỏi/trùng 5-gram với nguồn trước khi nộp. {{SK}}
""".replace('{{SK}}', SK), ['script.json'], ['đủ anchor', 'mật độ lời trong khoảng', 'không CTA', 'không trùng nguồn'], ['Câu quá dài/ngắn đều đều', 'Quên anchor nên cảnh không minh họa được'], 'C03', 'C05')

P('C05', 'C', 'Script review (Gate 3)', 'Kiểm script bằng validator + xin duyệt HA-03.',
  'Sau C04.', ['JOB_ID'], ['script'],
  """
SCRIPT REVIEW (GATE-3)
1. Chạy validator: hook không chào hỏi; không CTA (quét lại, không tin tự khai báo); withheld trả lời trước câu cuối; mật độ lời; câu trung bình; trùng nguồn (5-gram); fact_refs thuộc sổ; anchor mỗi câu.
2. Tự đọc lại như người xem: curiosity gap có thật không? reveal có đủ rõ không? câu nào thừa? (ghi nhận xét, KHÔNG tự sửa nội dung đã chạy validator mà không nộp lại).
3. Gói duyệt HA-03: script đầy đủ + fact cần xác minh (T-08) + bản quyền (T-09) + giọng văn. Fact chưa xác minh = hạn chế Major, cần tôi chấp nhận rõ ràng.
Không tự duyệt. Nếu tôi yêu cầu sửa: dùng revision (xem C17), đừng tạo script song song.
""", ['gate_result Gate 3', 'gói duyệt'], ['kết quả từng validator', 'fact cần xác minh nêu rõ'], ['Chỉ báo "ổn" mà không chạy validator'], 'C04', 'C06', 'Gate 3')

P('C06', 'C', 'Voice-over (Gate 4)', 'Đặc tả + tạo voice-over bằng công cụ người dùng đã chọn; đo; căn chỉnh từ.',
  'Sau HA-03.', ['VOICE_CHOICE', 'CPU_POLICY', 'ASR_MODEL', 'JOB_ID'], ['script đã duyệt'],
  """
VOICE-OVER
Công cụ do tôi chọn: {{VOICE_CHOICE}}. Dò công cụ thật (env_check); không giả định. Hỏi trước khi tải mô hình ({{ASR_MODEL}}).
1. voice_spec: targets lấy từ registry (từ/s 3,4–4,2; ngắt nghỉ giữa câu ≲ 0,25 s; âm lượng TB −19…−16 dB, đỉnh ≤ −1,7 dB), sentence_beats, và danh sách "KHÔNG quy định" (giới tính, accent, cảm xúc, người/máy, nhạc, SFX, ambience).
2. Tạo audio: chọn tốc độ giọng bằng cách TỔNG HỢP THỬ rồi đo từ/s tổng (kể cả ngắt nghỉ) gần 3,8; từng câu một; cắt lặng đầu/cuối; ghép với ngắt nghỉ cố định (~0,17 s); chuẩn hóa âm lượng (gain + limiter) rồi ĐO LẠI trên tệp (volumedetect).
3. Căn chỉnh từ: ASR từng từ rồi khớp chuỗi với từ của script, nội suy từ không khớp (method asr_segments — ghi rõ KHÔNG phải forced alignment); không dùng sự kiện word-boundary của SAPI (không khớp audio).
4. Ghi quyền giọng pending cho tới khi tôi xác nhận.
5. AI không nghe được: gói HA-04 kèm ĐƯỜNG DẪN FILE AUDIO để tôi nghe + số đo + hạn chế cần chấp nhận (căn chỉnh ASR, quyền giọng).
""", ['audio/vo.wav + từng câu', 'voice_spec', 'voice_alignment'], ['số đo trên tệp thật', 'nêu rõ phương pháp căn chỉnh', 'không tuyên bố đã nghe'], ['Đặt tốc độ giọng theo cảm giác', 'Tin sự kiện word-boundary của SAPI'], 'C05', 'C07', 'Gate 4')

P('C07', 'C', 'Narrative beat analysis', 'Chia script thành beat (nhóm câu cùng mục đích) và gắn withholds/answers.',
  'Song song với C06 sau HA-03.', ['JOB_ID'], ['script', 'story_plan'],
  """
NARRATIVE BEAT ANALYSIS
Nhóm câu thành beat (mỗi beat một mục đích: nêu tình huống, leo thang, đổi hướng, tiết lộ, hệ quả, kết). Mỗi beat: id, sentence_ids, phase, key_terms, withholds (fact bị giữ lại), answers (fact được trả lời). Beat chia MỌI câu đúng một lần; beat chứa câu trả lời của withheld_info phải có answers. Kiểm: thông tin bị giữ lại luôn được trả lời trước câu cuối. Đầu ra nằm trong narrative_timeline (xem C08).
""", ['danh sách beat'], ['beat phủ mọi câu', 'withholds/answers khớp'], ['Beat chia theo độ dài thay vì theo mục đích'], 'C05', 'C08')

P('C08', 'C', 'Timeline generation (Gate 5)', 'Timeline 2 lượt: provisional (ước lượng) rồi aligned (từ audio thật).',
  'Provisional sau HA-03; aligned sau khi có voice_alignment.', ['JOB_ID'], ['script', 'voice_alignment'],
  """
TIMELINE GENERATION
- Provisional: ước lượng thời lượng câu = số từ ÷ tốc độ (HIỆU CHUẨN bằng lần tổng hợp thử nếu đã có công cụ giọng; hằng số 3,8 từ/s đã lệch 0,8–2,8 s trong pilot) + ngắt nghỉ; phase phủ [0, tổng] liền mạch; beat từ C07.
- Aligned: dùng sentence_timings đo được; tính max_shift_vs_provisional so với VERSION 1 (provisional), không so với bản aligned cũ.
- Sau khi nộp aligned: các artifact kế hoạch (hình, camera) bị stale → chạy kiểm lại (revalidate); lệch > 0,5 s → lập lại kế hoạch hình + camera trên timing thật bằng revision (xem C17), và sinh lại av_map TRONG revision.
- GATE-5 (tự động): pha phủ kín không chồng; câu đủ & đúng thứ tự; timing_source=alignment; script–audio khớp từng từ (CC-03); tổng thời lượng trong 39–67 s.
""", ['narrative_timeline (provisional + aligned)', 'gate_result Gate 5'], ['phase không khoảng trống', 'đã tính lệch so với bản provisional', 'đã xử lý stale'], ['So max_shift với bản aligned cũ ra 0,0', 'Quên sinh lại av_map trong revision nên không đóng được'], 'C07', 'C09', 'Gate 5')

P('C09', 'C', 'Visual beat planning', 'Gán cảnh, cỡ cảnh, nhân vật, vật thể và hình minh họa cho từng câu/anchor.',
  'Sau timeline provisional và thiết kế (C10).', ['JOB_ID'], ['narrative_timeline', 'design_spec', 'script'],
  """
VISUAL BEAT PLANNING
Mỗi beat ≥1 cảnh: location_id/characters/props phải có trong design_spec; shot_size dùng đủ face_close, object_close, wide (xen kẽ); mỗi visual_anchor → một mục illustrates {term, sentence_id, target_time_s trong beat ± 1 s}; tỷ lệ anchor có hình ≥ 90%; khung đầu có nhân vật hoặc đạo cụ gây tò mò và THAY ĐỔI khung ≤ 5 s (mục tiêu ≈ 3 s); thông tin quan trọng có chữ trong cảnh. Không minh họa được → script_feedback (tối đa 2 vòng về C04, qua revision). Cảnh sơ đồ phẳng khai báo graphic_scene.
Kiểm 9 câu hỏi (mục Hình minh họa đúng lời?) bằng illustration_map. {{SK}}
""".replace('{{SK}}', SK), ['visual_beat_plan'], ['coverage ≥ ngưỡng', 'đủ cỡ cảnh', 'first_frame ổn'], ['Bỏ anchor không ghi lý do', 'Khung đầu rỗng'], 'C08', 'C10')

P('C10', 'C', 'Character & environment planning', 'Thiết kế nhân vật và môi trường nhận diện được, nhất quán.',
  'Sau HA-03 (song song với giọng).', ['VISUAL_TOOLCHAIN', 'JOB_ID'], ['topic_brief', 'story_plan', 'script'],
  """
CHARACTER & ENVIRONMENT PLANNING
Nhân vật (mọi nhân vật): hình 2D ĐẦU TRỨNG, viền ĐEN DÀY, tay chân nét mảnh, tay tròn nhỏ; đầu là phần lớn nhất; mặt ghép từ phần tử RỜI (mắt, mày, miệng); bộ biểu cảm lặp lại (half_lidded, wide_eyes, toothy_grin, furrowed_or_gritted); vai trò phân biệt bằng TRANG PHỤC/phụ kiện, KHÔNG bằng hình đầu; màu áo tương phản nền; cùng một thiết kế ở mọi cảnh.
Môi trường: chọn đúng MỘT tier và khai báo (a 3D chi tiết / b stylized / c toon phẳng / d đồ họa nhiều lớp); mỗi location ≥2 lớp + ≥1 kỹ thuật chiều sâu (phối cảnh, tiền cảnh mờ, hậu cảnh mờ, chồng lớp) trừ cảnh đồ họa; logic màu/thời điểm; đạo cụ trung tâm ≥2 góc.
KHÔNG đặt: tỷ lệ số đầu/thân, độ dày viền px, bóng đổ (UNVERIFIED). Mọi asset có provenance + license_status. Với công cụ {{VISUAL_TOOLCHAIN}}: nếu dựng bằng mã, nói rõ chất lượng đơn giản hơn kênh gốc. Đầu ra: design_spec + (khi sản xuất) tệp asset. {{SK}}
""".replace('{{SK}}', SK), ['design_spec', 'bảng nhân vật/nền (khi sản xuất)'], ['đủ phần tử mặt rời', 'vai trò bằng trang phục', 'một tier khai báo'], ['Thêm tỷ lệ số vì "trông đẹp"', 'Đổi hình đầu để phân vai'], 'C05', 'C09', 'Gate 6')

P('C11', 'C', 'Camera/animation planning', 'Kế hoạch camera, chuyển cảnh, hoạt hình ở mức hiệu ứng nhìn thấy.',
  'Sau C09.', ['JOB_ID'], ['visual_beat_plan', 'narrative_timeline'],
  """
CAMERA / ANIMATION PLANNING
- Camera: tên hiệu ứng nhìn thấy (push_in, pull_out, drift_horizontal, drift_vertical, hold); KHÔNG dùng pan/tilt/dolly/orbit; mỗi chuyển động có purpose; khung gần như luôn chuyển động.
- Chuyển cảnh: mặc định cross-dissolve ≥ 5 frame (đã dùng 8), overlay hoặc đẩy camera; cắt cứng ≤ 2/phút trừ khi khai báo biến thể.
- Hoạt hình nhân vật/vật thể: chỉ ở dạng THỬ NGHIỆM có đánh dấu (experimental_used); KHÔNG đặc tả easing/anticipation/follow-through (UNVERIFIED).
- stats kèm định nghĩa cách đếm sự kiện đổi hình (không trộn định nghĩa).
Kiểm câu hỏi "camera và animation có phục vụ nội dung không?": mỗi move có mục đích trả lời được.
""", ['camera_plan'], ['không thuật ngữ máy quay', 'mọi move có purpose', 'experimental khai báo'], ['Đặt easing như yêu cầu phong cách'], 'C09', 'C12', 'Gate 6')

P('C12', 'C', 'Caption planning', 'Nhóm caption 1–2 từ, thời điểm theo lời, kiểu cố định.',
  'Draft sau timeline provisional; final sau căn chỉnh audio.', ['JOB_ID'], ['script', 'narrative_timeline', 'voice_alignment'],
  """
CAPTION PLANNING
- Văn bản = ĐÚNG từ của script (text_source script_exact). Nhóm 1–2 từ (tối đa 4; ≥85% nhóm ≤2 từ; trung bình 1,4–2,0 từ/nhóm).
- Nhịp 1,8–2,8 nhóm/s; giữ trung vị 0,30–0,45 s: thử nhiều ngưỡng độ dài từ (từ dài đứng riêng, từ ngắn ghép đôi) và chọn ngưỡng đạt khoảng này.
- Nhóm đầu/cuối mỗi câu GẮN vào ranh giới câu đã đo để không có lời nào thiếu caption (≤ 0,1%).
- Kiểu cố định cả video: trắng, viền đen dày, bóng nhẹ, căn giữa, tâm dọc ≈ 70% chiều cao; không tô màu từ khóa; không đổi kiểu ở hook/reveal. Font/cỡ/viền theo px chỉ là cài đặt thử nghiệm (UNVERIFIED).
- Ranh giới câu của caption khớp chỗ giọng nghỉ ±0,15 s.
Kiểm câu hỏi "caption có dễ đọc không?": xem contact sheet có caption thật; sau render đo độ phủ caption bằng pixel.
""", ['caption_timeline (draft + final)'], ['stats trong registry', 'không lời nào thiếu caption', 'văn bản = script'], ['Chia nhóm cố định 1/2 từ nên trung vị giữ lệch khoảng', 'Không gắn nhóm vào ranh giới câu'], 'C08', 'C13', 'Gate 6')

P('C13', 'C', 'Audio-Visual integration (Gate 7)', 'Hợp nhất hình, camera, caption với timeline thật; quyết định retiming.',
  'Sau khi có aligned timeline, kế hoạch hình/camera, caption final.', ['JOB_ID'], ['narrative_timeline (aligned)', 'visual_beat_plan', 'camera_plan', 'caption_timeline', 'voice_alignment'],
  """
AUDIO-VISUAL INTEGRATION
1. illustration_map: với mỗi anchor — spoken_at (từ aligned), shown_at, offset, within_tolerance (±1 s; quan sát ±0,5 s). CHỈ cộng độ lệch provisional→aligned khi hành động là auto_shift; nếu đã lập lại kế hoạch trên timing thật thì KHÔNG cộng lần hai (lỗi đã gặp).
2. retiming: lệch ≤ 0,5 s → auto_shift; lớn hơn → replan_visual/replan_camera (đã làm qua revision).
3. transition_placement: ghi khoảng cách tới ranh giới câu (ưu tiên, không bắt buộc).
4. audio_suggestions: rỗng, trừ khi tôi yêu cầu (basis user_request). Không đề xuất nhạc/SFX/ambience.
5. QA pre_render_gate; GATE-7: kiểm lại mọi V01–V10 trên kế hoạch hợp nhất; quyền không unknown/blocked; công cụ có trạng thái thật.
Gói duyệt HA-06: storyboard, camera, caption, production plan (công cụ, chi phí), tỷ lệ minh họa.
""", ['av_map', 'qa_report (pre_render_gate)', 'gate_result Gate 7'], ['tolerance đạt', 'retiming xử lý đúng', 'không gợi ý âm thanh vô cớ'], ['Cộng lệch hai lần sau replan'], 'C12', 'C14', 'Gate 7')

P('C14', 'C', 'Production (asset)', 'Tạo/nhập asset theo thiết kế; kiểm nhất quán; ghi provenance.',
  'Sau HA-05 (thiết kế + asset đầu) — asset đầu tiên có thể làm trước để xin duyệt.', ['VISUAL_TOOLCHAIN', 'CPU_POLICY', 'JOB_ID'], ['design_spec', 'visual_beat_plan'],
  """
PRODUCTION (ASSET) với {{VISUAL_TOOLCHAIN}}
1. production_plan: mọi tác vụ có automation (FULLY_AUTOMATED / AI_ASSISTED / HUMAN_APPROVAL_REQUIRED / MANUAL) và tool_status THẬT; công cụ chưa có → MANUAL hoặc blocked_by_tools.
2. Tạo asset theo assets_needed (nhân vật với đủ biểu cảm, nền từng location, prop trung tâm nhiều góc); lưu tệp + sha256 + design_ref; provenance + license_status.
3. consistency_checks cho mọi nhân vật (render lặp / so nhiều khung); đây chỉ chứng minh cùng một đặc tả — nhất quán thị giác vẫn cần tôi xem.
4. Sinh lại tối đa 2 lần/asset; hơn nữa → hỏi tôi.
5. Asset chỉ chuyển sang approved SAU HA-05.
{{CPU_POLICY}}.
""", ['assets/', 'asset_manifest', 'production_plan'], ['mọi asset có provenance', 'tool_status thật'], ['Hứa công cụ chưa tồn tại'], 'C13', 'C15')

P('C15', 'C', 'Render (Gate 8)', 'Ráp cảnh, hoạt hình, audio, caption và xuất video.',
  'CHỈ sau HA-06 hiệu lực.', ['CPU_POLICY', 'JOB_ID'], ['av_map', 'asset_manifest đã duyệt', 'voice_alignment', 'caption_timeline'],
  """
RENDER
Điều kiện: GATE-7 hiệu lực (HA-06); asset approved + cleared. KHÔNG render sớm hơn.
1. Dựng cảnh theo timeline THẬT; cross-dissolve đã khai báo; caption burn-in; audio đã chuẩn hóa.
2. Encode: 1080x1920, 30 fps CFR, AAC stereo 44,1 kHz (ffmpeg libx264, -fps_mode cfr). Chạy ưu tiên thấp, tuần tự; ghi tiến độ; ước lượng ≈ 0,3 s/frame ở độ phân giải này.
3. Sau render: ffprobe + volumedetect trên TỆP; render_report; GATE-8 (định dạng, thời lượng ±1 frame, âm lượng, stage ok).
4. Nếu bị dừng giữa chừng: XÓA tệp dở, không nộp render_report.
5. Gói duyệt HA-07: đường dẫn rough cut + số đo; mục cần tôi xem (caption có bị cắt không, lỗi hình, nhịp).
""", ['render/*.mp4', 'render_report', 'gate_result Gate 8'], ['ffprobe đạt', 'không có tệp dở'], ['Render trước khi duyệt kế hoạch', 'Giữ tệp dở'], 'C14', 'C16', 'Gate 8')

P('C16', 'C', 'Final QA (Gate 9)', 'QA nhiều lớp, có số đo trên video; xin duyệt HA-08/09.',
  'Sau HA-07 (QA chính thức); số đo thử có thể làm trước để trình HA-07.', ['JOB_ID'], ['render_report', 'qa/qa_rules'],
  """
FINAL QA
1. Đo trên VIDEO đã render: định dạng; âm lượng; từ/s; độ phủ caption trong lúc có lời (đo pixel vùng caption); 12 khung mẫu; tỷ lệ cửa sổ 0,5 s đứng yên.
2. qa_report (post_render): QA-IDENT-01…05 (nhân vật đầu trứng viền đen; không gian nhiều lớp; caption đúng định dạng; hook nghịch lý không CTA; voice liên tục đều); mọi Verified Rule có kết quả hoặc not_applicable kèm lý do; skipped_unverified liệt kê TẤT CẢ rule Unverified (không chấm); defects có severity + route_to_module.
3. Chín câu hỏi kiểm tra trong sản xuất (xem D_checklists/D02): ghi rõ câu nào đã kiểm tự động, câu nào cần tôi.
4. decision: pass CHỈ khi không còn blocker/major và mọi mục cần người đã xử lý; nếu có ngoại lệ được chấp nhận → "đạt có hạn chế" + danh sách.
5. Gói HA-08/09: qa_report, sổ hạn chế, video. Quyết định xuất bản nằm ngoài Skill.
""", ['qa_report', 'gate_result Gate 9', 'báo cáo giao nộp'], ['số đo trên tệp thật', 'Unverified chỉ liệt kê'], ['Ghi "đạt Style Bible" khi còn ngoại lệ', 'Chấm rule Unverified'], 'C15', 'C17', 'Gate 9')

P('C17', 'C', 'Revision handling', 'Sửa lỗi/đổi ý đúng chỗ, không chạy lại module không liên quan.',
  'Khi gate fail, bị từ chối, QA có defect, hoặc tôi đổi ý.', ['REVISION_ID', 'JOB_ID'], ['artifact bị lỗi', 'nguyên nhân'],
  """
REVISION {{REVISION_ID}}
1. Xác định module gây lỗi: chạy lại validator từ upstream xa nhất; module xa nhất còn fail là gốc; nếu mọi upstream hợp lệ nhưng đầu vào đổi sau khi tạo → lỗi ở upstream đã đổi (stale), không phải module hiện tại.
2. Dữ liệu bị ảnh hưởng: bao đóng phụ thuộc, thu hẹp theo phần tử (câu/cảnh/shot/nhóm caption/asset). Thời lượng đổi → chỉ tính lại thời gian, không sinh lại nội dung trừ khi lệch > ngưỡng.
3. Tạo revision (trigger, root, changed, rerun_plan: regenerate / incremental / revalidate_only / skip_unaffected, approvals_invalidated) và HIỂN THỊ kế hoạch cho tôi nếu ảnh hưởng ≥3 module.
4. Sửa ở nguồn (artifact đã khóa chỉ ghi qua revision); sinh lại av_map TRONG revision nếu M11 bị stale.
5. Kiểm lại phụ thuộc theo thứ tự: validator trước — pass thì carry-forward (phê duyệt giữ nguyên nếu hash phần được duyệt không đổi), fail thì sinh lại.
6. Đánh giá lại gate bị ảnh hưởng; gửi duyệt lại HA bị mất hiệu lực; đóng revision khi không còn stale/invalid. Quá 3 vòng QA → dừng và hỏi tôi.
""", ['revision_record', 'lịch sử revision'], ['module không liên quan không bị chạy lại', 'HA mất hiệu lực đúng chỗ'], ['Vá ở hạ lưu', 'Quên đóng revision nên job kẹt ITERATION'], 'C16', None)

P('C18', 'C', 'Gói duyệt theo đợt (3 đợt/pilot)', 'Mẫu gói duyệt đợt 1, 2, 3.',
  'Trước mỗi lần xin HA.', ['APPROVAL_CADENCE', 'PROJECT_DIR'], ['artifact + số đo'],
  """
GÓI DUYỆT — chọn mẫu theo đợt

ĐỢT 1 (HA-01..03): topic brief; cấu trúc + rationale + ngân sách pha; SCRIPT đầy đủ dạng bảng (id | pha | câu | fact); ghi chú nghiên cứu + nguồn; fact cần tôi xác minh; quyền cần xác nhận; hạn chế đề nghị chấp nhận; AI không đánh giá được (độ cuốn hút, tính đúng).
ĐỢT 2 (HA-04..06): FILE AUDIO để nghe (vo.wav + từng câu) + số đo (thời lượng, từ/s, âm lượng TB/đỉnh, ngắt nghỉ) + phương pháp căn chỉnh và độ khớp; bảng nhân vật/nền; contact sheet TẤT CẢ cảnh có caption thật; storyboard (cảnh | câu | cỡ cảnh | camera | nhân vật); thống kê caption; lệch timeline và revision đã làm; QA pre-render; giới hạn hình ảnh đã biết; hạn chế cần chấp nhận (căn chỉnh ASR, quyền giọng).
ĐỢT 3 (HA-07..09): rough cut MP4 + số đo trên video; QA-IDENT; defect; sổ hạn chế; chín câu hỏi kiểm tra.
Mỗi gói có CÂU QUYẾT ĐỊNH MỘT DÒNG và lựa chọn Duyệt / Cần sửa. Chỉ ghi approval sau khi tôi trả lời; "Duyệt cả 3" chỉ có hiệu lực cho các HA nêu trong câu hỏi.
""", ['batchN_review_package.md'], ['có đường dẫn nghe/xem', 'nêu cái AI không đánh giá'], ['Gói không có thứ để nghe/xem'], 'C16', None)

P('C19', 'C', 'Một prompt chạy cả video', 'Prompt tổng để điều phối toàn bộ C00–C17 với Skill, dừng ở từng điểm duyệt.',
  'Khi đã có Skill và muốn làm video mới nhanh.', ['TOPIC', 'LEVEL', 'TARGET_DURATION', 'VOICE_CHOICE', 'VISUAL_TOOLCHAIN', 'APPROVAL_CADENCE', 'SKILL_DIR', 'PROJECT_DIR', 'JOB_ID'], ['Skill Rich Clips', 'chủ đề đã duyệt'],
  """
Hãy dùng Skill Rich Clips ({{SKILL_DIR}}) để tạo video mới.
Chủ đề: {{TOPIC}} (mức {{LEVEL}}); thời lượng {{TARGET_DURATION}}; giọng: {{VOICE_CHOICE}}; hình: {{VISUAL_TOOLCHAIN}}; nhịp duyệt: {{APPROVAL_CADENCE}}.
Cách làm: đọc SKILL.md và workflow/orchestration.md; chạy env_check; init job {{JOB_ID}} ở thư mục {{PROJECT_DIR}}\\pilots; làm lần lượt C01→C16 (modules/Mxx_*.md); mỗi artifact nộp qua rc_cli submit kèm --decisions (Rule ID); chạy gate; DỪNG ở mỗi gói duyệt, nộp gói theo C18 và CHỜ tôi trả lời; chỉ ghi approve sau câu trả lời của tôi. Không render trước HA-06; QA chính thức sau HA-07; lỗi → revision (C17). Tuân thủ 01_MASTER_RULES. Cuối cùng viết báo cáo: đã làm / chưa làm / chưa kiểm / hạn chế / việc tiếp theo.
""", ['video + báo cáo'], ['mọi HA có quyết định của tôi', 'trace không lỗi'], ['Cho AI tự duyệt để chạy liền một mạch'], 'C00', None)
