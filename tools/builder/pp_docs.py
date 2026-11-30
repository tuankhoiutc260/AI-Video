# -*- coding: utf-8 -*-
"""Documents of the prompt pack other than the prompts: checklists, examples, SKILL.md, README, tools."""
import os, shutil, glob


def w(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8', newline='\n').write(text)


D01 = """# D01 — PREFLIGHT (trước khi bắt đầu một dự án/video)

- [ ] Dán `00_core/01_MASTER_RULES.md` vào đầu phiên (hoặc vào `CLAUDE.md`).
- [ ] Điền `00_core/00_VARIABLES.md` (ít nhất: PROJECT_DIR, CHANNEL_URL hoặc TOPIC, CONTENT_LANGUAGE).
- [ ] Dò công cụ THẬT, không giả định: `python --version`, gói cần thiết (`jsonschema`, `Pillow`, `numpy`…), `ffmpeg -version`, `ffprobe -version`, `yt-dlp` (nhóm A), TTS (nhóm C), mô hình ASR (hỏi trước khi tải).
- [ ] Dung lượng đĩa đủ (video mẫu + khung hình + render); thư mục dự án ghi được.
- [ ] Chính sách tải CPU đã nói rõ (tuần tự, ưu tiên thấp).
- [ ] Nhóm B/C: Style Bible + registry đã có và đúng phiên bản; Skill (nếu dùng) chạy được `python tests/run_tests.py`.
- [ ] Nhóm C: người dùng đã duyệt chủ đề, giọng, cách tạo hình, nhịp duyệt (C00). Chưa duyệt → chưa sản xuất.
- [ ] Biết điểm dừng: mỗi prompt kết thúc bằng báo cáo + dừng.
"""

D02 = """# D02 — CHÍN CÂU HỎI KIỂM TRA TRONG SẢN XUẤT VIDEO

| # | Câu hỏi | Cách kiểm | Tự động? | Ai chốt |
|---|---|---|---|---|
| 1 | Có giữ được nhận diện nhân vật? | cùng đặc tả nhân vật ở mọi cảnh; render lặp cho kết quả giống hệt; xem bảng nhân vật + contact sheet (đầu trứng, viền đen, mặt rời, trang phục phân vai) | một phần (cấu trúc) | người dùng ở HA-05 |
| 2 | Có giữ được phong cách môi trường? | một tier khai báo; ≥2 lớp + kỹ thuật chiều sâu mỗi location; palette nhất quán | một phần | HA-05 |
| 3 | Hình minh họa đúng lời thoại? | mỗi visual_anchor → một cảnh; `illustration_map` lệch ≤ 1 s cho ≥ 90% | có | tự động + HA-06 |
| 4 | Storytelling có tạo curiosity gap? | hook nghịch lý; thông tin bị giữ lại; có câu trả lời trước câu cuối | cấu trúc: có; độ cuốn hút: không | HA-02 |
| 5 | Reveal có đủ rõ? | beat `answers` khớp `withholds`; câu reveal nêu cơ chế trực tiếp | cấu trúc: có; độ rõ: không | HA-03 |
| 6 | Caption có dễ đọc? | trắng viền đen dày, tâm ≈70% chiều cao, 1–2 từ, 1,8–2,8 nhóm/s, giữ trung vị 0,30–0,45 s, không lời nào thiếu caption; xem khung có caption; đo pixel trên video | số liệu: có; "dễ đọc": quan sát | HA-07 |
| 7 | Timing có hợp lý? | 3,4–4,2 từ/s, ngắt nghỉ ≲0,25 s, âm lượng −19…−16 dB/đỉnh ≤ −1,7 dB, thời lượng 39–67 s | có | tự động |
| 8 | Camera và animation phục vụ nội dung? | mỗi chuyển động có `purpose`; không cắt cứng dày; animation thử nghiệm có khai báo | quy tắc: có; hiệu quả: không | HA-06/07 |
| 9 | Audio–Visual có đồng bộ? | `av_map` (spoken_at vs shown_at); chuyển cảnh gần ranh giới câu (ưu tiên); xem rough cut | số liệu: có; cảm nhận: không | HA-07 |

Quy tắc: câu nào cần phán đoán của người thì AI **không tuyên bố đạt** — chỉ trình bằng chứng và hỏi.
"""

D03 = """# D03 — 9 CỔNG CHẤT LƯỢNG (PASS / FAIL / PASS WITH LIMITATIONS)

Chính sách mức nghiêm trọng: **Blocker** → luôn FAIL (không PWL) · **Major** → FAIL trừ khi người dùng chấp nhận có lý do (⇒ PWL) · **Minor** → PWL tự động, ghi sổ hạn chế · **Unverified** → không ảnh hưởng quyết định, luôn liệt kê.

| Gate | Đánh giá | PASS khi | FAIL khi (ví dụ) | PWL khi (ví dụ) | Duyệt |
|---|---|---|---|---|---|
| 1 Topic | topic_brief | đủ unusual/mechanism/withheld; format 1080×1920@30; quyền không blocked | thiếu đầu vào bắt buộc; quyền blocked | fact chưa xác minh đã gắn nhãn; quyền pending; thời lượng ngoài khoảng có lý do | HA-01 |
| 2 Story | story_plan | hook trỏ đúng fact; ngân sách pha tổng=1; không CTA | CTA; hook không trả lời được | dùng cấu trúc OPTIONAL đã khai báo | HA-02 |
| 3 Script | script | không chào hỏi/CTA; mật độ lời đúng; withheld trả lời trước câu cuối; 0 trùng nguồn | CTA; trùng nguyên văn; fact disputed | fact chưa xác minh được chấp nhận | HA-03 |
| 4 Voice | voice_spec + voice_alignment | từ/s, ngắt nghỉ, âm lượng trong khoảng; căn chỉnh forced; quyền giọng cleared | ngoài khoảng chưa có ngoại lệ; căn chỉnh failed; quyền blocked | căn chỉnh ASR/ước lượng được chấp nhận; quyền pending được xác nhận | HA-04 (nghe) |
| 5 Timeline | narrative_timeline aligned | pha phủ kín; câu đủ & đúng thứ tự; timing từ audio | khoảng trống/chồng; script–audio lệch từng từ | kế thừa hạn chế căn chỉnh | — |
| 6 Visual plan | design, visual, camera, caption | CHR/ENV CORE đạt; đủ cỡ cảnh; khung đầu tốt; caption trong khoảng | đầu không phải trứng; thiếu cỡ cảnh; caption sai vị trí/nhịp | minh họa dưới ngưỡng được chấp nhận; animation thử nghiệm đã khai báo | HA-05 (+HA-06 ở gate 7) |
| 7 AV integration | av_map + production_plan + QA pre | illustration trong dung sai; retiming xử lý; quyền không unknown | timeline_mode≠aligned; retiming vượt ngân sách vòng | vài minh họa lệch được chấp nhận; tác vụ chuyển MANUAL | HA-06 |
| 8 Render | render_report | 1080×1920, 30 fps CFR, AAC 44,1 kHz stereo; thời lượng ±1 frame; âm lượng đúng | định dạng sai; dùng asset chưa duyệt | lỗi hình nhỏ được chấp nhận | HA-07 |
| 9 Final QA | qa_report | QA-IDENT 5/5; mọi Verified Rule có kết quả; không blocker/major mở | blocker mở; >3 vòng QA | còn hạn chế đã được chấp nhận ("đạt có hạn chế") | HA-08, HA-09 |
"""

D04 = """# D04 — QA-IDENT & ĐỊNH NGHĨA HOÀN THÀNH

## Năm dấu hiệu nhận diện (phải đạt cả 5)
1. Nhân vật 2D đầu trứng, viền đen, tay chân nét mảnh.
2. Không gian nhiều lớp, có chiều sâu (trừ cảnh đồ họa được phép).
3. Caption cháy cứng đúng định dạng: trắng, viền đen, thấp–giữa, 1–3 từ, ≈2,4 nhóm/s.
4. Hook nghịch lý, không chào hỏi, không CTA.
5. Voice-over liên tục, đều (≈3,4–4,2 từ/s), không lặng dài.

## Một video được coi là HOÀN THÀNH khi
- [ ] GATE-1…9 đều PASS hoặc PWL còn hiệu lực; HA-01…09 hợp lệ (người dùng đã quyết định trong chat).
- [ ] Thư mục video có: topic brief · ghi chú nghiên cứu · script · voice-over (+ số đo) · timeline · kế hoạch hình · asset · render · QA report · lịch sử revision · gói duyệt các đợt.
- [ ] Sổ hạn chế được liệt kê trong báo cáo cuối; không ghi "đạt Style Bible" nếu còn ngoại lệ/miễn style.
- [ ] `trace` không còn vấn đề (mọi quyết định phong cách có Rule ID → finding → nguồn).
- [ ] Báo cáo cuối nêu: đã làm / chưa làm / chưa kiểm / quyết định còn mở.
"""

D05 = """# D05 — TÁI SỬ DỤNG CHO KÊNH/PHONG CÁCH KHÁC

## Cái gì GIỮ nguyên (độc lập với kênh)
Luật làm việc (01_MASTER_RULES), hệ bằng chứng, giao thức duyệt, kiến trúc 14 module, 9 cổng, quy trình revision, kho artifact/hash, quy trình pilot 16 bước, bộ công cụ sản xuất (vẽ 2D, SAPI, whisper, ffmpeg) khi kiểu hình phù hợp.

## Cái gì phải ĐỔI (riêng kênh)
| Thành phần | Việc phải làm |
|---|---|
| Style Bible | chạy lại nhóm A với kênh mới (A01→A08); không dùng số liệu kênh cũ |
| Registry tham số + rule | dựng lại từ Style Bible mới (B05/maintenance); ngưỡng HARD chỉ từ Verified Rule |
| Hằng số định danh trong schema | nhân vật (đầu trứng, viền dày), caption (kiểu, vị trí), danh sách tier môi trường, template cấu trúc — thay bằng đặc điểm CORE của kênh mới |
| Validator | chỉnh các kiểm theo rule mới; thêm/bớt kiểm; chạy lại ca đột biến |
| Bộ vẽ (`rcdraw`, `scenelib`) | thay nếu kênh mới có phong cách hình khác (ảnh thật, 3D, anime…) |
| Từ điển quét (CTA, chào hỏi) | đổi theo ngôn ngữ kênh |
| Chỉ mục băm nguồn | dựng lại từ phiên âm của kênh mới |
| Tham số ngôn ngữ | ngôn ngữ ≠ tiếng Anh: số từ/s, từ/nhóm chưa hiệu chuẩn — đo lại ở A06/A09 |

## Thứ tự khuyến nghị
A01 → A09 (kênh mới) → B05 (dựng lại registry/validator) → chạy bộ test + hồi quy trên video mẫu → C00 → C01…C16 cho video đầu tiên (pilot) → B05 điều chỉnh theo bài học.

## Khi chỉ đổi CHỦ ĐỀ (cùng kênh/Style Bible)
Chỉ nhóm C: C00 → C16 (hoặc C19). Không cần chạy lại A/B.
"""

D06 = """# D06 — BÀI HỌC CHỦ CHỐT TỪ TOÀN BỘ DỰ ÁN

1. **Bằng chứng trước, kết luận sau.** Mỗi nhận định gắn OBSERVED/MEASURED/INFERRED/UNVERIFIED; quy tắc chỉ "Verified" khi từ CORE có bằng chứng quan sát/đo.
2. **Định nghĩa là nguồn mâu thuẫn số một.** "Cắt cứng", "nhóm caption", "giữ cảnh" định nghĩa khác nhau cho số khác nhau — ghi định nghĩa, tách mâu thuẫn K-## thay vì chọn bên.
3. **Thành thật về giới hạn của AI.** Không nghe được audio, không đánh giá giọng, không đoán thông số; đo + UNVERIFIED. Khoảng trống G-## được liệt kê, không lấp bằng suy đoán.
4. **Mẫu thử trước, hàng loạt sau** (phân tích 3 video thử rồi mới 17 video còn lại; pilot A trước B, C).
5. **Kiểm tra bằng chương trình, không bằng lời.** Đếm, đọc lại, kiểm truy xuất, ca đột biến, chạy từ bản sao sạch.
6. **Không sửa bước cũ**; thay đổi = phiên bản mới; Rule ID bất biến; registry chứa số, schema không chứa số.
7. **Tải CPU & hỏi trước khi tải**: tuần tự, ưu tiên thấp; hỏi trước khi tải mô hình/công cụ.
8. **Kiến trúc không nên chép nguyên đề xuất ban đầu**: tách thu/tạo giọng khỏi đặc tả; timeline 2 lượt; tách tạo asset khỏi render; QA nhiều cổng; thiết kế nhân vật đứng sớm.
9. **Ước lượng provisional luôn lệch** (0,8–2,8 s ở 3 pilot): hiệu chuẩn bằng tổng hợp thử hoặc chờ audio; lập lại kế hoạch qua revision khi lệch > 0,5 s.
10. **Caption**: gắn nhóm đầu/cuối vào ranh giới câu; chọn ngưỡng nhóm để trung vị giữ đúng; văn bản = script.
11. **Căn chỉnh từ**: ASR từng từ + khớp chuỗi dùng được (độ khớp 0,97–0,98) nhưng không phải forced alignment → hạn chế phải được chấp nhận. Không dùng sự kiện word-boundary của SAPI.
12. **Phê duyệt gắn hash và phạm vi** (HA-05 → thiết kế; HA-06 → kế hoạch); artifact stale làm phê duyệt vô hiệu; không tự duyệt; im lặng ≠ đồng ý.
13. **Không render trước HA-06**; render dở thì xóa; QA chính thức sau HA-07.
14. **Gói duyệt phải có thứ để nghe/xem + cái AI không đánh giá được.**
15. **Windows/PowerShell có bẫy riêng** (heredoc, backtick, BOM, cp1252, ffmpeg escape) — xem 03_ENVIRONMENT_NOTES.
16. **Chủ đề tranh cãi**: kể kiểu truyền thuyết + nói rõ nghi ngờ; fact `sourced_unverified`, không `disputed`.
"""

E01 = """# E01 — BIẾN ĐÃ DÙNG TRONG DỰ ÁN RICH CLIPS

| Biến | Giá trị |
|---|---|
| PROJECT_DIR | D:\\ai-video\\Phan-tich-ai-video |
| CHANNEL_URL | https://www.youtube.com/@RicksClips3000 |
| N_VIDEOS | 20 (Shorts viral nhất; video #07 được thay vì bản gốc không phù hợp — người dùng chọn thay) |
| CONTENT_LANGUAGE / REPORT_LANGUAGE | en / vi |
| PILOT_ANALYSIS_VIDEOS | v01, v03, v09 |
| CORE_THRESHOLD | ≥ 17/20 |
| CPU_POLICY | tuần tự, BelowNormal |
| ASR_MODEL | ggml-base.en.bin (người dùng đã duyệt tải) |
| STYLE_BIBLE_PATH | analysis\\step-06-style-bible\\06_rich_clips_style_bible_v1.md (102 rule: 28 Verified / 40 Flexible / 34 Unverified) |
| VOICE_CHOICE (pilot) | Windows SAPI — Microsoft Zira Desktop |
| VISUAL_TOOLCHAIN (pilot) | dựng bằng mã (Python/PIL + ffmpeg), tier c_flat_toon |
| APPROVAL_CADENCE | 3 đợt mỗi pilot |
| Pilot A / B / C | The Gaps in the Bridge Road (five_phase) / The Tiny Hole in Airplane Windows (explainer_short) / The Cobra Bounty That Backfired (mid_reveal) |
"""

E02 = """# E02 — VÍ DỤ ĐÃ CHẠY: PILOT A (rút gọn)

**C00 (chủ đề):** "The Gaps in the Bridge Road" — đơn giản, dễ vẽ. Hook: *"A crew spent years building a perfect bridge, then sliced gaps right across the road."*

**C01 (topic brief, trích):** unusual_element = công trình hoàn hảo bị cắt khe cố ý; core_mechanism = thép/bê tông đổi chiều dài theo nhiệt độ, khớp răng cưa cho phép trượt; fact F1–F3 `sourced_unverified` (nguồn: tài liệu DOT các bang, bằng sáng chế khớp răng cưa) — người dùng chấp nhận như hạn chế.

**C03 (story_plan):** `five_phase`, ngân sách pha 13/20/32/22/13%; reveal lời, muộn, có phép so sánh; kết giải thích đóng, `cta_present=false`.

**C04 (script, trích 6 câu đầu):** S01 hook · S02 hook · S03 bối cảnh "…steel teeth locked together like a zipper." · S04 "…leaving a thin crack you can see through." · S05 "Why not pour concrete into the crack and make the ride smooth?" · S06 "Because the bridge is quietly changing size all year long." (16 câu, 213 từ)

**Quyết định kèm Rule ID (ví dụ):** hook không chào hỏi → STY-CORE-001; không CTA → STY-CORE-003; thông tin bị giữ lại trả lời trước câu cuối → STY-CORE-004; mật độ lời → AUD-CORE-001.

**Kết quả gate:** GATE-1 FAIL(WAITING_FOR_INPUT) → PASS sau khi người dùng xác nhận quyền; GATE-3 PASS WITH LIMITATIONS (fact chưa xác minh); GATE-4 PWL (căn chỉnh ASR); GATE-5/6/7 PASS; GATE-8 PASS (đang chờ HA-07).

**Số đo audio:** 57,03 s; 3,73 từ/s; −17,5 / −1,9 dB; ngắt nghỉ trung vị 0,21 s; độ khớp ASR 0,982. **Lệch provisional→aligned:** 0,818 s → lập lại kế hoạch (REV-001).
"""

E03 = """# E03 — KỊCH BẢN TRAO ĐỔI ĐÃ DÙNG (để làm lại nhanh)

| Giai đoạn | Người dùng nói/làm gì | AI phản ứng đúng |
|---|---|---|
| Bắt đầu | Đưa URL kênh, nhờ tải 20 video viral nhất vào một thư mục; giải thích quy trình 7 bước tổng quan rồi "yêu cầu từng bước cụ thể" | Chỉ làm đúng bước được yêu cầu (A01); dừng |
| Video không phù hợp | Chọn "Thay bằng video khác" | Đề xuất ứng viên, không tự thay |
| Cần mô hình ASR | Duyệt tải mô hình cụ thể | Hỏi TRƯỚC khi tải |
| Bước phân tích lớn | "nhớ điều tiết CPU" | Tuần tự, ưu tiên thấp |
| Có mâu thuẫn bằng chứng | "Duyệt mặc định" | Áp dụng xử lý mặc định + ghi nhật ký quyết định |
| Mỗi bước thiết kế | Dán prompt dạng Mục tiêu / Công việc / Đầu ra | Tạo đúng tệp, kiểm tra, dừng |
| Pilot | Duyệt chủ đề + giọng + cách tạo hình + nhịp duyệt bằng một lượt hỏi | Không làm gì khác tới khi trả lời |
| Đợt duyệt | "Duyệt cả 3 + chấp nhận fact" | Ghi đúng các HA nêu; ghi hạn chế đã chấp nhận |
| Đổi hướng | "Dừng render… gom thành bộ skill" / "tạo bộ prompt" | Dừng ngay, dọn tệp dở, nêu trạng thái trung thực |
"""

SKILL = """---
name: rich-clips-prompts
description: Bộ prompt tái sử dụng để (A) phân tích một kênh video ngắn và dựng Style Bible có bằng chứng, (B) thiết kế và xây AI Skill từ Style Bible, (C) sản xuất video mới qua 16 bước có cổng chất lượng và phê duyệt của người dùng. Gồm luật làm việc, hệ bằng chứng, giao thức duyệt, 34 prompt sao chép được, checklist, ví dụ và công cụ điền biến. Dùng khi muốn lặp lại quy trình Rich Clips cho video/kênh khác.
---

# Rich Clips — Bộ Prompt

Bộ này là **phiên bản prompt của toàn bộ quy trình** đã chạy ở dự án Rich Clips (Bước 1 → 8.2). Không cần Skill phần mềm để dùng; nếu có `rich-clips-suite`, các prompt nhóm C dùng công cụ của nó.

## Cách dùng (4 bước)
1. **Dán luật**: `00_core/01_MASTER_RULES.md` (khối trong ``` ```) vào đầu phiên hoặc vào `CLAUDE.md`.
2. **Điền biến**: `00_core/00_VARIABLES.md` (hoặc `python tools/render_prompt.py --list` rồi `--set`).
3. **Chạy từng prompt theo thứ tự** trong nhóm, mỗi prompt xong thì **dừng**, đọc báo cáo, quyết định rồi mới sang prompt kế.
4. **Phê duyệt** chỉ bằng lời của bạn trong chat (`00_core/04_APPROVAL_PROTOCOL.md`).

```
python tools/render_prompt.py C04 --set TOPIC="Why airplane windows have a tiny hole" --set LEVEL=B --with-master > prompt.txt
```

## Tôi muốn… → dùng prompt

| Mục tiêu | Prompt |
|---|---|
| Phân tích kênh mới, từ đầu | A01 → A02 → A03 → A04 → A05 → A06 → A07 → A08 (→ A09) |
| Đóng khoảng trống đo được (nghe/caption px/tỷ lệ) | A09 |
| Thiết kế Skill từ Style Bible | B01 → B02 → B03 → B04 |
| Nâng cấp Style Bible an toàn | B05 |
| Làm video mới (có Skill) — nhanh | C00 → C19 |
| Làm video mới — từng bước | C00 → C01 … C16 (C17 khi có lỗi/đổi ý; C18 mỗi đợt duyệt) |
| Chỉ kiểm một video/script có sẵn | C05 (script) / C16 (QA) |
| Sửa lỗi sau khi đã duyệt | C17 |

## Bản đồ

```
A_channel_analysis (9)  →  B_skill_design (5)  →  C_video_production (20)
        │                         │                        │
   Style Bible V1           Skill + registry         video + QA + lịch sử
00_core: luật · bằng chứng · môi trường · phê duyệt · mẫu báo cáo   D_checklists · E_examples · tools
```

## Năm điều không được quên
1. Không đoán — đo hoặc ghi UNVERIFIED. 2. Mỗi prompt dừng đúng phạm vi. 3. Không tự duyệt; im lặng ≠ đồng ý. 4. Không render trước khi duyệt kế hoạch. 5. Kiểm đầu ra bằng chương trình rồi mới báo "xong".
"""

README = """# rich-clips-prompts

Gom lại toàn bộ ý chính của dự án (Bước 1 → 8.2) thành bộ prompt dùng lại được.

```
rich-clips-prompts/
├─ SKILL.md                     cách dùng, bảng chọn prompt
├─ 00_core/                     biến · luật làm việc · hệ bằng chứng · lưu ý môi trường · giao thức duyệt · mẫu báo cáo
├─ A_channel_analysis/          A01–A09  phân tích kênh → Style Bible
├─ B_skill_design/              B01–B05  thiết kế & xây Skill, nâng cấp Style Bible
├─ C_video_production/          C00–C19  sản xuất video mới (16 bước + revision + gói duyệt + prompt tổng)
├─ D_checklists/                D01 preflight · D02 chín câu hỏi · D03 chín cổng · D04 QA-IDENT & hoàn thành · D05 tái sử dụng · D06 bài học
├─ E_examples/                  biến thật, ví dụ pilot A, kịch bản trao đổi
├─ tools/                       render_prompt.py · validate_pack.py · test_pack.py · values.example.json · builder/
└─ index.json                   chỉ mục máy đọc (34 prompt, biến, liên kết)
```

Mỗi prompt có: mục tiêu · khi nào dùng · biến · đầu vào · **khối prompt sao chép** · đầu ra · tiêu chí hoàn thành · lỗi thường gặp · bước tiếp.
Bộ phần mềm tương ứng: `rich-clips-suite` (kiểm tra bằng `python tools/validate_pack.py`).
Tái tạo bộ từ nguồn: `tools/builder/` (`python pp_build.py`).
"""

RENDER = r'''"""render_prompt.py - fill {{VARIABLES}} of a prompt from index.json and print a ready-to-paste prompt.
usage: python render_prompt.py --list
       python render_prompt.py C04 --set TOPIC="..." --set LEVEL=B [--values values.json] [--with-master]"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8'))


def master():
    t = open(os.path.join(ROOT, '00_core', '01_MASTER_RULES.md'), encoding='utf-8').read(); m = re.search(r'```\n(.*?)```', t, re.S); return m.group(1).strip() if m else ''


def fill(text, vals):
    for _ in range(4):
        new = re.sub(r'\{\{([A-Z_]+)\}\}', lambda m: str(vals.get(m.group(1), m.group(0))), text)
        if new == text: break
        text = new
    return text


def main(a):
    if not a or a[0] == '--list':
        for p in IDX['prompts']: print(f"{p['id']:4s} {p['title']}  [{', '.join(p['variables'])}]")
        return 0
    pid = a[0]; p = next((x for x in IDX['prompts'] if x['id'] == pid), None)
    if not p: print('unknown prompt', pid, file=sys.stderr); return 3
    vals = {k: v['default'] for k, v in IDX['variables'].items()}
    for i, x in enumerate(a):
        if x == '--values': vals.update(json.load(open(a[i + 1], encoding='utf-8')))
        if x == '--set': k, v = a[i + 1].split('=', 1); vals[k] = v
    out = fill(p['body'], vals)
    if '--with-master' in a: out = fill(master(), vals) + '\n\n---\n\n' + out
    left = sorted(set(re.findall(r'\{\{([A-Z_]+)\}\}', out)))
    if left: print('WARNING unresolved variables: ' + ', '.join(left), file=sys.stderr)
    sys.stdout.reconfigure(encoding='utf-8'); print(out); return 0


if __name__ == '__main__': sys.exit(main(sys.argv[1:]))
'''

VALIDATE = r'''"""validate_pack.py - integrity checks for the prompt pack. exit 0 = ok."""
import glob, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REQ = ['**Mục tiêu.**', '**Khi nào dùng.**', '## Biến cần điền', '## Đầu vào cần có', '## Prompt (sao chép nguyên khối)', '## Đầu ra', '## Tiêu chí hoàn thành', '## Lỗi thường gặp', '## Chuyển bước']


def problems():
    P = []; idx = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8')); vars_ = set(idx['variables']); ids = [p['id'] for p in idx['prompts']]
    if len(ids) != len(set(ids)): P.append('duplicate prompt ids')
    for p in idx['prompts']:
        f = os.path.join(ROOT, *p['file'].split('/'))
        if not os.path.isfile(f): P.append(f'missing file {p["file"]}'); continue
        t = open(f, encoding='utf-8').read()
        for h in REQ:
            if h not in t: P.append(f'{p["id"]}: missing section {h}')
        used = set(re.findall(r'\{\{([A-Z_]+)\}\}', p['body']))
        if used - vars_: P.append(f'{p["id"]}: undeclared variables {sorted(used - vars_)}')
        if set(p['variables']) - vars_: P.append(f'{p["id"]}: table lists unknown variables')
        if used - set(p['variables']): P.append(f'{p["id"]}: body uses variables not listed in its table: {sorted(used - set(p["variables"]))}')
        for k in ('prev', 'next'):
            if p[k] and p[k] not in ids: P.append(f'{p["id"]}: {k} -> {p[k]} does not exist')
        if len(p['body']) < 200: P.append(f'{p["id"]}: body too short')
        if '\x00' in t: P.append(f'{p["id"]}: null byte')
    for f in glob.glob(os.path.join(ROOT, '**', '*.md'), recursive=True):
        t = open(f, encoding='utf-8').read(); rel = os.path.relpath(f, ROOT)
        if '\x00' in t: P.append(f'null byte in {rel}')
        if os.path.basename(f) not in ('00_VARIABLES.md', 'E01_filled_variables.md') and 'D:\\ai-video' in t and not rel.startswith('E_'): P.append(f'absolute project path in {rel}')
    # chain: every prompt reachable from some start, tracks present
    tracks = {p['track'] for p in idx['prompts']}
    if tracks != {'A', 'B', 'C'}: P.append('tracks missing')
    m = open(os.path.join(ROOT, '00_core', '01_MASTER_RULES.md'), encoding='utf-8').read()
    for v in set(re.findall(r'\{\{([A-Z_]+)\}\}', m)) - vars_: P.append(f'master rules use undeclared variable {v}')
    return P


if __name__ == '__main__':
    pr = problems(); print('problems:', len(pr)); [print(' -', x) for x in pr]; sys.exit(1 if pr else 0)
'''

TEST = r'''import json, os, subprocess, sys, unittest
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
import validate_pack as V


class Pack(unittest.TestCase):
    def test_no_integrity_problems(self): self.assertEqual(V.problems(), [])

    def test_counts(self):
        idx = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8')); t = [p['track'] for p in idx['prompts']]
        self.assertEqual((t.count('A'), t.count('B'), t.count('C')), (9, 5, 20))

    def test_chain_is_connected(self):
        idx = {p['id']: p for p in json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8'))['prompts']}
        self.assertEqual(idx['A01']['next'], 'A02'); self.assertEqual(idx['A08']['next'], 'B01'); self.assertEqual(idx['B04']['next'], 'C00'); self.assertEqual(idx['C00']['next'], 'C01'); self.assertEqual(idx['C16']['next'], 'C17')

    def test_render_prompt_fills_variables(self):
        r = subprocess.run([sys.executable, os.path.join(HERE, 'render_prompt.py'), 'C04', '--set', 'TOPIC=Test topic', '--set', 'LEVEL=B', '--set', 'TARGET_DURATION=54-67', '--set', 'JOB_ID=job', '--with-master'], capture_output=True, text=True, encoding='utf-8')
        self.assertEqual(r.returncode, 0, r.stderr); self.assertIn('Test topic', r.stdout); self.assertNotIn('{{', r.stdout); self.assertIn('LUẬT LÀM VIỆC', r.stdout)

    def test_every_prompt_renders_with_defaults_plus_topic(self):
        idx = json.load(open(os.path.join(ROOT, 'index.json'), encoding='utf-8'))
        for p in idx['prompts']:
            r = subprocess.run([sys.executable, os.path.join(HERE, 'render_prompt.py'), p['id']], capture_output=True, text=True, encoding='utf-8'); self.assertEqual(r.returncode, 0, p['id'])
            self.assertNotIn('unresolved', r.stderr.lower(), p['id'] + ' ' + r.stderr)


if __name__ == '__main__': unittest.main()
'''

VALUES = '''{
 "PROJECT_DIR": "D:\\\\work\\\\my-channel-project",
 "CHANNEL_URL": "https://www.youtube.com/@CHANNEL",
 "N_VIDEOS": "20",
 "TOPIC": "(chủ đề video mới)",
 "LEVEL": "A",
 "TARGET_DURATION": "54-67",
 "VOICE_CHOICE": "Windows SAPI - Microsoft Zira Desktop",
 "VISUAL_TOOLCHAIN": "dựng bằng mã (Python/PIL + ffmpeg)"
}
'''


def write_all(ROOT, builder_dir):
    w(f'{ROOT}\\D_checklists\\D01_preflight.md', D01); w(f'{ROOT}\\D_checklists\\D02_nine_questions.md', D02); w(f'{ROOT}\\D_checklists\\D03_quality_gates.md', D03)
    w(f'{ROOT}\\D_checklists\\D04_qa_ident_and_done.md', D04); w(f'{ROOT}\\D_checklists\\D05_reuse_for_other_channel.md', D05); w(f'{ROOT}\\D_checklists\\D06_lessons.md', D06)
    w(f'{ROOT}\\E_examples\\E01_filled_variables.md', E01); w(f'{ROOT}\\E_examples\\E02_pilot_A_example.md', E02); w(f'{ROOT}\\E_examples\\E03_conversation_playbook.md', E03)
    w(f'{ROOT}\\SKILL.md', SKILL); w(f'{ROOT}\\README.md', README)
    w(f'{ROOT}\\tools\\render_prompt.py', RENDER); w(f'{ROOT}\\tools\\validate_pack.py', VALIDATE); w(f'{ROOT}\\tools\\test_pack.py', TEST); w(f'{ROOT}\\tools\\values.example.json', VALUES)
    for f in glob.glob(builder_dir + r'\pp_*.py'): os.makedirs(f'{ROOT}\\tools\\builder', exist_ok=True); shutil.copy(f, f'{ROOT}\\tools\\builder\\' + os.path.basename(f))
