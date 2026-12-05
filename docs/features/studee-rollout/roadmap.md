# Triển khai dần LinguaFlow theo phạm vi sản phẩm tham khảo

Ngày 02/12/2026. Yêu cầu mở rộng là khảo sát và xây lần lượt các luồng của Studee. Tài sản triển khai dùng nhận diện và học liệu LinguaFlow. Mỗi lát cắt gồm mô tả hành vi, mã tải về từ ChatGPT nếu có, review, tích hợp và test. Hướng dẫn công việc tiếp theo phải nằm trong mọi lần giao mã.

## Nguồn và mức xác minh

Trang công khai đã đọc qua công cụ web tại https://studee.edu.vn/. Cốc Cốc hiện lỗi kết nối nên chưa xác minh trực tiếp tương tác trang đầu trong lượt này. Thứ tự nội dung quan sát được gồm điều hướng, giới thiệu năng lực học tập, đánh giá CEFR, lộ trình, luyện nói/phát âm, cộng đồng/bài viết, FAQ, lời mời bắt đầu và footer. Chỉ mô tả hành vi ở các màn sau đăng nhập đã được kiểm chứng trong biên bản các lượt trước. Các thông điệp quảng bá trên trang là nội dung sản phẩm tham khảo.

## Bản đồ và thứ tự từng lát cắt

| Thứ tự | Nhóm chức năng nguồn | Đích LinguaFlow | Bước nghiệm thu |
|---|---|---|---|
| S01 | Trang đầu, giới thiệu, FAQ | index.html, js/modules/guest.js, module trang công khai | Đọc từ đầu đến cuối, link hoạt động, cấp độ đổi nội dung, FAQ bàn phím, ba viewport |
| S02 | Đăng ký, đăng nhập, kiểm tra đầu vào | register.html, guest.js, module assessment mới nếu cần | Validation, bài đánh giá mẫu có kết quả và lưu tài khoản, ghi nhãn mô phỏng |
| S03 | Tổng quan và lộ trình theo unit/checkpoint | student-dashboard.html, learning/dashboard.js | Chọn mục tiêu, trạng thái khóa/mở, tiến độ riêng và reload |
| S04 | Khóa học, cấp độ và bài học | Các module học hiện có, bổ sung danh mục khi đến bước | Tìm/lọc và vào đúng nội dung, trạng thái rỗng |
| S05 | Từ vựng và từ điển | student-flashcard.html, video-vocabulary.js, dictionary-api.js | Cụm từ, phát âm, nghĩa Việt, lưu trùng, ôn lặp |
| S06 | Luyện nghe và đọc | student-listening.html, module đọc mở rộng | Theo câu, đáp án/giải thích, kết quả lưu |
| S07 | Luyện viết và luyện đề | student-submission.html, student-quiz.html | Nháp, phản hồi tham khảo, gửi/chấm/lưu |
| S08 | Video năm chế độ | student-video.html, learning/video-practice.js | P1–P3.1 đã có, P4.1 thu từng câu đang giao ChatGPT |
| S09 | Nói với AI và phát âm | Module mở rộng theo giai đoạn P4.2/P5 | Văn bản dự phòng, nhãn mock, quy trình xét duyệt |
| S10 | Nhóm học, ghi chú lỗi, tài nguyên | Chỉ thêm sau khi có đặc tả và dữ liệu | Thao tác thực, lưu theo tài khoản |
| S11 | Nội dung giới thiệu, bài viết và hỗ trợ | Section hoặc trang nội dung LinguaFlow khi đến bước | Dữ liệu gốc của nhóm, link đúng và đọc được |
| S12 | Quản trị học liệu và kết nối lớp học | Năm màn giảng viên và ba màn admin đã có | GV tạo/giao → SV học/nộp → GV chấm → SV xem |
| S13 | Tích hợp cuối | Toàn bộ route hiện có | Hồi quy, mobile, bàn phím, dữ liệu cũ và báo cáo |

Bản đồ giữ 16 màn BTL cốt lõi, các luồng mở rộng dùng lại module trước khi bổ sung route. Những trang gói thương mại, thanh toán, chứng nhận, tin tức và app store chỉ là phạm vi tham khảo để nhóm quyết định nội dung phù hợp với nguyên mẫu môn học.

## Hợp đồng làm việc với ChatGPT

**Cập nhật S01 · 03/12/2026:** Codex đã dựng trang chủ theo cấp độ bằng `js/modules/public-home.js` và `css/public-home.css`, nối vào `guest.js`/`index.html`. Học liệu mẫu lấy từ các bản ghi active/published; FAQ, liên kết và trạng thái cấp độ rỗng có trong UI. Test Node 171/171; trình duyệt in-app đã xác nhận A2/B1/C1, FAQ và liên kết đăng ký. Chưa kiểm thử ba viewport hoặc Cốc Cốc trong lượt này. Gateway FreeLLMAPI ngừng lắng nghe; không có mã mới do Kilo hay model FreeLLMAPI sinh ở S01. Việc dùng ChatGPT/Kilo trong các lát cắt tiếp theo cần ghi nhận riêng khi thực sự có kết quả.

Gửi một lát cắt mỗi lần. Ghi model thực tế trên UI, API/đường dẫn file, trạng thái đã kiểm chứng và việc cần giữ tương thích. Yêu cầu trả code, test, README và NEXT-TASK.md. Codex tải về và đọc trước khi chạy, giữ bản gốc, sửa tích hợp trong repo, thử đường đi thực tế, ghi khác biệt và log. Kết quả ChatGPT chưa chạy tại repo được đánh dấu là đề xuất.

Nguồn công khai được đọc qua công cụ web ngày 02/12/2026. Các liên kết chức năng tìm thấy gồm /assessment/intake, /luyen-viet, /pronunciation, /flashcards và /dictionary. Các trang cần đăng nhập chưa đọc lại được qua công cụ web trong lượt này. Nội dung giới thiệu không được coi là minh chứng thuật toán hoặc chấm điểm thực tế của sản phẩm nguồn.
