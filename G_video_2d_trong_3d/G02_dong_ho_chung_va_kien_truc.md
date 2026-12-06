# G02 — Đồng hồ chung và kiến trúc

## Quy ước hệ toạ độ
Tay phải, Y hướng lên, đơn vị mét. Đặt một trục "đường" cố định (ví dụ đường ray dọc Z tại x = 0). Phương tiện chuyển động dọc trục; camera ở một phía, công trình ở phía kia. Ghi quy ước này ở đầu tệp cấu hình — mọi công cụ dùng lại nó.

## Một tệp `timeline.js` duy nhất
Hàm thuần theo khung: vị trí phương tiện `z(f)` (công thức vận tốc + gia tốc), góc bánh xe theo quãng đường (`góc = quãng đường / bán kính`, không theo thời gian), nhịp nổ khói (`chuff`) theo quãng đường, camera theo cú máy, biểu cảm theo khung. Three, Pixi, Babylon và âm thanh **cùng import tệp này** nên không bao giờ lệch nhau.

## Luồng dữ liệu
```
config  ->  timeline (hàm thuần)  ->  Three (cảnh)  + Pixi (nhân vật)  -> canvas
                                   ->  Babylon (khói) -> PNG trong suốt
Remotion: Stage (canvas) + lớp khói + lớp chỉnh màu/cắt cảnh  -> khung JPEG
FFmpeg: khung + âm thanh -> MP4
```

## Điểm kỹ thuật đã kiểm chứng
- **Remotion + WebGL:** giữ một Engine cho mỗi trang (cache module), dựng trong `useLayoutEffect`, dùng `delayRender/continueRender`; kích thước canvas trong = rộng × `renderScale`, kích thước CSS cố định.
- **Pixi → Three:** canvas Pixi làm `CanvasTexture` trên một tấm billboard chỉ xoay quanh trục đứng (yaw), có `customDepthMaterial` để đổ bóng đúng theo hình cắt.
- **Babylon:** nạp bản UMD trong trình duyệt qua một máy chủ tĩnh nhỏ + `puppeteer-core`; ghi đè `Math.random` bằng hàm tất định; `useConstantAnimationDeltaTime`, `updateSpeed = 1/fps`; mô hình đầu máy chỉ là hộp/trụ **không ghi màu** (`disableColorWrite`) để khói bị che đúng; chạy trước (pre-roll) 150 khung; bắt buộc gọi các khung liên tiếp.
- **Chọn Chromium:** trên Windows, dùng Edge có sẵn qua `setBrowserExecutable` (đường dẫn dùng `/`, không dùng `\` trong chuỗi JS), `gl=angle`, `concurrency=1`.
- **Độ dài đường dẫn Windows:** `node_modules` nằm ở đường dẫn ngắn và nối vào dự án bằng junction (esbuild lỗi ENOENT khi đường dẫn >260 ký tự). Cũng đừng đặt kho Git sâu trong thư mục ứng dụng: bật `core.longpaths` hoặc làm việc ở đường dẫn ngắn.
- **Xuất khung:** dùng `renderFrames` + FFmpeg riêng; `renderMedia` với `imageSequence` + h264 báo lỗi tên tệp/codec.
- **Pixel format:** ép `format=yuv420p` kèm `in_range=pc:out_range=tv` và `-color_range tv`, nếu không MP4 ra `yuvj420p`.
