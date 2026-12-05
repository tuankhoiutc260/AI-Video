# F04 — Nhân vật động vật

- **Nhóm:** Nhân vật "đầu tròn, thân hạt đậu"
- **Tài liệu liên quan:** [assets/examples/animals.js](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/assets/examples/animals.js) · [references/design-recipes.md](https://github.com/tuankhoiutc260/AI-Video/blob/master/tools/round-head-characters/references/design-recipes.md)

**Mục tiêu.** Tạo con vật đúng dáng thú: ngồi bốn chân, tai, mõm, đuôi, lông theo loài, không mặc đồ người.

**Khi nào dùng.** Kịch bản có thú cưng, linh vật, động vật.

## Biến cần điền

| Biến | Ý nghĩa | Mặc định/ví dụ |
|---|---|---|
| `{{CHAR_DIR}}` | Thư mục nhân vật trong dự án | <dự án>/characters |
| `{{ANIMALS}}` | Danh sách: tên · loài · màu lông · tính cách | MƯỚP · mèo mướp · cam vằn · lười |
| `{{MOODS}}` | Cảm xúc cần | binh_thuong, vui, ngac_nhien, buon, tuc_gian, buon_ngu |

## Đầu vào cần có

- F01 đã chạy

## Prompt (sao chép nguyên khối)

> Phiên mới: dán `F01` trước (hoặc gộp F01 + prompt này trong một tin nhắn). Thay `{{BIẾN}}` bằng giá trị.

````text
NHÂN VẬT ĐỘNG VẬT
Con vật: {{ANIMALS}}
Cảm xúc: {{MOODS}}
LUẬT: động vật phải ra dáng động vật. Dùng `animal: {...}` trong cấu hình (thân thú ngồi bốn chân, bàn chân có ngón, mõm, mũi, miệng ω, ria, đuôi). KHÔNG áo quần, KHÔNG giày, KHÔNG bàn tay găng, KHÔNG đứng hai chân — trừ khi tôi yêu cầu rõ. Đồ người (nơ, khăn, vòng cổ) chỉ là phụ kiện trên con vật.
Tra bảng loài trong mục "Động vật" của https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/references/design-recipes.md: ears (cat/dog/bear/rabbit/fox), tail (cat/dog/bushy/stub), marks (tabby/patch), whiskers, collar, nose, muzzle. Mẫu: https://raw.githubusercontent.com/tuankhoiutc260/AI-Video/master/tools/round-head-characters/assets/examples/animals.js.
Mắt to hơn người (erx 3.6–3.8), mày mảnh ngắn (bw 1.1–1.4). Loài chưa có tai/đuôi: thêm ANIMAL_EAR.x / TAIL.x theo kit-api.md.
Dàn bảng columns, headroom 20 (tai cao thì nhiều hơn).
````

## Đầu ra

- Cấu hình animal
- Bảng động vật + cảm xúc

## Tiêu chí hoàn thành

- [ ] không có quần áo/giày/bàn tay người
- [ ] tai, mõm, đuôi đúng loài
- [ ] cảm xúc đọc được ở cỡ nhỏ

## Lỗi thường gặp (đã trải qua)

- Vẽ thú bằng thân người mặc áo (lỗi đã gặp với Mướp bản đầu) → luôn dùng `animal`.
- Tai thỏ quá dài đè lên chữ ở lưới cảm xúc → rút ngắn hoặc tăng headroom.

## Chuyển bước

Góp ý → `F07`.
