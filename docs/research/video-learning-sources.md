# Sổ nguồn nghiên cứu · Interactive Video Learning

Ngày rà soát 02/12/2026. P0 dùng tài liệu để đối chiếu hành vi và lựa chọn kỹ thuật. Không nhập mã, phụ đề hoặc media từ các dự án tham khảo. Quyền dùng thư viện và quyền phân phối nội dung video là hai việc cần đối chiếu riêng khi nhóm thêm học liệu.

| Nguồn | Giấy phép hoặc phạm vi sử dụng | Quyết định và giới hạn |
|---|---|---|
| [Studee Video](https://studee.edu.vn/practice/video) | Sản phẩm tham khảo, chưa có quyền tái sử dụng mã hoặc tài sản | Quan sát bằng giao diện đã đăng nhập, thiết kế lại luồng bằng component LinguaFlow. |
| [YouTube IFrame API và player mẫu](https://developers.google.com/youtube/iframe_api_reference) | Dịch vụ theo điều khoản YouTube; tài liệu Google Developers CC BY 4.0 và mẫu mã Apache-2.0 trừ ghi chú riêng | Giữ adapter đang chạy. Lấy vị trí từ getCurrentTime, tốc độ theo khả năng player. Nhúng phụ thuộc chủ video và mạng. Link video không cung cấp quyền lấy phụ đề. |
| [HTMLMediaElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement) và [WebVTT](https://www.w3.org/TR/webvtt1/) | MDN CC BY-SA 2.5 hoặc mới hơn; đặc tả W3C theo thông báo bản quyền tại tài liệu | Dùng currentTime, trạng thái paused/seeking và khoảng start–end. Nhập cue dạng văn bản và bảng EN/VI do nhóm quản lý. |
| [Mozilla vtt.js và LICENSE](https://github.com/mozilla/vtt.js/blob/master/LICENSE) | Apache-2.0 | Tham khảo trường hợp cú pháp WebVTT. Với nhóm năm 2, công bố tập con hỗ trợ và báo lỗi có số dòng. |
| [subtitle.js và LICENSE](https://github.com/gsantiago/subtitle.js/blob/master/LICENSE) | MIT | Đối chiếu chuyển đổi SRT/VTT và cue nhiều dòng. P1 có thể tự viết parser nhỏ bằng JS vì dữ liệu nhập đã giới hạn. |
| [Free Dictionary API](https://dictionaryapi.dev/) | Dịch vụ tra cứu công khai; đọc license và sourceUrls của từng mục khi lưu dữ liệu | Tái sử dụng adapter đã có timeout/404. Định nghĩa tiếng Anh; nghĩa Việt lấy từ học liệu duyệt. |
| [MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder) và [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) | Tài liệu MDN CC BY-SA 2.5 hoặc mới hơn | Thu và nghe lại qua Blob; kiểm tra API trước khi bật mic. Nhận dạng tùy trình duyệt và có thể qua mạng. API tổng hợp giọng dùng cho nút phát âm. |
| [H5P Fill in the Blanks](https://h5p.org/fill-in-the-blanks) | Demo công khai dùng để nghiên cứu luồng. Không lấy mã hoặc nội dung demo. | Tham khảo cách đặt từ mục tiêu trong văn cảnh. Tự viết quy tắc chọn token ổn định theo cue cho bài video. |
| [Levenshtein](https://github.com/rapidfuzz/Levenshtein) | Tham khảo khái niệm khoảng cách chỉnh sửa. Repo này dùng GPL, P0 không nhúng thư viện. | Repo LinguaFlow đã có quy hoạch động theo từ. Mở rộng kết quả truy vết để chỉ từng vị trí sai và thử trường hợp từ thừa. |
| [Playwright](https://github.com/microsoft/playwright) | Apache-2.0 | Đo viewport, lỗi console/HTTP và lỗi tải seed bằng Chromium trong hồ sơ tạm. Cốc Cốc dùng để xác minh hành vi phiên thật. |
| [Tiến độ và dữ liệu LinguaFlow](../video-learning.md) và [kiểm thử thực tế](../video-verification.md) | Mã và biên bản nội bộ của dự án | Dùng hợp các giây đã xem và lịch sử theo tài khoản. Đề xuất thêm tập ID câu hoàn thành cho P6. |

## Gói mã ChatGPT được nhận ngày 02/12/2026

Nguồn là phản hồi trong [hội thoại ChatGPT của dự án](https://chatgpt.com/c/6b10201f-5388-83ec-82e3-3cdb8e092f8c). Gói LinguaFlow-P3-Exercises.zip có video-exercises.js, video-exercises.test.mjs và README-integration.md. Bản gốc giữ trong chatgpt-p3. Gói là mã AI sinh theo yêu cầu nhóm, không kèm giấy phép mã nguồn mở riêng. Đã rà soát các hàm thuần, chạy lại 39 test và tích hợp controller riêng vào kiến trúc hiện có. Không có mã hoặc tài sản Studee trong gói được tích hợp.

## 02/12/2026 · Kiểm tra lại danh mục Studee

Lượt hiện tại đã mở trang /practice/video bằng Cốc Cốc. Ban đầu trang hiện “Không tải được dữ liệu học tập”, sau tải lại chuyển thành ERR_CONNECTION_TIMED_OUT. Đã thử tên miền www. Vì vậy, danh mục dưới đây là các mục đã quan sát trong lượt khảo sát trước, cần kiểm tra lại khả năng phát khi Studee phục hồi.

| Kênh | Ví dụ tên video đã thấy ở thư viện |
|---|---|
| BBC Learning English | How do you take your tea? · Real Easy English; Is Gen Z getting less intelligent? · 6 Minute English |
| VOA Learning English | Everyday Grammar Video: Ramen, A Popular Food in Japan; How to Pronounce: Studying pauses and connections |
| English with Lucy | English Level Test: B1, B2, C1, C2 Level; Master ALL 4 Past Tenses in 10 Minutes |
| Simple-ESL | Có trong bộ lọc kênh; chưa xác minh tên bài cụ thể |
| TED-Ed | Có trong bộ lọc kênh; chưa xác minh tên bài cụ thể |

LinguaFlow có thể nhận link video cho phép nhúng và transcript do giảng viên nhập. Các tên trên dùng để phân tích cách phân nhóm theo kênh/chủ đề. Chưa nhập phụ đề hoặc sao chép video từ Studee vào học liệu.

## Quan sát trực tiếp 04/12/2026

Trên Cốc Cốc, bài Studee “How do you take your tea?” dùng player YouTube và transcript theo câu. Câu hiện tại có nền nhấn, từ hiện tại tô xanh, danh sách tự cuộn; bấm “about” hiện thẻ IPA, nghĩa Việt và phát âm. Giao diện không chứng minh Studee đã tải MP3 hoặc phụ đề về backend. LinguaFlow dùng thời gian phát từ YouTube IFrame API với transcript do giảng viên nhập hoặc import SRT/VTT; tô từ trong câu hiện chỉ ước lượng, không phải timestamp từng từ. Nút thử nhúng link trong form giảng viên cho phép xác minh player trước khi biên tập học liệu. Không trích xuất MP3/phụ đề từ YouTube.

## Gói helper P3.1

LinguaFlow-P3.1-Practice-State.zip tải từ cùng hội thoại ChatGPT, gồm practice-state.js và practice-state.test.mjs. Bản gốc lưu trong chatgpt-p31. Module tích hợp ở js/domain/practice-state.js. Codex bổ sung answers/indices/skipped vào trường trạng thái hiện hành và thêm test hồi quy. Gói là mã AI sinh theo yêu cầu, chưa kèm giấy phép riêng.
