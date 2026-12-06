# D03 — 9 CỔNG CHẤT LƯỢNG (PASS / FAIL / PASS WITH LIMITATIONS)

Chính sách mức nghiêm trọng: **Blocker** → luôn FAIL (không PWL) · **Major** → FAIL trừ khi người dùng chấp nhận có lý do (⇒ PWL) · **Minor** → PWL tự động, ghi sổ hạn chế · **Unverified** → không ảnh hưởng quyết định, luôn liệt kê.

| Gate | Đánh giá | PASS khi | FAIL khi (ví dụ) | PWL khi (ví dụ) | Duyệt |
|---|---|---|---|---|---|
| 1 Topic | topic_brief | đủ unusual/mechanism/withheld; format 1080×1920@30; quyền không blocked | thiếu đầu vào bắt buộc; quyền blocked | fact chưa xác minh đã gắn nhãn; quyền pending; thời lượng ngoài khoảng có lý do | HA-01 |
| 2 Story | story_plan | hook trỏ đúng fact; ngân sách pha tổng=1; không CTA | CTA; hook không trả lời được | dùng cấu trúc OPTIONAL đã khai báo | HA-02 |
| 3 Script | script | không chào hỏi/CTA; mật độ lời đúng; withheld trả lời trước câu cuối; 0 trùng nguồn | CTA; trùng nguyên văn; fact disputed | fact chưa xác minh được chấp nhận | HA-03 |
| 4 Voice | voice_spec + voice_alignment | từ/s, ngắt nghỉ, âm lượng trong khoảng; căn chỉnh forced; quyền giọng cleared | ngoài khoảng chưa có ngoại lệ; căn chỉnh failed; quyền blocked | căn chỉnh ASR/ước lượng được chấp nhận; quyền pending được xác nhận | HA-04 (nghe) |
| 5 Timeline | narrative_timeline aligned | pha phủ kín; câu đủ & đúng thứ tự; timing từ audio | khoảng trống/chồng; script–audio lệch từng từ | kế thừa hạn chế căn chỉnh | — |
| 6 Visual plan | design, visual, camera, caption | CHR/ENV CORE đạt; đủ cỡ cảnh; khung đầu tốt; caption trong khoảng | đầu không phải trứng; thiếu cỡ cảnh; caption sai vị trí/nhịp | minh họa dưới ngưỡng được chấp nhận; animation thử nghiệm đã khai báo | HA-05 (+HA-06 ở gate 7) |
| 7 AV integration | av_map + production_plan + QA pre | illustration trong dung sai; retiming xử lý; quyền không unknown | timeline_mode≠aligned; retiming vượt ngân sách vòng | vài minh họa lệch được chấp nhận; tác vụ chuyển MANUAL | HA-06 |
| 8 Render | render_report | 1080×1920, 30 fps CFR, AAC 44,1 kHz stereo; thời lượng ±1 frame; âm lượng đúng | định dạng sai; dùng asset chưa duyệt | lỗi hình nhỏ được chấp nhận | HA-07 |
| 9 Final QA | qa_report | QA-IDENT 5/5; mọi Verified Rule có kết quả; không blocker/major mở | blocker mở; >3 vòng QA | còn hạn chế đã được chấp nhận ("đạt có hạn chế") | HA-08, HA-09 |
