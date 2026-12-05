# Khảo sát Studee và đối chiếu LinguaFlow · 02/12/2026

Phiên Cốc Cốc đã đăng nhập. Một số lần chuyển mục còn trả nội dung trang trước, công cụ đọc cửa sổ có lúc hết thời gian và khi kết nối lại URL đã đổi. Bảng chỉ ghi kết quả nhận diện được bằng nội dung đặc trưng của trang.

| Mục | Đã thấy hoặc thao tác trực tiếp | Bước kiểm tra tiếp và dấu hiệu cần ghi |
|---|---|---|
| Tổng quan | Checklist 1/4. Bấm Làm bài kiểm tra mở bước chọn mục tiêu. Hai bước sau ghi điều kiện mở. | Trên tài khoản thử, hoàn tất một bước rồi tải lại để kiểm tra tử số. |
| Khóa học | Chọn IELTS thấy “Chưa có khóa học”. | Đổi về Tất cả rồi mở khóa có dữ liệu, ghi điều kiện tham gia. |
| Kiểm tra trình độ | Ở bước 1/3, chọn Xác định trình độ làm lựa chọn chuyển sang bật. Đã thoát về dashboard. | Bấm Tiếp tục và Quay lại, kiểm tra giữ lựa chọn. |
| Talk with Studee | Chọn “Hỏi đường ở sân bay” điền nội dung vào ô mô tả. Các tình huống hiển thị vai, mục tiêu, cấp độ. | Tạo một tình huống mẫu, ghi yêu cầu micro và phản hồi sau lượt đầu. |
| Luyện phát âm | Hiện 7 nhóm âm, tổng tiến độ, hàng ôn hôm nay và trạng thái chưa đến hạn. | Mở một âm, nghe mẫu, thử phát lại. Ghi phản hồi nếu micro bị tắt. |
| Luyện nghe | Bài đang làm có CTA Làm tiếp, danh sách có lọc cấp độ, thời lượng, số câu và phần trăm. | Mở bài, phát/dừng, thử một đáp án sai rồi sửa. Ghi lúc mở transcript. |
| Luyện đọc | Lọc A2 hiện 36 bài. Mở Lan’s Quiet Morning, chọn đáp án câu 1, thấy 1/12 và trạng thái đang lưu nháp. | Chưa thử nộp và xem giải thích sau chấm. |
| Luyện viết với AI | Thấy bộ lọc A1–C1, lịch sử và thẻ đề có thời lượng, số từ và trạng thái. | Mở đề, nhập một câu ngắn, thử xem điều kiện chấm và cách sửa nháp. |
| Luyện đề | Mở Reading – Đề 01 từ Linguaskill, qua hướng dẫn và bắt đầu. Bấm Phần sau chuyển từ biển báo sang tin nhắn, bộ đếm vẫn 0/40. | Chưa thử nộp và xem điểm ước tính. |
| Học qua video | Thư viện có Xem tiếp, tiến độ, số câu, thời gian còn lại, bộ lọc kênh. Minh chứng trang bài ở lượt trước trong docs/video-learning.md. | Mở tiếp, nhảy câu, tắt dịch rồi mở lại bài, đối chiếu vị trí và trạng thái. |
| Luyện tập thêm | Bấm mở được Thẻ từ vựng, Ngữ pháp, Sổ tay lỗi sai, Phòng học nhóm. Thấy trang hiện tại đơn có lý thuyết và 9 bài tập. | Thử một câu chia động từ, quan sát giải thích và bộ đếm. |
| Từ điển | Khi rỗng nút Tra bị khóa. Nhập deadline rồi bấm Tra thấy trạng thái đang tra. | Chờ kết quả, thử từ sai chính tả rồi mở lịch sử, ghi khả năng phục hồi. |

Để bổ sung minh chứng, ghi tên mục và URL, kèm hai ảnh trước/sau thao tác (macOS dùng Shift–Command–4) hoặc sao chép văn bản của câu hỏi và phản hồi. Với audio/video, ghi mốc thời gian trước/sau khi bấm.

## Repo và thứ tự triển khai

1. Trước 06/12, đối chiếu prototype online với 16 màn, điền link có quyền xem và starting point vào design/figma-link.txt, xác nhận bảng việc trên LMS. Kiểm tra cục bộ đạt 16 màn, 32 SVG, 32 thẻ việc và đặc tả 9 trạng thái. Git cục bộ đang ở main chưa có commit.
2. Trước 20/12, triển khai checklist thật trên dashboard từ dữ liệu theo userId (ví dụ ôn một thẻ, hoàn tất bài nghe, nộp một quiz). Hiện dashboard đã có streak, biểu đồ, bài cần làm và gói ôn. Chỉ hiển thị một việc tiếp theo ở đầu trang, thu gọn phân tích chi tiết, đặt tra từ cạnh bài đang học. Nghiệm thu bằng hai tài khoản khác nhau, tải lại trang, bàn phím và màn rộng 375 px.
3. Trước 03/01, chạy luồng GV tạo/giao → SV học/nộp → GV chấm → SV đọc phản hồi. Thử bản ghi rỗng, trễ hạn, bị từ chối, đã lưu trữ và lỗi lưu. Với AI, thử chỉnh, từ chối, thử lại và nhập tay; kiểm tra chỉ dữ liệu chấp nhận mới được lưu.
4. Trước 15/01, quay OBS theo màn, đối chiếu bằng chứng với log, nghiệm thu trên điện thoại và demo công khai. Đề xuất nhánh feature/student-onboarding và commit feat: add progress-based student checklist qua PR vào dev.

Repo có 16 màn cốt lõi và trang video bổ sung, module học, dạy, admin, lớp Mock API, dữ liệu mẫu và kiểm thử. Bộ test Node đạt 30/30. Việc kiểm tra tệp và logic không thay thế thao tác giao diện từng vai trò.
