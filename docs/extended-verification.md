# Kiểm chứng bản mở rộng · 02/12/2026

## Tự động

`npm test`: 13 nhóm kiểm thử đạt ở lượt chạy sau khi cập nhật. Các nhóm cũ kiểm tra dữ liệu/16 trang/Mock API; 9 nhóm mới kiểm tra:

- Tệp WAV dự phòng có dữ liệu âm thanh PCM, không chỉ header rỗng.
- SRS 4 mức, khoảng ôn, đến hạn, thứ tự và tách sinh viên.
- Dictation có thêm/thiếu/sai từ, bỏ qua dấu câu và hoa thường.
- Kiểm tra từ khóa theo ranh giới, lỗi mẫu, không chấm kịch bản rỗng.
- Quiz đủ đáp án, điểm và bản sao câu sai độc lập.
- Tỷ lệ hoàn thành theo lượt giao, nộp muộn, kỹ năng chưa đủ dữ liệu.
- AI-1 từ không có dữ liệu không bịa IPA; câu hỏi nghe dùng từ có trong transcript; lỗi AI giả lập.
- AI-3 có trạng thái rỗng và tổng thời gian gói bằng 10 phút.
- Migration giữ nội dung cũ, transaction rollback, khóa tự nhiên không nhân đôi, đọc thay đổi của tab khác trước khi ghi và điểm còn sau init.

Một lượt kiểm thử đầu bị treo do dùng Web Locks của Node.js trong worker kiểm thử. Đã giới hạn Web Locks cho môi trường trình duyệt; Node dùng adapter đồng bộ. Bộ kiểm thử sau sửa đạt.

## Trình duyệt

Dùng hai tab kiểm tra riêng, cùng origin `localhost:5179` và SessionStorage riêng:

1. Mở dashboard giảng viên, xác nhận mẫu số 24 lượt giao, 6 bài nộp, tỷ lệ 25%; có dữ liệu bài nộp muộn và bài thiếu quá hạn.
2. Mở editor flashcard, nhập collaborate, tạo gợi ý IPA/loại từ/ví dụ và Accept vào editor; Live Preview cập nhật. Hủy để không lưu thẻ trùng.
3. Tạo bài nghe “QA · Listening together” từ transcript 14 từ, AI tạo 2 chỗ trống, Accept rồi lưu active. Các ô trả lời trong preview không chặn lưu.
4. Giao “QA · Campus listening” cho sinh viên Nguyễn Hoà Đông, chọn kỹ năng Nghe, đính kèm bài vừa tạo và từ khóa library/team.
5. Tab sinh viên thấy bài, đếm bản nháp 28 từ, 2/2 từ khóa; AI gợi ý, Accept rồi nộp.
6. Tab giảng viên nhận banner dữ liệu mới, mở bài nộp, AI-2 phân tích và đưa khung 5,8–7,8. Sửa gợi ý thành 8/10, Accept vào form, Công bố.
7. Tab sinh viên bấm tải dữ liệu mới: thấy điểm 8/10, feedback, form khóa. Đồng bộ hai chiều được quan sát qua thao tác thực.
8. Flashcard Again lưu lịch, loại thẻ vừa học khỏi hàng đến hạn; AI-1 gợi ý cho thẻ tiếp theo và lưu ghi chú cá nhân.
9. Dictation transcript 14 từ đạt 100% / 14 từ đúng; 0 sai/thiếu/thừa. Click library trong transcript và lưu Cần ôn.
10. AI-3 lấy thẻ cần ôn và câu quiz sai, lưu gói; mở đúng câu sai và luyện lại 1/1, kết quả giữ trong gói, không thay điểm quiz gốc.
11. AI thử lỗi → Retry sau bỏ chọn lỗi → Result → Reject hoạt động.
12. Kiểm tra chiều rộng trang 390px: scrollWidth=390px. Nhật ký lỗi console của hai tab kiểm tra: không có lỗi ở lượt kiểm tra chính.

13. Phím Space lật mặt thẻ; phím 3 lưu đánh giá Good và chuyển thẻ. WAV deadline tải có thời lượng 0,843 giây, không có lỗi media.

Các bản ghi “QA · …” chỉ được tạo trong kho dữ liệu trình duyệt thử nghiệm; không nằm trong db.json mẫu. Không reset kho khi người dùng đang thao tác để tránh mất thay đổi.

## Giới hạn kiểm chứng

Chưa kiểm thử đầy đủ Chrome/Firefox/Safari, trình đọc màn hình và tất cả thao tác bàn phím. Việc nghe thực tế Web Speech phụ thuộc giọng được cài trên thiết bị. Tua Web Speech là ước lượng; audio URL thật dùng seek. Tệp nói chỉ là metadata và kịch bản, không đánh giá giọng thu thật. Các checklist trong manual-test.md không tự động được coi là đã đạt.
