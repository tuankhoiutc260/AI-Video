# 03 — LƯU Ý MÔI TRƯỜNG (Windows + PowerShell) — các bẫy đã gặp

| Bẫy | Cách tránh |
|---|---|
| Không dùng được heredoc bash (`<<'EOF'`) trong PowerShell | viết tệp bằng công cụ ghi tệp rồi chạy `python tệp.py` |
| Dấu backtick trong chuỗi PowerShell nhân đôi/phá ký tự (`` `0 `` thành byte null) khi dùng để ghi mã/Markdown | không ghi mã/Markdown qua chuỗi PowerShell; dùng công cụ ghi tệp |
| `ffmpeg` bộ lọc dài/ký tự `:` trong đường dẫn Windows | chạy trong thư mục chứa tệp, dùng đường dẫn tương đối; sao chép mô hình vào thư mục làm việc |
| `-vsync` bị bỏ ở ffmpeg mới | dùng `-fps_mode cfr` |
| JSON có BOM (do `Set-Content`/`Out-File`) | ghi bằng Python `encoding='utf-8'`, đọc bằng `utf-8-sig` |
| Chuỗi tiếng Việt bị hỏng khi pipe (cp1252) | đặt `sys.stdout.reconfigure(encoding='utf-8')`; trong `subprocess` thêm `encoding='utf-8'` |
| Thiếu VC++ runtime làm `onnxruntime`/`parselmouth` không nạp | dùng phương án khác hoặc ghi UNVERIFIED; không cài nếu chưa hỏi |
| `pip install --user` + `python -I` không thấy gói | dùng `python -E` hoặc bỏ `-I` khi cần gói ở user site |
| Không có `pytest`/`git`/`pwsh` | dùng `unittest`; không giả định có công cụ — dò bằng `Get-Command` |
| Sự kiện word-boundary của SAPI không khớp audio | không dùng; căn chỉnh từ bằng ASR từng từ + khớp chuỗi |
| Tệp MP4 render dở khi bị dừng | xóa tệp dở; không ghi báo cáo cho tệp dở |
| `Get-Content` hiển thị tiếng Việt sai trong console | đó là lỗi hiển thị; kiểm bằng Python đọc `utf-8` |

Luôn dò công cụ trước khi dùng: `ffmpeg -version`, `ffprobe`, `python --version`, gói Python cần thiết, `Get-Command`. Không giả định một công cụ đã cài.
