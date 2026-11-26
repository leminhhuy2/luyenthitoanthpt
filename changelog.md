# Nhật ký nâng cấp Webluyenthi

## Phiên bản 2026-11-25 (v1)

### Đề thi mới được thêm
1. **Toán 11 — Đề Cuối kỳ 1 THPT Nguyễn Thị Minh Khai (TP.HCM)** (90 phút, 10 điểm)
   - Bám sát cấu trúc đề HK1 2025–2026 của trường THPT Nguyễn Thị Minh Khai (TP.HCM): 8 câu Trắc nghiệm 4 lựa chọn (4,0đ), 2 câu Trắc nghiệm Đúng/Sai (2,0đ, trong đó có bài toán thực tế tích góp mua ôtô điện VinFast kết hợp CSC + CSN), 4 câu Trả lời ngắn (4,0đ).
   - Nguồn tham khảo: https://toanmath.com/2026/01/de-hoc-ki-1-toan-11-nam-2025-2026-truong-thpt-nguyen-thi-minh-khai-tp-hcm.html
2. **Toán 12 — Đề luyện thi Tốt nghiệp THPT chuẩn cấu trúc mới (Đề 01)** (90 phút, 22 câu, 10 điểm)
   - Đủ chuẩn Bộ GD&ĐT: 12 câu Phần I Trắc nghiệm 4 lựa chọn (3,0đ), 4 câu Phần II Đúng/Sai thực tế & tổng hợp (4,0đ), 6 câu Phần III Trả lời ngắn (3,0đ), kèm lời giải chi tiết bằng KaTeX.

### Tính năng web mới
- **Phân loại & lọc theo Khối 11 / Khối 12**: Thêm thanh tab lọc (`Tất cả`, `Toán 11`, `Toán 12`) và ô tìm kiếm nhanh theo tên trường, kỳ thi, chuyên đề.
- **Lưu lịch sử điểm cao nhất**: Tự động lưu điểm cao nhất và số lần làm bài của từng đề vào `localStorage` và hiển thị huy hiệu điểm ngay trên thẻ đề.
- **Hiển thị chi tiết cấu trúc từng đề**: Bổ sung nhãn khối lớp, tên trường, tóm tắt số câu theo từng phần (I / II / III) và liên kết nguồn tham khảo.

## Phiên bản 2026-11-25 (v1.1)

### Tính năng mới
- **Chế độ Tối (Dark Mode mặc định):** Thiết kế bảng màu nền tối dịu mắt cho toàn bộ màn hình (Trang chủ, Làm bài, Kết quả, KaTeX, bảng Đúng/Sai) kèm nút chuyển nhanh **Sáng / Tối** tự lưu theo sở thích trên trình duyệt.
- **Hỗ trợ Phần IV — Tự luận:** Hiển thị khung đề tự luận + ô ghi nháp khi làm bài, mở hướng dẫn giải kèm thang điểm chi tiết và ô **Tự chấm điểm** (tự động cộng vào Tổng điểm / 10 và cập nhật điểm cao nhất).

### Cập nhật đề thi
- **Đề Cuối kỳ 1 Toán 11 — THPT Nguyễn Thị Minh Khai (TP.HCM):** Chỉnh chuẩn lại đúng cấu trúc thật của trường: **8 câu Trắc nghiệm (4,0đ) + 2 câu Đúng/Sai (2,0đ) + 2 câu Tự luận (4,0đ)**, bổ sung bài Hình học không gian chóp $S.ABCD$ đáy hình thang $AB = 2DC$ trích nguyên văn từ đề trường trên TOANMATH.com và bài Đúng/Sai thống kê thời gian dùng mạng xã hội.

## Phiên bản 2026-11-25 (Bản nâng cấp tự động 7:00 sáng — v2)

### Đề thi mới được thêm
- **Toán 11 — Đề Cuối kỳ 1 THPT Chuyên Lê Hồng Phong (TP.HCM)** (90 phút, 22 câu, 10 điểm)
  - Đúng cấu trúc đề Cuối kỳ 1 năm học 2025–2026 của trường THPT Chuyên Lê Hồng Phong (TP.HCM): 30% Trắc nghiệm 4 lựa chọn (12 câu - 3,0đ), 40% Trắc nghiệm Đúng/Sai (4 câu - 4,0đ), 30% Trả lời ngắn phân hóa (6 câu - 3,0đ).
  - Bao gồm các câu trích trực tiếp từ đề trường trên TOANMATH.com (bài thống kê chất béo trong 60 loại thực phẩm, bài tìm trung vị chọn 50% VĐV chạy 200m nhanh nhất vào vòng 2, bài tổng các giá trị $x$ lập thành cấp số cộng) kèm lời giải chi tiết bằng KaTeX.
  - Nguồn tham khảo: https://toanmath.com/2025/12/de-cuoi-ky-1-toan-11-nam-2025-2026-truong-chuyen-le-hong-phong-tp-hcm.html

### Hình vẽ SVG Hình học không gian & Oxyz
- Tự động vẽ và nhúng **6 hình minh họa SVG sắc nét** (có nét đứt cho cạnh khuất, mặt phẳng thiết diện tô màu bán trong suốt, tương thích hoàn toàn với Dark Mode & Light Mode, chạy offline 100%) cho cả đề mới và các đề cũ:
  1. Thiết diện hình thang $MNPQ$ qua trung điểm $M, N$ và tâm đáy $O$ của hình chóp $S.ABCD$ (Đề Chuyên Lê Hồng Phong — Phần II Câu 4).
  2. Mặt phẳng $(P)$ qua trọng tâm $G$ của $\triangle SAB$ song song với đáy cắt theo thiết diện đồng dạng tỉ số $k = 2/3$ (Đề Chuyên Lê Hồng Phong — Phần III Câu 6).
  3. Hình chóp $S.ABCD$ đáy hình thang $AB = 2CD$, giao tuyến $Sx \parallel AB$ và trọng tâm $G$ của $\triangle SAC$ (Đề THPT Nguyễn Thị Minh Khai — Phần IV Câu 2).
  4. Mặt cầu đường kính $AB$ tâm $M(2;1;1)$ và khoảng cách từ $A$ đến mặt phẳng $(P)$ trong không gian $Oxyz$ (Đề Toán 12 Chuẩn THPT Đề 01 — Phần II Câu 3).
  5. Hình chóp tứ giác đều $S.ABCD$ có đường cao $SO = 4$, cạnh đáy $a = 6$ (Đề Toán 12 Chuẩn THPT Đề 01 — Phần III Câu 2).
  6. Cổng chào hình Parabol $y = 4{,}5 - 0{,}5x^2$ rộng $6\text{ m}$, cao $4{,}5\text{ m}$ trên hệ trục $Oxy$ (Đề Toán 12 Chuẩn THPT Đề 01 — Phần III Câu 5).

### Tính năng web mới
- **Bảng Lịch sử làm bài chi tiết & Sao lưu JSON (`📊 Lịch sử & Sao lưu`):**
  - Thống kê tổng số lượt nộp bài, số đề đã luyện, điểm cao nhất và điểm trung bình.
  - Lưu nhật ký từng lượt làm bài: ngày giờ nộp, tổng thời gian làm bài thực tế, điểm chi tiết từng phần (Phần I, II, III, Tự luận) và **danh sách cụ thể các câu/ý làm sai** để ôn tập lại.
  - Nút **Xuất file JSON** và **Nhập file JSON** giúp sao lưu và gộp toàn bộ lịch sử làm bài khi cập nhật thư mục mới hoặc đổi máy tính.

## Phiên bản 2026-11-25 (v2.1 — Đồng bộ trực tiếp Google Sheets)

### Tính năng mới
- **Kết nối kho đề Google Sheets tự động (không lỗi CORS khi mở trực tiếp trên máy):**
  - Web tự động đọc dữ liệu từ 2 tab `Exams` và `Questions` của Google Sheet `Webluyenthi - Kho Đề Thi Toán THPT` (ID: `1axIRRFYm_CP2mTeHewP-jrt2y_Ry3G_yOubBDBwLZAc`) mỗi khi tải trang hoặc bấm nút `🔄` trên thanh trạng thái `☁️`.
  - Hỗ trợ đầy đủ cả 4 phần (`part1`, `part2`, `part3`, `part4` Tự luận), tự lưu bộ nhớ đệm (`localStorage`) để vẫn mở mượt khi mất mạng và giữ nguyên toàn bộ đề + hình vẽ SVG có sẵn trong `exams.js`.

## Phiên bản 2026-11-25_12h (Đợt nâng cấp 12:00 trưa — v3)

### Đề thi mới (Đã đồng bộ trực tiếp lên Google Sheets)
- **Toán 12 — Đề thi thử Tốt nghiệp THPT 2026 trường THPT Trần Phú (TP.HCM) (Đề 02)** (90 phút, 22 câu, 10 điểm)
  - Đủ 3 phần chuẩn Bộ GD&ĐT: 12 câu Trắc nghiệm 4 lựa chọn (3,0đ), 4 câu Đúng/Sai (4,0đ), 6 câu Trả lời ngắn phân hóa (3,0đ).
  - Bao gồm các bài toán thực tế đặc sắc trích từ đề thi thử THPT Trần Phú (TP.HCM) trên TOANMATH.com: bài toán tích phân tính thể tích & chi phí đúc đôn đồng làng nghề cao 50 cm (kèm hình vẽ SVG thiết diện khối tròn xoay), bài quy hoạch tuyến tính thuê xe loại A & B chở 140 người và 9 tấn hàng, bài xác suất tổ hợp 20 bóng đèn trên vòng tròn, và bài radar sân bay trong không gian $Oxyz$.
  - Nguồn tham khảo: https://toanmath.com/2026/05/de-thi-thu-tot-nghiep-thpt-2026-mon-toan-truong-thpt-tran-phu-tp-hcm.html

### Tính năng & Thuật toán mới
- **Chế độ Trộn đề & Đảo đáp án ngẫu nhiên (Thuật toán Fisher–Yates Shuffle):**
  - Thêm thanh công tắc `🎲 Trộn thứ tự câu hỏi` và `Đảo đáp án A/B/C/D & ý Đúng/Sai` ngay trên trang chủ (tự động lưu tùy chọn vào `localStorage`).
  - Khi bật, mỗi lần bấm làm bài hệ thống sẽ dùng thuật toán Fisher–Yates để xáo trộn câu hỏi trong từng phần và đảo vị trí các phương án A/B/C/D (tự động ánh xạ lại `correctIndex` và gán lại nhãn `a, b, c, d`), đồng thời lưu snapshot đề đã trộn để F5 giữa chừng không bị nhảy lại thứ tự.
- **Bộ chấm điểm thông minh Phần III — Trả lời ngắn (Smart Numeric & Fraction Grader):**
  - Tự động nhận diện và chấm đúng cả khi học sinh nhập **phân số `a/b`** (ví dụ `9/2`, `3/2`, `12/5`, `21/44`), số thập phân dùng dấu phẩy (`4,5`) hoặc dấu chấm (`4.5`, `4.50`), và xử lý sai số làm tròn hợp lý.

## Phiên bản 2026-11-25 (v3.1 — Bộ khung AppCode Tự Cập Nhật Không Cần File Zip)

### Tính năng mới
- **Hệ thống tự cập nhật giao diện & tính năng qua tab `AppCode` trên Google Sheets:**
  - Mỗi khi mở web hoặc bấm `🔄`, web đồng thời tải đề mới (`Exams`, `Questions`) và các bản vá CSS/JS đang bật (`enabled = TRUE`) trong tab `AppCode`, lưu đệm offline vào `localStorage` và chạy an toàn trong vùng `try/catch` kèm hệ thống hook `window.WebluyenthiApp`.
  - Kích hoạt sẵn bản vá `v3.1` từ tab `AppCode`: phím tắt **`Ctrl + K`** (hoặc `/`) nhảy nhanh vào ô tìm đề và **`Alt + D`** chuyển nhanh Dark/Light Mode.
