# -*- coding: utf-8 -*-
"""Part 2: track A - reverse-engineer a channel (Steps 1-6)."""
from pp_core import P

P('A01', 'A', 'Video Data Inventory (tải mẫu + kiểm kê)', 'Tải {{N_VIDEOS}} video mẫu của kênh và lập bản kiểm kê, chưa phân tích.',
  'Bắt đầu dự án mới với một kênh mới.', ['CHANNEL_URL', 'N_VIDEOS', 'SELECTION_CRITERIA', 'PROJECT_DIR'], ['URL kênh', 'yt-dlp + ffprobe (dò trước)'],
  """
BƯỚC 1 — KIỂM KÊ VÀ CHUẨN BỊ DỮ LIỆU (chỉ kiểm kê, không phân tích)

Kênh: {{CHANNEL_URL}}
Việc cần làm:
1. Dò công cụ (yt-dlp, ffprobe, ffmpeg) bằng lệnh; báo cái nào thiếu và DỪNG hỏi tôi trước khi cài.
2. Tạo thư mục {{PROJECT_DIR}}\\videos (mẫu) — chỉ tải {{N_VIDEOS}} video theo tiêu chí: {{SELECTION_CRITERIA}}.
   Nếu video không đạt (không phải Shorts, bị chặn, tải lỗi, nội dung trùng...), KHÔNG tự thay: báo tôi và đề xuất ứng viên thay thế để tôi chọn.
3. Đặt tên tệp có số thứ tự + tiêu đề rút gọn (ví dụ 01_Title.mp4). Ghi nhận cả video bị loại và lý do ở thư mục riêng (excluded).
4. Tạo 01_video_inventory.md gồm bảng: số thứ tự, tệp, tiêu đề đầy đủ, URL, lượt xem tại thời điểm tải, độ dài, độ phân giải, tỷ lệ khung, fps, số frame, codec, bitrate, kích thước, trạng thái tải.
   Mọi thông số kỹ thuật lấy từ ffprobe (MEASURED). KHÔNG đoán thông tin kỹ thuật; thiếu thì ghi "không rõ".
5. Phần cuối: danh sách điểm cần chú ý cho bước sau (ví dụ video có tiêu đề/độ dài bất thường), không kết luận về phong cách.
Ràng buộc: {{CPU_POLICY}}. Dừng sau khi xong 01_video_inventory.md và báo cáo theo mẫu cuối bước.
""",
  ['videos/ (mẫu)', '01_video_inventory.md', 'thư mục excluded (nếu có)'], ['đủ N video đã tải và mở được', 'mọi thông số kỹ thuật có nguồn ffprobe', 'không có kết luận phong cách'],
  ['Tự thay video lỗi mà không hỏi', 'Điền fps/bitrate theo cảm giác', 'Quên lưu lượt xem tại thời điểm tải (số thay đổi theo thời gian)'], None, 'A02')

P('A02', 'A', 'Kiểm tra kiểm kê & tiền xử lý', 'Xác nhận fps, kiểm kê audio, caption và ánh xạ ID video.',
  'Ngay sau A01, trước khi trích khung hình.', ['PROJECT_DIR'], ['01_video_inventory.md', 'videos/'],
  """
BƯỚC 1.1 — KIỂM TRA KIỂM KÊ VÀ TIỀN XỬ LÝ

Dựa trên 01_video_inventory.md và thư mục video, thực hiện (không sửa tệp bước 1):
1. Kiểm tra FPS: r_frame_rate và avg_frame_rate từng video; CFR hay VFR; chênh lệch nào bất thường.
2. Kiểm kê âm thanh: có/không audio, codec, tần số mẫu, số kênh, thời lượng audio so với video, mức âm lượng (volumedetect: mean/max).
3. Kiểm kê caption: caption cháy cứng (burned-in) hay phụ đề rời (soft subs)? Có/không; quan sát trên vài khung mẫu (OBSERVED) — không kết luận nếu không nhìn thấy.
4. Ánh xạ ID: bảng v01…vNN ↔ tên tệp ↔ tiêu đề ↔ URL (ID này dùng xuyên suốt các bước sau).
5. Ghi mọi sai khác giữa kiểm kê bước 1 và đo mới (không sửa bước 1, chỉ ghi nhận).
Đầu ra: 01_1_preprocessing_validation.md. {{CPU_POLICY}}. Dừng và báo cáo.
""",
  ['01_1_preprocessing_validation.md'], ['bảng ID v01…vNN', 'có số đo fps/audio cho mọi video', 'ghi rõ phần chưa xác định'], ['Dùng ID khác nhau giữa các bước', 'Kết luận caption từ tên tệp thay vì nhìn khung hình'], 'A01', 'A03')

P('A03', 'A', 'Trích khung hình thích ứng & phân tích thời gian', 'Trích khung hình theo nhiều mật độ (2/5/10/30 fps) có kiểm soát, không tạo khung giả.',
  'Sau A02.', ['PROJECT_DIR', 'CPU_POLICY'], ['videos/', '01_1_preprocessing_validation.md'],
  """
BƯỚC 2 — TRÍCH KHUNG HÌNH VÀ PHÂN TÍCH THỜI GIAN

Mục tiêu: có kho khung hình đủ để phân tích cấu trúc hình ảnh và nhịp dựng, KHÔNG tạo/ngoại suy khung hình.
1. Lấy mẫu thích ứng theo mục đích:
   - 2 fps: cấu trúc toàn video;  - 5 fps: nhịp cảnh;  - 10 fps: chuyển động/chuyển cảnh;  - 30 fps: chỉ quanh các điểm nghi là cắt/chuyển cảnh/đổi caption (cửa sổ ngắn).
2. Cấu trúc thư mục: frames/vNN/<mật_độ>/..., kèm frames/manifest.csv (video, mật_độ, chỉ số khung, thời điểm giây, đường dẫn).
3. Phát hiện cảnh/chuyển cảnh (nêu thuật toán và ngưỡng), tách "cắt cứng 1 frame" khỏi "hòa trộn nhiều frame".
4. Báo cáo 02_frame_extraction_report.md: tham số, số khung từng video, thời gian chạy, lỗi, hạn chế (mẫu thưa có thể bỏ sót chuyển cảnh nhanh).
Ràng buộc: {{CPU_POLICY}} — chạy từng video một, ghi tiến độ; nếu một lệnh dự kiến > vài phút thì chạy nền. Dừng và báo cáo.
""",
  ['frames/ + manifest.csv', '02_frame_extraction_report.md'], ['manifest khớp số tệp thật', 'không có khung giả/nội suy', 'ghi hạn chế lấy mẫu'], ['Trích 30 fps toàn bộ (quá nặng, vô ích)', 'Không ghi manifest nên bước sau trích dẫn sai'], 'A02', 'A04')

P('A04', 'A', 'Phân tích hình ảnh sâu (thử 3 video rồi mở rộng)', 'Mô tả phong cách hình ảnh có bằng chứng: nhân vật, môi trường, camera, màu, caption.',
  'Sau A03.', ['PILOT_ANALYSIS_VIDEOS', 'PROJECT_DIR', 'CPU_POLICY'], ['frames/', 'manifest.csv'],
  """
BƯỚC 3 — PHÂN TÍCH HÌNH ẢNH SÂU

Quy trình: (a) phân tích thử {{PILOT_ANALYSIS_VIDEOS}} → báo tôi xem phương pháp có ổn không; (b) sau khi tôi đồng ý mới phân tích các video còn lại.
Với mỗi video, mô tả (mỗi nhận định gắn nhãn OBSERVED/MEASURED/INFERRED/UNVERIFIED + khung hình dẫn chứng dạng vNN fNNNN):
- Nhân vật: hình dạng, viền, tỷ lệ (ước lượng, không khẳng định số), mặt/biểu cảm, trang phục, cách phân biệt vai trò.
- Môi trường: mức hoàn thiện (2D/3D/stylized...), số lớp không gian, kỹ thuật tạo chiều sâu, bảng màu, ánh sáng.
- Camera: cỡ cảnh, chuyển động (mô tả hiệu ứng nhìn thấy, không dùng thuật ngữ máy quay nếu không chắc), chuyển cảnh.
- Caption: có/không, vị trí, kiểu, số từ mỗi lần hiện, tần suất đổi (đo bằng OCR/khung nếu có).
- Chữ trong cảnh, đồ họa phủ.
Đầu ra trong analysis\\step-03-visual-analysis\\: 03_pilot_analysis.md, 03_video_visual_profiles.md, 03_cross_video_comparison.md, 03_visual_evidence.csv (mỗi dòng một bằng chứng: id, video, khung, nhãn, mô tả), 03_analysis_gaps.md, 03_execution_summary.md.
Quy tắc: không suy từ một khung sang cả video nếu chưa kiểm khung khác; ghi khoảng trống (G-##); {{CPU_POLICY}}. Dừng và báo cáo.
""",
  ['analysis/step-03-visual-analysis/ (6 tệp)'], ['mọi nhận định có nhãn + dẫn chứng', 'khoảng trống ghi rõ', 'đã có xác nhận của tôi sau bước thử'], ['Mô tả "cảm giác" không dẫn chứng', 'Khẳng định số tỷ lệ cơ thể từ vài khung'], 'A03', 'A05')

P('A05', 'A', 'Phân tích mẫu hình xuyên video', 'Phân loại đặc điểm CORE/COMMON/OPTIONAL/OUTLIER theo tần suất.',
  'Sau A04.', ['CORE_THRESHOLD', 'PROJECT_DIR'], ['kết quả bước 3', 'bước 1–2'],
  """
BƯỚC 4 — PHÂN TÍCH MẪU HÌNH XUYÊN VIDEO

Dùng kết quả bước 1–3 (không đọc lại video nếu không cần; nếu cần kiểm một điểm thì nêu rõ).
1. Lập bảng tần suất cho từng đặc điểm: bao nhiêu video có (n/{{N_VIDEOS}}), loại bằng chứng, danh sách video không có.
2. Phân loại theo quy tắc trong 02_EVIDENCE: CORE (ngưỡng {{CORE_THRESHOLD}}, bằng chứng OBSERVED/MEASURED), COMMON, OPTIONAL, OUTLIER/VIDEO-SPECIFIC. Phần INFERRED tách riêng.
3. Với mỗi OUTLIER: mô tả video nào, khác gì, có thể do bối cảnh nào (đánh dấu INFERRED).
4. Ghi các mâu thuẫn giữa bước (K-##) và khoảng trống (G-##).
KHÔNG viết hướng dẫn tạo video hay Style Bible ở bước này.
Đầu ra: 04_cross_video_pattern_analysis.md (+ dữ liệu phụ trong analysis\\step-04-pattern-analysis\\). Dừng và báo cáo.
""",
  ['04_cross_video_pattern_analysis.md'], ['mỗi đặc điểm có n/N và lớp', 'OUTLIER giải thích', 'không có nội dung Skill/Style Bible'], ['Gộp suy luận vào CORE', 'Làm tròn tần suất mà không ghi n/N'], 'A04', 'A06')

P('A06', 'A', 'Kể chuyện, âm thanh & dựng', 'Phân tích voice-over, nhạc/SFX, nhịp dựng, caption–giọng, cấu trúc kể chuyện, tích hợp hình–lời.',
  'Sau A05.', ['ASR_MODEL', 'CONTENT_LANGUAGE', 'CPU_POLICY', 'PROJECT_DIR'], ['video + audio', 'kết quả bước 1–4'],
  """
BƯỚC 5 — KỂ CHUYỆN, ÂM THANH VÀ DỰNG (đào sâu)

Yêu cầu của tôi là "nghe trực tiếp". Nếu bạn KHÔNG nghe được audio: nói rõ ngay, KHÔNG giả vờ nghe; thay bằng đo (ffmpeg volumedetect/ebur128/silencedetect, F0 nếu có công cụ) + phiên âm. Mọi nhận định cần "nghe" (giới tính, accent, cảm xúc, có/không nhạc nền, SFX, ambience) ghi UNVERIFIED trừ khi đo được.
Trước khi tải mô hình ASR ({{ASR_MODEL}}) phải hỏi tôi.
Phân tích và ghi vào analysis\\step-05-storytelling-audio-editing\\ (10 tệp):
05_voice_over_analysis.md (từ/s, ngắt nghỉ, âm lượng, F0 nhất quán), 05_music_sound_effects.md, 05_editing_pacing_analysis.md (vi mô/vĩ mô, giữ cảnh, cắt cứng vs hòa trộn), 05_caption_synchronization.md (độ phủ lời, nhịp nhóm, lệch caption–giọng), 05_storytelling_deep_analysis.md (hook, cấu trúc pha, tiết lộ, kết, curiosity gap), 05_audio_visual_integration.md (hình minh họa đúng lời, độ lệch), 05_av_timeline.csv (mỗi dòng một sự kiện; định nghĩa tập trường ở đầu tệp, ví dụ: video, t_start, t_end, loại sự kiện, câu/từ, pha, cỡ cảnh, caption, âm lượng...), 05_cross_video_comparison.md, 05_analysis_gaps.md, 05_execution_summary.md.
Quy tắc: định nghĩa rõ mỗi số đo (ví dụ "cắt cứng" là gì, "nhóm caption" là gì) vì định nghĩa khác nhau cho số khác nhau (đó là nguồn mâu thuẫn chính); {{CPU_POLICY}}. Dừng sau bước 5, không sang bước 6.
""",
  ['analysis/step-05-storytelling-audio-editing/ (10 tệp)'], ['không có nhận định "nghe" nào không có phép đo', 'mỗi số đo có định nghĩa', 'khoảng trống G-## liệt kê'], ['Giả vờ nghe và mô tả giọng', 'Trộn hai định nghĩa "cắt cứng" rồi báo mâu thuẫn'], 'A05', 'A07')

P('A07', 'A', 'Ma trận hợp nhất bằng chứng', 'Gộp mọi phát hiện bước 1–5 thành một ma trận có ID, xử lý mâu thuẫn.',
  'Sau A06; trước khi viết Style Bible.', ['PROJECT_DIR'], ['toàn bộ tài liệu bước 1–5'],
  """
BƯỚC 6.1 — MA TRẬN HỢP NHẤT BẰNG CHỨNG

Trước khi làm: LIỆT KÊ các tệp nguồn bạn sẽ đọc (đường dẫn) và báo tệp nào thiếu. KHÔNG viết Style Bible. KHÔNG sửa tệp bước 1–5.
1. Với mỗi phát hiện: một dòng trong 06_evidence_matrix.csv: finding_id (F-###), nhóm, mô tả, lớp đề xuất (CORE/COMMON/OPTIONAL/OUTLIER/UNVERIFIED), loại bằng chứng, n/N, độ tin cậy, nguồn (tệp + mục), group_id (gộp bản trùng).
2. 06_evidence_conflicts.md: mỗi mâu thuẫn K-##: hai nguồn, hai kết quả, nguyên nhân khả dĩ (định nghĩa/phương pháp), xử lý mặc định đề xuất, ảnh hưởng.
3. 06_core_patterns.md: các đặc điểm CORE kèm bằng chứng.
4. 06_consolidation_summary.md: số liệu tổng, khoảng trống G-##, điểm cần tôi duyệt.
Kiểm tra: mọi finding có nguồn; không finding CORE nào chỉ dựa vào INFERRED. Dừng và báo cáo.
""",
  ['analysis/step-06-style-bible/: 06_evidence_matrix.csv, 06_evidence_conflicts.md, 06_core_patterns.md, 06_consolidation_summary.md'], ['mọi finding có ID + nguồn', 'mâu thuẫn K-## có đề xuất xử lý', 'chưa có Style Bible'], ['Đọc lướt không liệt kê nguồn', 'Âm thầm chọn một bên khi có mâu thuẫn'], 'A06', 'A08')

P('A08', 'A', 'Style Bible V1', 'Viết Style Bible có quy tắc truy xuất được, tách Verified / Flexible / Unverified.',
  'Sau A07 và sau khi tôi duyệt cách xử lý mâu thuẫn (có thể "Duyệt mặc định").', ['PROJECT_DIR'], ['ma trận bước 6.1', 'quyết định K-## của tôi'],
  """
BƯỚC 6.2 — STYLE BIBLE V1

Đầu vào: 06_evidence_matrix.csv + 06_evidence_conflicts.md + quyết định K-## của tôi (nếu tôi nói "Duyệt mặc định" thì dùng xử lý mặc định và ghi vào Nhật ký quyết định).
Cấu trúc 10 mục: 00 phạm vi + nhật ký quyết định; 01 nhận diện kênh; 02 nhân vật; 03 môi trường; 04 camera; 05 kể chuyện; 06 âm thanh; 07 caption; 08 dựng/nhịp; 09 tích hợp hình–lời; 10 danh sách kiểm (Verified / Flexible / Unverified).
Mỗi quy tắc là một "thẻ": Rule ID, lớp, loại bằng chứng, độ tin cậy, finding ID nguồn, phạm vi, giới hạn, hướng dẫn áp dụng, cách kiểm QA (đo được càng cụ thể càng tốt, có ngưỡng và nguồn ngưỡng).
Quy tắc nghiêm: Verified Rule chỉ từ CORE có bằng chứng OBSERVED/MEASURED; phần INFERRED loại khỏi quy tắc; Unverified ghi rõ "không dùng làm yêu cầu".
Đầu ra (analysis\\step-06-style-bible\\): 06_rich_clips_style_bible_v1.md, 06_visual_style_reference.md, 06_storytelling_reference.md, 06_audio_caption_reference.md, 06_production_qa_checklist.md, 06_style_bible_traceability.csv (rule → finding → nguồn), 06_style_bible_summary.md.
Kiểm tra tự động: mọi Rule ID trong tài liệu có trong traceability; mọi finding được dẫn có trong ma trận; không Verified Rule nào dẫn tới finding không-CORE. Dừng và báo cáo.
""",
  ['7 tệp Style Bible', '06_style_bible_traceability.csv'], ['đếm Verified/Flexible/Unverified', 'kiểm tự động truy xuất đạt', 'điểm cần tôi xác nhận được nêu'], ['Viết quy tắc không có ngưỡng đo', 'Đưa giả thuyết vào Verified'], 'A07', 'B01')

P('A09', 'A', 'Đóng khoảng trống (tùy chọn)', 'Đo các khoảng trống G-## còn mở để thăng cấp Unverified → Verified khi có bằng chứng.',
  'Khi có thể đo thêm (nghe được, đo caption px, đo tỷ lệ nhân vật).', ['PROJECT_DIR', 'CPU_POLICY'], ['Style Bible + danh sách G-##'],
  """
ĐÓNG KHOẢNG TRỐNG G-##

Với từng khoảng trống tôi chọn (ví dụ: G-01 nghe audio/loại giọng; G-02 đặc tả caption: font, cỡ, độ dày viền; G-03 tỷ lệ đầu/thân nhân vật):
1. Đề xuất phương pháp đo + công cụ + chi phí CPU; HỎI tôi trước khi cài/tải.
2. Đo trên toàn bộ {{N_VIDEOS}} video (hoặc nêu rõ mẫu), ghi n/N và phân bố.
3. Chỉ khi đạt ngưỡng {{CORE_THRESHOLD}} mới đề xuất thăng cấp rule; viết đề xuất thay đổi Style Bible (phiên bản mới V1.x, KHÔNG ghi đè V1), kèm finding ID mới.
4. Chạy bộ kiểm tra truy xuất và (nếu đã có Skill) chạy lại validator liên quan.
Đầu ra: báo cáo đo + đề xuất thay đổi. Dừng và hỏi tôi duyệt.
""",
  ['báo cáo đo', 'đề xuất Style Bible V1.x'], ['không sửa V1', 'có finding ID mới', 'có ngưỡng và n/N'], ['Thăng cấp rule vì "có vẻ đúng"'], 'A08', 'B05')
