# Prompt theo từng lát cắt

Mở đầu dùng chung cho mỗi lần bàn giao

Bạn hỗ trợ nhóm LinguaFlow CSE122 bằng HTML/CSS/ES6 và Mock API/LocalStorage. Chỉ làm lát cắt được giao. Dùng nhận diện LinguaFlow, font và token CSS hiện có. Đọc hợp đồng file/API cung cấp trong prompt. Kết quả cần có mã hoàn chỉnh, test phù hợp, README và NEXT-TASK.md ghi việc Codex tiếp tục sau khi nhận mã. Nêu giả định và giới hạn, trả lời tiếng Việt. Có thể đóng ZIP tải về. Kết thúc bằng nhiệm vụ tiếp theo cụ thể.

## S01 · Trang đầu từ trên xuống

Viết module mountHome(host,{db,href}) cho index hiện có. Header, footer, đăng nhập và theme do guest.js quản lý. Dùng lớp scoped lf-home. Thứ tự giao diện gồm hero với CTA tạo tài khoản/học thử, chọn A2/B1/B2/C1 để đổi mô tả và đường dẫn preview?level=, giới thiệu bốn kiểu học tương tác, quá trình học và phản hồi giảng viên, FAQ bằng details/summary, CTA cuối. Dữ liệu lấy active vocabSets/listeningLessons/quizzes để hiện nội dung thật theo cấp độ, xử lý rỗng. Không dùng đánh giá người học giả, giá bán hoặc chứng nhận. CSS dùng var(--primary), --surface, --bg, --ink, --muted, --line. Mobile một cột, không tràn ngang. Link href("register"), href("visitor-preview") và login do header hiện có. Tất cả chuỗi từ dữ liệu cần escape. File js/modules/public-home.js và css/public-home.css, export mountHome. Cung cấp NEXT-TASK.md chỉ cách tích hợp và thử liên kết/cấp độ/FAQ/theme/ba viewport.

## S02 · Tài khoản và bài đánh giá đầu vào

Sau khi S01 đạt, đọc form đăng ký và api.js. Tái sử dụng lưu users và session. Viết bài đánh giá demo có câu hỏi/đáp án/giải thích từ curriculum được giao, chọn mục tiêu và kết quả có nhãn tham khảo. Tránh gán chứng chỉ chính thức. Cung cấp adapter đọc/lưu, trạng thái làm dở và test reload/tài khoản khác. Chỉ thêm route khi cần và cập nhật manifest.

## S03 · Tổng quan và lộ trình

Đọc analytics và dashboard. Mở rộng mục tiêu/unit/checkpoint bằng dữ liệu cấu hình nhỏ. Dùng progressLogs, quizResults và cardReviews thực tế. Giữ checklist x/3. Nêu rõ điều kiện mở khóa, không gán điểm khi thiếu dữ liệu. Test dữ liệu cũ, hai tài khoản và kết quả không trùng.

## S04–S07 · Danh mục và bài luyện

Giao từng kỹ năng riêng, kèm module hiện có và dữ liệu liên quan. Mỗi prompt cần đầu vào, validation, thao tác chính, hiển thị đáp án/giải thích, retry, lưu nháp và thành tích theo người học. Ưu tiên sửa module đã có. Với viết/quiz, dùng sự giao và phản hồi thật từ GV.

## S08 · Video

Tiếp tục P4.1 đang được giao, rồi P4.2/P5 khi bước trước đạt. Giữ một player, cue ID và dữ liệu P3.1. Thu âm tối đa 30 giây, giải phóng micro/Blob, dùng quyền trình duyệt hợp lệ. Gợi ý AI phải có nhãn, lý do và xét duyệt trước lưu. NEXT-TASK.md của gói phải chỉ rõ test và cleanup.

## S09–S13 · Mở rộng và nghiệm thu

Sau các lát cắt trước, giao một chức năng có dữ liệu nhỏ và tiêu chí rõ ràng mỗi lần. Kết nối GV/admin hiện có. Kiểm tra các route, bàn phím, ba viewport, lỗi tải/lưu, tương thích dữ liệu và nhật ký AI. Ghi tài liệu cho OBS và Conventional Commit đề xuất.
