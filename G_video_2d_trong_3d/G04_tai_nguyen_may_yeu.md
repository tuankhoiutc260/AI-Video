# G04 — Giữ máy yếu không sập

Đo trên i7-8565U + GPU tích hợp/MX130, không WebGPU.

## Quy tắc
1. **Một tiến trình, một luồng:** `concurrency = 1`; không chạy render song song với thứ nặng khác.
2. **Rào RAM:** kiểm RAM trống mỗi giây; **cảnh báo < 2000 MB, dừng < 350 MB** và cho phép chạy lại tiếp (khung đã có thì bỏ qua).
3. **Hai mức chất lượng** trong cấu hình: `preview` (bóng 1024, cỏ 8000, lá 2500, mật độ cây 0,55, không khử răng cưa) và `final` (bóng 2048, cỏ 26000, lá 7000, mật độ 1,0, MSAA 4×).
4. **Thử bằng `renderScale` 0,5**, final ở 1,0.
5. **Tiến độ dạng tệp:** ghi `render/progress.json` (giai đoạn, phần trăm, thời điểm) để người dùng theo dõi realtime.
6. **Không xoá thư mục đang là cwd của tiến trình nền** (lỗi đã gặp: tiến trình nền thoát mã 1, log trống). Luôn `cd` về đường dẫn tuyệt đối của dự án.
7. **Tác vụ dài báo ETA kèm lệnh PowerShell theo dõi.**

## Số đo tham chiếu (cùng máy)
| Việc | Thời gian |
|---|---|
| Đóng gói bundle Remotion | ~6 s |
| Một khung thử preview/0,5 | 4–8 s |
| 300 khung final 1080×1920 + DOF | ~1 phút 45 giây (rồi mã hoá vài chục giây) |
| Khói Babylon 300 khung | ~12 s |

## GPU treo (Blender, TDR)
Triệu chứng: Blender thoát mã 127 giữa chừng. Nguyên nhân: tác vụ GPU quá lâu. Cách tránh: tắt hộp sương thể tích, giảm độ phân giải bóng (`shres` 0,5), giảm mật độ cảnh. Chỉnh `TdrDelay` trong Registry **cần hỏi người dùng**.
