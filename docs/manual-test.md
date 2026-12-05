# Kịch bản kiểm thử thủ công

Ghi rõ trình duyệt, kích thước, kết quả và người thực hiện khi nhóm kiểm tra. Danh sách dưới đây là kịch bản, không tự khẳng định đã đạt.

1. Mở localhost, đi qua 16 URL. Chọn đúng vai trò khi guard xuất hiện. Kiểm tra active navigation và quay về trang chủ bằng logo.
2. Học thử: lật thẻ, nghe giọng, làm quiz đúng/sai. Refresh không sinh tiến độ cho khách.
3. Đăng ký: email sai định dạng, email trùng khác chữ hoa/thường, tên chỉ khoảng trắng phải bị chặn. Tạo sinh viên mới, dashboard trống. Tạo giảng viên mới, không thấy học liệu của giảng viên mẫu.
4. Flashcard: tìm theo từ/nghĩa, lọc cấp độ, chọn bộ từ; lật bằng phím Enter, nghe. Đánh dấu ghi nhớ rồi cần ôn. Reload và đổi tài khoản để kiểm tra tách tiến độ.
5. Listening: chọn bài, nghe toàn bài/từng câu, dừng, hiện/ẩn transcript. Bỏ trống không nộp được; trả lời có khoảng trắng/khác hoa thường vẫn đúng; điền sai hiện đáp án.
6. Quiz: bỏ một câu phải bị chặn. Nộp toàn sai, toàn đúng và hỗn hợp; đối chiếu điểm, giải thích, dashboard. Bấm nộp nhanh không nhân đôi lượt. Nút làm lượt mới tạo kết quả mới.
7. Giảng viên: tạo chủ đề → bộ từ → flashcard. Sửa nghĩa, tìm kiếm, lưu trữ và khôi phục. Không xóa được bộ từ đang có thẻ. Tạo bản ghi không tham chiếu rồi xóa có xác nhận.
8. Học liệu: tạo quiz 2 câu, thêm/xóa câu, thử lựa chọn trùng và thiếu giải thích. Tạo bài nghe với transcript, chỗ trống và đáp án. Draft không hiện phía sinh viên; active xuất hiện.
9. Giao bài: chọn SV1/SV2, hạn tương lai, bài từ vựng đính kèm bộ từ. Không chọn sinh viên, hạn quá khứ và thiếu bộ từ phải báo lỗi.
10. Sinh viên: bài được giao xuất hiện, nộp bài viết ít nhất 30 ký tự, cập nhật trước chấm. Bài nói chọn tệp audio; tệp >10 MB bị chặn; chỉ tên tệp được lưu.
11. Giảng viên: thấy đúng sinh viên/bài nộp; điểm âm, >10 và phản hồi quá ngắn bị chặn. Công bố điểm. Sinh viên thấy điểm/feedback và form khóa. Xem trạng thái từng SV ở trang giao bài.
12. Admin: tạo/sửa tài khoản, lọc vai trò/cấp độ/trạng thái, khóa và kích hoạt. Tài khoản khóa không có trong đăng nhập. Lưu trữ giữ lịch sử. Không tự khóa/đổi vai trò admin đang dùng. Không đổi vai trò tài khoản có lịch sử.
13. Cấu hình: thêm chủ đề, cập nhật mô tả B1, thêm loại bài bổ sung, mã trùng bị chặn. Không kỳ vọng loại bổ sung sinh ra engine mới.
14. UI: gõ từ khóa không tồn tại để thấy Empty. Bấm “Thử trạng thái lỗi”, rồi Thử lại. Lưu có toast, nút chờ vô hiệu hóa. Hủy modal không đổi dữ liệu.
15. Dữ liệu: refresh giữ thay đổi; mở tab khác cùng origin thấy thay đổi sau refresh. Reset có xác nhận và khôi phục dữ liệu mẫu.
16. Responsive: 390×844, 768×1024, 1440×900. Sidebar mobile mở/đóng, form một cột, bảng cuộn riêng, không tràn toàn trang. Kiểm tra Dark/Light.
17. Accessibility: dùng Tab, Enter, Escape; focus hiện rõ, modal giữ focus, nhãn input/radio đọc được. Kiểm tra zoom 200% và giảm chuyển động.
18. Nhập chuỗi `<img src=x onerror=alert(1)>` vào tên/chủ đề; phải hiển thị như chữ, không thực thi.

## Các kịch bản bổ sung cho bản mở rộng

- Mở hai tab cùng cổng 5179, mỗi tab đăng nhập một vai trò. Giao bài nghe kèm từ khóa, nộp bài, nhận banner đồng bộ, chấm với AI rồi sửa điểm trước khi công bố.
- Bài mới không chọn sinh viên / không có học liệu nghe / mục tiêu từ ngoài 10–1500 phải bị chặn.
- Trong từng panel AI: thử rỗng, nhập hợp lệ, xem Loading, thay đầu vào sau Result rồi Accept phải bị chặn; thử lỗi, Retry, Reject và Manual.
- Editor bài nghe: Accept gợi ý từ transcript; Live Preview cho nghe, điền thử và xem đáp án; để trống ô preview vẫn lưu học liệu được.
- Flashcard: nhấn Space và 1–4, kiểm tra lịch kế tiếp; khi đang gõ input thì phím không đánh giá thẻ. Again đưa thẻ ra khỏi lượt đến hạn cho đến 10 phút sau.
- Listening: thử gap và dictation, từ thiếu/thừa/sai; tốc độ 0.75/1/1.25, tua 5 giây; click từ có/không trong từ điển, lưu nghĩa, kiểm tra ở Cần ôn.
- Speaking: ghi thời lượng mô phỏng, dừng, lưu nháp; đổi bài hoặc rời trang không còn timer/giọng đọc. Upload audio quá 10 MB phải bị chặn.
- Gói ôn: tạo từ quiz sai + thẻ cần ôn, Accept lưu, mở thẻ/câu sai, thêm ghi chú. Điểm luyện gói không đổi điểm quiz gốc.
- Để form chấm mở, sửa bài nộp ở tab sinh viên; công bố từ bản chấm cũ phải báo mở lại bài.
- Tài khoản chưa có điểm không bị gán kỹ năng yếu; bộ lọc nộp muộn dùng submittedAt > dueAt, không chỉ kiểm tra giờ hiện tại.
- Test audio dự phòng 8 từ mẫu, kiểm tra tốc độ và tua; dự phòng chung phải ghi rõ âm không lời.
