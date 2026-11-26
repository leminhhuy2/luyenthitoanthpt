# Webluyenthi v4.2 — Hệ thống Luyện thi Toán THPT (GitHub-Ready)

Phiên bản **v4.2** hoàn tất đợt dọn dẹp kiến trúc và bảo mật theo kế hoạch P0/P1:
- **Bỏ hoàn toàn cơ chế thực thi JS từ Google Sheets (`AppCode` / `new Function`)**: Toàn bộ tính năng `v3.1 → v4.1` đã được gộp sạch vào `index.html`, `style.css`, `script.js`. Google Sheets giờ chỉ đóng vai trò kho dữ liệu đề thi thuần túy (`Exams` & `Questions`).
- **1 SupabaseClient duy nhất (`window.__wlSupabase`)**: Hết cảnh báo *Multiple GoTrueClient instances*.
- **Sửa triệt để lỗi đồng bộ `Luyện tập / Đi thi`**: Đọc động trạng thái chế độ theo thời gian thực khi vào thi và khi bắt sự kiện chống gian lận.
- **Sẵn sàng chấm điểm phía Server**: Kèm file `supabase_v4_2_migration.sql` khóa chặt RLS trên `profiles`, tạo bảng `exam_answer_keys` (ẩn hoàn toàn khỏi học sinh) và hàm RPC `grade_exam_attempt`.
- **Sạch dữ liệu**: Đã loại bỏ 2 đề mẫu `THPT A / THPT B`, tự động bọc và render lại LaTeX cho câu hỏi thiếu dấu `$`.

## Cách đưa lên GitHub & tự động deploy Netlify
1. Giải nén file ZIP và đẩy các file (`index.html`, `style.css`, `script.js`, `exams.js`, `README.md`, `supabase_v4_2_migration.sql`) vào repo GitHub của bạn.
2. Trên Netlify (`luyenthitoanthpt.netlify.app`), nối site với repo GitHub đó (hoặc kéo thả thư mục giải nén vào Netlify Drop nếu muốn lên ngay).
3. *(Tùy chọn cho chấm điểm phía server)*: Dán nội dung file `supabase_v4_2_migration.sql` vào **Supabase → SQL Editor → Run**.
