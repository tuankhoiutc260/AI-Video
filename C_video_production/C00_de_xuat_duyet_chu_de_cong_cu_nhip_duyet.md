# C00 — Đề xuất & duyệt chủ đề, công cụ, nhịp duyệt

- **Nhóm:** Sản xuất video MỚI (pilot Bước 8.2, 16 bước)
- **Trước đó:** B04  ·  **Sau đó:** C01

**Mục tiêu.** Chốt ≥3 chủ đề MỚI (3 mức) và các lựa chọn công cụ TRƯỚC khi sản xuất.

**Khi nào dùng.** Đầu mỗi đợt pilot / video mới.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{PROJECT_DIR}}` | Thư mục gốc của dự án (mọi bước lưu ở đây) — ví dụ đã dùng: xem E_examples/E01 | <đường dẫn thư mục dự án> |
| `{{STYLE_BIBLE_PATH}}` | Style Bible đã chốt (đầu vào của các prompt nhóm B, C) | {{PROJECT_DIR}}\analysis\step-06-style-bible\06_style_bible_v1.md |
| `{{VOICE_CHOICE}}` | Cách tạo giọng — do NGƯỜI DÙNG chọn | Windows SAPI (giọng có sẵn) / người dùng thu / công cụ khác |
| `{{VISUAL_TOOLCHAIN}}` | Cách tạo hình — do NGƯỜI DÙNG chọn | dựng bằng mã (Python/PIL + ffmpeg) / người dùng cung cấp asset / chỉ lập kế hoạch |
| `{{APPROVAL_CADENCE}}` | Nhịp duyệt | 3 đợt mỗi pilot: (HA-01..03) (HA-04..06) (HA-07..09) |
| `{{CPU_POLICY}}` | Chính sách tải CPU | tuần tự, ưu tiên BelowNormal, không chạy song song nhiều tác vụ nặng |

## Đầu vào cần có

- Style Bible
- danh sách tiêu đề 20 video nguồn

## Prompt (sao chép nguyên khối)

> Dán `01_MASTER_RULES` trước nếu phiên mới. Thay `{{BIẾN}}` bằng giá trị (hoặc dùng `tools/render_prompt.py`).

````text
CHỌN CHỦ ĐỀ MỚI (chưa sản xuất gì)

Đề xuất tối thiểu 3 chủ đề, mức khác nhau: A) đơn giản, dễ thể hiện bằng hình; B) cần giải thích một hiện tượng/cơ chế; C) có cấu trúc kể chuyện phức tạp hơn (đảo chiều, tiết lộ giữa chừng...).
Mỗi chủ đề: tiêu đề, hook nghịch lý một câu, điều bị giữ lại, cơ chế/sự thật cốt lõi, rủi ro dữ kiện (có tranh cãi? cần nguồn?), cấu trúc dự kiến, thời lượng.
Kiểm tra: KHÔNG trùng chủ đề/tình huống/câu chữ với các video nguồn (so với danh sách tiêu đề trong 01_video_inventory.md); kiểm bằng chỉ mục băm 5-gram nếu có Skill.
Hỏi tôi ĐỒNG THỜI (một lần): (1) duyệt chủ đề; (2) cách tạo giọng: {{VOICE_CHOICE}} (tôi chọn; bạn chỉ liệt kê cái máy thực sự có, đã dò); (3) cách tạo hình: {{VISUAL_TOOLCHAIN}} (nêu rõ chất lượng sẽ đơn giản hơn kênh gốc nếu dựng bằng mã); (4) nhịp duyệt {{APPROVAL_CADENCE}}.
Chưa làm gì khác cho tới khi tôi trả lời. {{CPU_POLICY}}.
````

## Đầu ra

- danh sách chủ đề + câu hỏi duyệt

## Tiêu chí hoàn thành

- [ ] ≥3 chủ đề 3 mức
- [ ] đã kiểm không trùng nguồn
- [ ] đã hỏi giọng/hình/nhịp duyệt

## Lỗi thường gặp (đã trải qua)

- Chọn chủ đề dễ trùng 20 video nguồn
- Tự chọn giọng/công cụ thay người dùng

## Chuyển bước

Chỉ sang `C01` khi tôi yêu cầu.
