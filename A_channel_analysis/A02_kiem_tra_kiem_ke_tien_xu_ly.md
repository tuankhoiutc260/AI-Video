# A02 — Kiểm tra kiểm kê & tiền xử lý

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** A01  ·  **Sau đó:** A03

**Mục tiêu.** Xác nhận fps, kiểm kê audio, caption và ánh xạ ID video.

**Khi nào dùng.** Ngay sau A01, trước khi trích khung hình.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |

## Đầu vào cần có

- 01_video_inventory.md
- videos/

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 1.1 — KIỂM TRA KIỂM KÊ VÀ TIỀN XỬ LÝ

Dựa trên 01_video_inventory.md và thư mục video, thực hiện (không sửa tệp bước 1):
1. Kiểm tra FPS: r_frame_rate và avg_frame_rate từng video; CFR hay VFR; chênh lệch nào bất thường.
2. Kiểm kê âm thanh: có/không audio, codec, tần số mẫu, số kênh, thời lượng audio so với video, mức âm lượng (volumedetect: mean/max).
3. Kiểm kê caption: caption cháy cứng (burned-in) hay phụ đề rời (soft subs)? Có/không; quan sát trên vài khung mẫu (OBSERVED) — không kết luận nếu không nhìn thấy.
4. Ánh xạ ID: bảng v01…vNN ↔ tên tệp ↔ tiêu đề ↔ URL (ID này dùng xuyên suốt các bước sau).
5. Ghi mọi sai khác giữa kiểm kê bước 1 và đo mới (không sửa bước 1, chỉ ghi nhận).
Đầu ra: 01_1_preprocessing_validation.md. {{CPU_POLICY}}. Dừng và báo cáo.
````

## Đầu ra

- 01_1_preprocessing_validation.md

## Tiêu chí hoàn thành

- [ ] bảng ID v01…vNN
- [ ] có số đo fps/audio cho mọi video
- [ ] ghi rõ phần chưa xác định

## Lỗi thường gặp (đã trải qua)

- Dùng ID khác nhau giữa các bước
- Kết luận caption từ tên tệp thay vì nhìn khung hình

## Chuyển bước

Chỉ sang `A03` khi tôi yêu cầu.
