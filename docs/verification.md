# Kết quả kiểm chứng · 02/12/2026

## Kiểm tra tự động

`npm test`: 4 nhóm kiểm tra đạt, không có lỗi. Các nhóm gồm: 10 thực thể chính có 5–8 bản ghi / ID / timestamps / trạng thái; khóa ngoại và đáp án/điểm mẫu nhất quán; đủ 16 HTML với đường dẫn CSS/JS đúng; Mock API create/update/delete, lưu qua khởi tạo lại, chặn xóa tham chiếu, lỗi mô phỏng và lỗi hết dung lượng.

Các module JavaScript được kiểm tra cú pháp bằng Node.js, không có lỗi cú pháp.

## Kiểm tra trực tiếp trên trình duyệt

Đã mở cả 16 màn hình bằng điều hướng của ứng dụng. Đã thực hiện:

- Đăng nhập demo và chuyển qua ba vai trò nội bộ.
- Lật flashcard, đánh dấu ghi nhớ, tự chuyển thẻ.
- Làm quiz đúng 2/2 câu: 10/10, hiển thị giải thích từng câu và khóa nộp lại.
- Bài nghe điền `read`: đúng 1/1, lưu buổi luyện.
- Sinh viên nộp bài viết My dream destination; giảng viên nhận, chấm 8,5/10 và công bố feedback; sinh viên thấy điểm và form bị khóa.
- Giảng viên tạo flashcard, quiz, bài giao mới; sinh viên thấy bài mới được giao.
- Admin tạo tài khoản; tìm từ không có kết quả hiện Empty; thử lỗi Mock API và phục hồi bằng Thử lại.
- Khách lật thẻ, làm quiz mẫu; đăng ký tài khoản mới, mở dashboard có tiến độ riêng bằng 0.
- Kiểm tra giao diện 390×844: trang không tràn chiều ngang, menu mở/đóng, thanh công cụ gọn. Đã mở bố cục desktop ở viewport 1440×1000.
- Kiểm tra công tắc sáng/tối; sửa màu body để theme áp dụng nền và chữ đúng.
- Nhật ký console được đọc sau lượt kiểm tra chính: không có lỗi.

## Chưa kiểm chứng đầy đủ

Chưa kiểm thử chéo Chrome/Firefox/Safari, chưa chạy toàn bộ ma trận bàn phím và trình đọc màn hình, chưa xác nhận âm thanh thực nghe được từ Web Speech trên thiết bị người dùng. Tệp bài nói chỉ là mô phỏng, chưa kiểm tra tải audio thật vì chức năng đó không tồn tại. Các trường hợp còn lại trong manual-test.md là checklist để nhóm tiếp tục kiểm tra, không được coi là đã đạt tự động.

Dữ liệu dùng khi kiểm tra chỉ là dữ liệu mẫu trên trình duyệt xem thử; không tác động hệ thống LMS, Figma, Qoder hoặc dự án cũ.
