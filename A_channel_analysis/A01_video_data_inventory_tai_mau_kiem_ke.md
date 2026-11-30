# A01 — Video Data Inventory (tải mẫu + kiểm kê)

- **Nhóm:** Phân tích kênh (Bước 1–6): từ tải mẫu đến Style Bible
- **Trước đó:** —  ·  **Sau đó:** A02

**Mục tiêu.** Tải {{N_VIDEOS}} video mẫu của kênh và lập bản kiểm kê, chưa phân tích.

**Khi nào dùng.** Bắt đầu dự án mới với một kênh mới.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHANNEL_URL}}` | Kênh YouTube cần phân tích — ví dụ đã dùng: xem E_examples/E01 | <URL kênh> |
| `{{N_VIDEOS}}` | Số video mẫu | 20 |
| `{{SELECTION_CRITERIA}}` | Tiêu chí chọn video mẫu | Shorts có lượt xem cao nhất |
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |

## Đầu vào cần có

- URL kênh
- yt-dlp + ffprobe (dò trước)

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
BƯỚC 1 — KIỂM KÊ VÀ CHUẨN BỊ DỮ LIỆU (chỉ kiểm kê, không phân tích)

Kênh: {{CHANNEL_URL}}
Việc cần làm:
1. Dò công cụ (yt-dlp, ffprobe, ffmpeg) bằng lệnh; báo cái nào thiếu và DỪNG hỏi tôi trước khi cài.
2. Tạo thư mục {{PROJECT_DIR}}\videos (mẫu) — chỉ tải {{N_VIDEOS}} video theo tiêu chí: {{SELECTION_CRITERIA}}.
   Nếu video không đạt (không phải Shorts, bị chặn, tải lỗi, nội dung trùng...), KHÔNG tự thay: báo tôi và đề xuất ứng viên thay thế để tôi chọn.
3. Đặt tên tệp có số thứ tự + tiêu đề rút gọn (ví dụ 01_Title.mp4). Ghi nhận cả video bị loại và lý do ở thư mục riêng (excluded).
4. Tạo 01_video_inventory.md gồm bảng: số thứ tự, tệp, tiêu đề đầy đủ, URL, lượt xem tại thời điểm tải, độ dài, độ phân giải, tỷ lệ khung, fps, số frame, codec, bitrate, kích thước, trạng thái tải.
   Mọi thông số kỹ thuật lấy từ ffprobe (MEASURED). KHÔNG đoán thông tin kỹ thuật; thiếu thì ghi "không rõ".
5. Phần cuối: danh sách điểm cần chú ý cho bước sau (ví dụ video có tiêu đề/độ dài bất thường), không kết luận về phong cách.
Ràng buộc: {{CPU_POLICY}}. Dừng sau khi xong 01_video_inventory.md và báo cáo theo mẫu cuối bước.
````

## Đầu ra

- videos/ (mẫu)
- 01_video_inventory.md
- thư mục excluded (nếu có)

## Tiêu chí hoàn thành

- [ ] đủ N video đã tải và mở được
- [ ] mọi thông số kỹ thuật có nguồn ffprobe
- [ ] không có kết luận phong cách

## Lỗi thường gặp (đã trải qua)

- Tự thay video lỗi mà không hỏi
- Điền fps/bitrate theo cảm giác
- Quên lưu lượt xem tại thời điểm tải (số thay đổi theo thời gian)

## Chuyển bước

Chỉ sang `A02` khi tôi yêu cầu.
