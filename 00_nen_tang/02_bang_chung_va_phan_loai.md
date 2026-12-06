# 02 — HỆ BẰNG CHỨNG & PHÂN LOẠI

## 1. Nhãn bằng chứng

| Nhãn | Nghĩa | Bắt buộc ghi kèm |
|---|---|---|
| OBSERVED | nhìn/đọc thấy trực tiếp | video + khung hình/mốc thời gian |
| MEASURED | đo bằng công cụ | công cụ, tham số, giá trị |
| INFERRED | suy ra từ bằng chứng khác | các bằng chứng gốc (F-###) |
| UNVERIFIED | chưa kiểm chứng được | lý do + cách kiểm chứng sau này |

Quy ước độ tin cậy của một quy tắc = **mức thấp nhất** trong các bằng chứng nó dẫn tới (UNVERIFIED → Low). Phần INFERRED của một đặc điểm phải **tách riêng**, không đưa vào quy tắc Verified.

## 2. Phân loại đặc điểm (qua các video mẫu)

| Lớp | Điều kiện mặc định (chỉnh bằng `{{CORE_THRESHOLD}}`) | Dùng làm |
|---|---|---|
| CORE | có ở ≥ 85% video mẫu, bằng chứng OBSERVED/MEASURED | quy tắc bắt buộc (Verified Rule) |
| COMMON | 50–84% | khuyến nghị mạnh |
| OPTIONAL | 10–49% | lựa chọn có khai báo |
| OUTLIER / VIDEO-SPECIFIC | < 10% hoặc riêng một video | ngoại lệ, không dùng làm quy tắc |
| UNVERIFIED | không đo/quan sát được | KHÔNG dùng làm yêu cầu |

## 3. Ánh xạ sang Style Bible
CORE → *Verified Rule* · COMMON/FLEXIBLE → *Flexible Guideline* (lệch thì khai báo lý do) · OPTIONAL → lựa chọn khai báo · VIDEO-SPECIFIC → ví dụ riêng · UNVERIFIED → *Unverified/Experimental* (chỉ thử nghiệm có đánh dấu).

## 4. ID dùng xuyên suốt
`F-###` finding · `K-##` mâu thuẫn bằng chứng · `G-##` khoảng trống · `v01…vNN` video · Rule ID `SEC-CLASS-NNN` (ví dụ `CAP-CORE-004`, tiền tố mục: ID, CHR, ENV, CAM, STY, AUD, CAP, EDT, AVI; hậu tố lớp: CORE, FLEX, OPT, VS, UNV).

## 5. Xử lý mâu thuẫn
Không âm thầm chọn một bên. Ghi `K-##` (hai nguồn, hai kết quả, nguyên nhân có thể: định nghĩa/phương pháp đo khác nhau), đề xuất cách xử lý mặc định, và **chờ người dùng duyệt** (người dùng có thể nói "Duyệt mặc định").
