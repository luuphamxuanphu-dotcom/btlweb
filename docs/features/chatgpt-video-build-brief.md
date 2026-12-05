# Yêu cầu hỗ trợ lập trình qua ChatGPT

Ngày 02/12/2026. ChatGPT trên Cốc Cốc được giao mô tả hành vi và viết module bài tập để Codex kiểm tra trước khi tích hợp. Đã chọn GPT-6.2 Chuyên sâu trong bộ chọn. Prompt sửa dùng tiếng Anh để tránh công cụ nhập làm mất dấu, yêu cầu kết quả và hướng dẫn bằng tiếng Việt.

## Hành vi cần thể hiện

Thư viện tìm theo tên/kênh, lọc cấp độ, video đã lưu và xem dở. Trang học dùng một player bên trái và bảng bài tập bên phải, mobile xếp video phía trên. Phụ đề bật tắt bản dịch, bấm từ hoặc chọn cụm để tra và lưu thẻ. Mỗi câu có ID và mốc start/end.

Shadowing có từng câu/liên tục, nghe mẫu, IPA và nghe lại. LinguaFlow dùng thu âm tối đa 30 giây, so văn bản và tự đánh giá. Chính tả ẩn câu, nhập lại, kiểm tra, chỉ rõ từ đúng/sai/thừa/thiếu, xem đáp án và luyện lại. Điền từ dùng vị trí token ổn định, khóa kiểm tra khi ô trống, gợi ý chữ đầu từng ô, bỏ qua và quay lại. Hội thoại dùng lượt gõ/nói, câu hỏi theo video, gửi bị khóa khi input rỗng.

Những hành vi quan sát được của Studee nằm trong video-learning.md. Quy tắc chấm và lưu là thiết kế riêng của LinguaFlow.

## Thứ tự xây dựng được giao

1. P0 kiểm kê và thiết kế.
2. P1 thư viện, player, transcript và câu ổn định.
3. P2 nghĩa Việt, IPA, phát âm và flashcard.
4. P3 chính tả, căn từ và điền khuyết.
5. P4 thu âm, nghe lại, nhận dạng tùy trình duyệt.
6. P5 hội thoại mock có xét duyệt và nhập tay.
7. P6 tiến độ theo tài khoản, responsive, kiểm thử và tài liệu.

Mỗi bước cần chỉ đầu vào, validation, thao tác, phản hồi, dữ liệu lưu và tiêu chí nghiệm thu. ChatGPT được báo P0–P1 đã có, P2 đang kiểm chứng cục bộ.

## Hợp đồng module được giao ChatGPT

Xuất ba tệp để rà soát sau khi tải. video-exercises.js là ES6 thuần, gồm normalizeTokens, alignDictation theo Levenshtein với các thao tác match/substitute/insert/delete, makeCloze với chỉ số token ổn định, gradeCloze và hintCloze chữ đầu. Điểm chính tả bằng max(0,1-distance/số từ mẫu)*100, mẫu rỗng trả null. Chuẩn hóa dấu nháy, giữ contractions, bỏ dấu câu ngoài từ, chuẩn hóa case và khoảng trắng. Loại chỉ số trùng, báo lỗi chỉ số ngoài phạm vi.

video-exercises.test.mjs dùng node:test với thêm/bớt từ, từ lặp, đầu vào sai và câu chưa đủ. README-integration.md ghi hợp đồng adapter và hướng dẫn build theo trình tự CSE122. Yêu cầu ZIP tải được nếu môi trường hỗ trợ. Nội dung sinh ra cần được đọc và kiểm thử trước khi đưa vào luồng hiện tại.

## Phản biện tiếp theo sau kiểm thử P3 thật

Đã gửi ChatGPT bộ quy tắc trong ngữ cảnh hội thoại dựa trên skill hướng dẫn bàn giao, kèm kết quả YouTube thật. ChatGPT đề xuất nhiệm vụ P3.1 tập trung dữ liệu trước P4.1 thu âm từng câu. Đã yêu cầu chatbot viết helper hợp nhất với attemptId, điểm best tăng đơn điệu, giữ trường chưa biết, giữ lượt cũ và khóa có nội dung/từ mục tiêu. Controller tại repo tiếp tục dùng api.transaction.

Quy tắc hướng dẫn tái sử dụng nằm tại docs/skills/linguaflow-handoff/SKILL.md. Nội dung được dùng làm chỉ dẫn trong hội thoại, không thay đổi trọng số model. Công cụ kiểm tra skill của môi trường thiếu PyYAML; frontmatter và phạm vi đã được đọc kiểm tra trực tiếp.
