# C12 — Caption planning

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C08  ·  **Sau đó:** C13  ·  **Cổng chất lượng:** Gate 6

**Mục tiêu.** Nhóm caption 1–2 từ, thời điểm theo lời, kiểu cố định.

**Khi nào dùng.** Draft sau timeline provisional; final sau căn chỉnh audio.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- script
- narrative_timeline
- voice_alignment

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
CAPTION PLANNING
- Văn bản = ĐÚNG từ của script (text_source script_exact). Nhóm 1–2 từ (tối đa 4; ≥85% nhóm ≤2 từ; trung bình 1,4–2,0 từ/nhóm).
- Nhịp 1,8–2,8 nhóm/s; giữ trung vị 0,30–0,45 s: thử nhiều ngưỡng độ dài từ (từ dài đứng riêng, từ ngắn ghép đôi) và chọn ngưỡng đạt khoảng này.
- Nhóm đầu/cuối mỗi câu GẮN vào ranh giới câu đã đo để không có lời nào thiếu caption (≤ 0,1%).
- Kiểu cố định cả video: trắng, viền đen dày, bóng nhẹ, căn giữa, tâm dọc ≈ 70% chiều cao; không tô màu từ khóa; không đổi kiểu ở hook/reveal. Font/cỡ/viền theo px chỉ là cài đặt thử nghiệm (UNVERIFIED).
- Ranh giới câu của caption khớp chỗ giọng nghỉ ±0,15 s.
Kiểm câu hỏi "caption có dễ đọc không?": xem contact sheet có caption thật; sau render đo độ phủ caption bằng pixel.
````

## Đầu ra

- caption_timeline (draft + final)

## Tiêu chí hoàn thành

- [ ] stats trong registry
- [ ] không lời nào thiếu caption
- [ ] văn bản = script

## Lỗi thường gặp (đã trải qua)

- Chia nhóm cố định 1/2 từ nên trung vị giữ lệch khoảng
- Không gắn nhóm vào ranh giới câu

## Chuyển bước

Chỉ sang `C13` khi tôi yêu cầu.
