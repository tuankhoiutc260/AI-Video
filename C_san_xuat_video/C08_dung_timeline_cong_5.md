# C08 — Timeline generation (Gate 5)

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** C07  ·  **Sau đó:** C09  ·  **Cổng chất lượng:** Gate 5

**Mục tiêu.** Timeline 2 lượt: provisional (ước lượng) rồi aligned (từ audio thật).

**Khi nào dùng.** Provisional sau HA-03; aligned sau khi có voice_alignment.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{JOB_ID}}` | Mã một lần sản xuất video | job |

## Đầu vào cần có

- script
- voice_alignment

## Prompt (sao chép nguyên khối)

> Dán `01_luat_chu_dao` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `cong_cu/render_prompt.py`).

````text
TIMELINE GENERATION
- Provisional: ước lượng thời lượng câu = số từ ÷ tốc độ (HIỆU CHUẨN bằng lần tổng hợp thử nếu đã có công cụ giọng; hằng số 3,8 từ/s đã lệch 0,8–2,8 s trong pilot) + ngắt nghỉ; phase phủ [0, tổng] liền mạch; beat từ C07.
- Aligned: dùng sentence_timings đo được; tính max_shift_vs_provisional so với VERSION 1 (provisional), không so với bản aligned cũ.
- Sau khi nộp aligned: các artifact kế hoạch (hình, camera) bị stale → chạy kiểm lại (revalidate); lệch > 0,5 s → lập lại kế hoạch hình + camera trên timing thật bằng revision (xem C17), và sinh lại av_map TRONG revision.
- GATE-5 (tự động): pha phủ kín không chồng; câu đủ & đúng thứ tự; timing_source=alignment; script–audio khớp từng từ (CC-03); tổng thời lượng trong 39–67 s.
````

## Đầu ra

- narrative_timeline (provisional + aligned)
- gate_result Gate 5

## Tiêu chí hoàn thành

- [ ] phase không khoảng trống
- [ ] đã tính lệch so với bản provisional
- [ ] đã xử lý stale

## Lỗi thường gặp (đã trải qua)

- So max_shift với bản aligned cũ ra 0,0
- Quên sinh lại av_map trong revision nên không đóng được

## Chuyển bước

Chỉ sang `C09` khi tôi yêu cầu.
