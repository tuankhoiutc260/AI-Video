# C13 — Audio-Visual integration (Gate 7)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C12  ·  **Sau đó:** C14  ·  **Cổng chất lượng:** Gate 7

**Mục tiêu.** Hợp nhất hình, camera, caption với timeline thật; quyết định retiming.

**Khi nào dùng.** Sau khi có aligned timeline, kế hoạch hình/camera, caption final.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- narrative_timeline (aligned)
- visual_beat_plan
- camera_plan
- caption_timeline
- voice_alignment

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
AUDIO-VISUAL INTEGRATION
1. illustration_map: với mỗi anchor — spoken_at (từ aligned), shown_at, offset, within_tolerance (±1 s; quan sát ±0,5 s). CHỈ cộng độ lệch provisional→aligned khi hành động là auto_shift; nếu đã lập lại kế hoạch trên timing thật thì KHÔNG cộng lần hai (lỗi đã gặp).
2. retiming: lệch ≤ 0,5 s → auto_shift; lớn hơn → replan_visual/replan_camera (đã làm qua revision).
3. transition_placement: ghi khoảng cách tới ranh giới câu (ưu tiên, không bắt buộc).
4. audio_suggestions: rỗng, trừ khi tôi yêu cầu (basis user_request). Không đề xuất nhạc/SFX/ambience.
5. QA pre_render_gate; GATE-7: kiểm lại mọi V01–V10 trên kế hoạch hợp nhất; quyền không unknown/blocked; công cụ có trạng thái thật.
Gói duyệt HA-06: storyboard, camera, caption, production plan (công cụ, chi phí), tỷ lệ minh họa.
````

## Đầu ra

- av_map
- qa_report (pre_render_gate)
- gate_result Gate 7

## Tiêu chí hoàn thành

- [ ] tolerance đạt
- [ ] retiming xử lý đúng
- [ ] không gợi ý âm thanh vô cớ

## Lỗi thường gặp (đã trải qua)

- Cộng lệch hai lần sau replan

## Chuyển bước

Chỉ sang `C14` khi tôi yêu cầu.
