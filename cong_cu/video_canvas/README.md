# Dựng video 2D bằng canvas (Edge headless + FFmpeg, không cần gói npm)

| File | Việc |
|---|---|
| `render.mjs` | Mở trang trong Edge headless, gọi `render(khung)`, đẩy khung sang FFmpeg |
| `nen_khong_gian.js` | Vẽ trời sao, mặt đất, hành tinh bằng canvas |
| `tong_hop_am.py` | Tổng hợp nhạc nền và hiệu ứng bằng numpy (không vướng bản quyền) |
| `tron_giong.py` | Cắt file lời đọc, đặt đúng thời điểm, hạ nhạc khi có lời |
| `dung_video.sh` | Chạy cả chuỗi: âm thanh → khung hình → ghép |

Cần: Windows có Microsoft Edge, Node ≥ 22, Python 3 + numpy, FFmpeg. Kit nhân vật tải `perfect-freehand` từ esm.sh nên cần mạng.

```
bash cong_cu/video_canvas/dung_video.sh <thư mục video> <trang.html> <thư mục tạm> <ra.mp4> [giọng.mp3]
```

## Lưu ý đã gặp

- Gradient của kit được lưu đệm: gọi `skin()` trước khi chụp `defs()`, nếu không hình mất màu.
- Bán kính âm trong `arc` làm hỏng cả đoạn render: chặn bằng `Math.max(0, r)`.
- Chụp bằng `canvas.toDataURL` (biến `CANVAS=1`) để tránh lỗi ghép mảnh của chụp màn hình headless.
- Máy chủ cục bộ khởi động chậm trên Windows: chờ trang trả lời rồi mới mở trình duyệt (bước chờ trong `dung_video.sh` mới thêm, chưa chạy thử trọn vẹn).
- Để hình và tiếng không lệch: đặt nhạc và hiệu ứng theo mốc của `timeline.json`, không gõ số giây tuyệt đối.
