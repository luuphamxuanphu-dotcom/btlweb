---
name: linguaflow-handoff
description: Chuẩn bị và kiểm tra yêu cầu lập trình LinguaFlow gửi qua ChatGPT, theo giai đoạn học qua video và hợp đồng dữ liệu hiện tại.
---

Dùng khi nhóm giao một phần mã cho ChatGPT qua trình duyệt. Đọc AGENTS.md, docs/features/video-learning-progress.md và các file được sửa ở giai đoạn đó.

Gửi trạng thái đã kiểm chứng, API có sẵn, đầu vào/đầu ra, lỗi, cleanup và tiêu chí nghiệm thu. Chọn model đang có trên UI rồi kiểm tra toàn bộ prompt trong ô nhập trước khi bấm Gửi. Nội dung skill là hướng dẫn trong ngữ cảnh hội thoại.

Giữ một player, ID câu bền và transaction hiện có. Dữ liệu tiến độ riêng theo sinh viên, video, câu và chế độ. Gợi ý, xem đáp án, bỏ qua và giây đã xem lại không tự tăng thành tích. Chỉ gửi mô tả và mã liên quan đã được cho phép.

Trình tự P0 khảo sát, P1 player/transcript, P2 từ vựng, P3 bài tập, P4 shadowing, P5 hội thoại mock, P6 tích hợp. Lỗi trong giai đoạn trước cần được tái hiện và sửa trước khi đưa thêm chức năng phụ thuộc.

Tải gói mã về, giữ nguồn gốc, kiểm tra nội dung trước khi chạy, điều chỉnh import và tích hợp theo quy ước repo. Chạy test gói riêng rồi test luồng tích hợp. Ghi prompt, phần AI sinh, thay đổi do Codex và giới hạn kiểm chứng trong log.

Mỗi lần giao mã cho chatbot, yêu cầu thêm NEXT-TASK.md và kết thúc câu trả lời bằng nhiệm vụ Codex cần thực hiện tiếp. Codex đối chiếu nhiệm vụ đó với phạm vi người dùng đã giao trước khi thực hiện.
