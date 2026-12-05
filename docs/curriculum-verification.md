# Kiểm chứng gói học liệu · 02/12/2026

`npm test`: 24 nhóm kiểm thử đạt. 11 nhóm mới kiểm tra quy mô/định dạng, thẻ song ngữ/SRS, 4 lựa chọn và lý do từng đáp án, transcript–blank–timing, khóa ngoại/điểm mẫu, adapter và snapshot, Dashboard/AI-3 khi mở đầu, ghép kho cũ, dịch ngày demo, ngữ cảnh AI-1 và helper Dictionary API (URL, validation, 404, lỗi HTTP, timeout).

Hai bản db.json giống hệt nhau. Snapshot LocalStorage khớp kết quả adapter. Không có dấu bỏ dở ba chấm trong JSON. Tất cả phương án sai có giải thích riêng; điểm quiz mẫu được tính từ câu trả lời, không nhập điểm độc lập.

Đã kiểm tra giao diện ở origin riêng localhost:5181 để không đổi dữ liệu đang dùng:

- Lần mở đầu tài khoản mẫu 1 có 2 từ ghi nhớ, điểm quiz TB 6/10, 78 phút, streak 6 ngày; biểu đồ và gói 10 phút có dữ liệu ngay.
- Có 24 thẻ, 22 thẻ thuộc lượt đến hạn/từ mới vì hai thẻ mastered chưa tới lịch. Mặt sau hiển thị câu Anh–Việt.
- AI-1 dùng đúng ngữ cảnh soạn sẵn và lỗi dễ nhầm của từ available.
- Bài nghe A2 có 89 từ, 4 chỗ trống; transcript chia 10 nhịp, có nút từng đoạn và từ có thể bấm tra.
- Bài đọc hiểu B2 hiển thị passage; chọn đáp án nhận đúng giải thích riêng cho cả 4 lựa chọn.
- Editor giảng viên mở quiz mới có đủ 4 ô phương án và 4 ô giải thích trong mỗi câu, không cắt còn 3.
- Console không có lỗi ở lượt kiểm tra chính.

Dictionary API được đối chiếu với tài liệu chính thức; các ca lỗi/timeout được kiểm thử bằng phản hồi mô phỏng. Chưa kiểm tra mức sẵn sàng dịch vụ cho mọi từ hoặc khẳng định mỗi từ đều có audio/IPA. Nội dung chưa được giáo viên tiếng Anh độc lập thẩm định; CEFR là phân loại tham khảo.
