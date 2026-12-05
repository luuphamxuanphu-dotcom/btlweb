# Luồng dữ liệu video và hướng nâng cấp backend · 04/12/2026

Tài liệu này là nghiên cứu cho LinguaFlow, **không phải mô tả backend Studee**. Quan sát trực tiếp chỉ xác nhận Studee nhúng YouTube, có transcript theo mốc, tra từ và bài tập. Cách họ lấy phụ đề/âm thanh ở máy chủ chưa được kiểm chứng.

## Những gì repo đã làm được

| Khâu | Code hiện tại | Kết luận |
|---|---|---|
| Nhập YouTube | `js/domain/video.js` kiểm URL/ID và học liệu; `js/teaching/video.js` cho xem thử trước khi công bố | Không cần backend để nhúng. Giáo viên vẫn cần nhập transcript EN/VI, mốc và câu hỏi. |
| Phát, nhảy câu, lặp câu | `js/components/youtube-player.js` dùng IFrame API và thời gian thực từ player | Không tải video/MP3. Phần tô từng từ là ước lượng trong khoảng mốc câu nếu thiếu timestamp từng từ. |
| Luyện tập, từ đã lưu, tiến độ | `js/learning/video*.js`, `js/domain/video.js`, `js/api.js` lưu theo tài khoản demo vào LocalStorage | Chạy tốt trong một trình duyệt; chưa đồng bộ giữa thiết bị và chưa có xác thực máy chủ. |
| Tra từ | `js/dictionary-api.js` gọi Dictionary API, học liệu Việt do nhóm nhập | Nguồn từ điển tiếng Anh bên ngoài không bảo đảm nghĩa tiếng Việt; cần dữ liệu biên tập để hiển thị VI chuẩn. |

## Nguồn công khai đã kiểm tra

- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference) có `getCurrentTime()`, `seekTo()`, trạng thái, tốc độ và lỗi player. Đó là đồng hồ phát cho transcript; việc đồng bộ câu có thể chạy hoàn toàn ở frontend.
- [YouTube Data API `videos` resource](https://developers.google.com/youtube/data/reference/rest/v3/videos) có `status.embeddable`; trạng thái này vẫn không bảo đảm phát được nếu video chịu chính sách nền tảng hoặc Content ID. Player phải xử lý lỗi nhúng.
- [`captions.list`](https://developers.google.com/youtube/data/reference/rest/v3/captions/list) chỉ trả danh sách track, không trả nội dung phụ đề. [Hướng dẫn `captions.download`](https://developers.google.com/youtube/data/guides/implementation/captions) yêu cầu OAuth của người có quyền sửa phụ đề video. Vì vậy không thiết kế tính năng “nhập URL bất kỳ là tự lấy phụ đề” trên API chính thức.
- [Chính sách YouTube API Services](https://developers.google.com/youtube/terms/developer-policies/) không cho tải/lưu bản sao nội dung nghe nhìn hoặc tách audio nếu không có quyền chấp thuận. LinguaFlow tiếp tục dùng player nhúng, không lấy MP3 từ YouTube.
- [Hyperaudio Lite](https://github.com/hyperaudio/hyperaudio-lite) (MIT) có ví dụ transcript tương tác với YouTube và điều hướng theo từ. Đây là nguồn so sánh hành vi, chưa được cài hoặc sao chép vào repo. [WebVTT API của MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API) giải thích cue `start/end/text` cho media do nhóm có quyền sử dụng; repo hiện đã có parser riêng cho tập con SRT/VTT.

## Luồng backend khả thi nếu nhóm quyết định vượt phạm vi Mock API

1. **Tạo học liệu:** giáo viên nhập URL HTTPS YouTube; server chuẩn hóa ID, kiểm đầu vào, tùy chọn lấy metadata/khả năng nhúng qua YouTube Data API nếu nhóm có API key. Giáo viên nhập transcript thủ công hoặc tải VTT/SRT do chính họ có quyền sử dụng. Parser chuẩn hóa thành `segments` với `start`, `end`, `text`, `translation`; kiểm mốc tăng dần, không trùng và nằm trong thời lượng khai báo. Bản nháp chưa hiện cho sinh viên.
2. **Duyệt và công bố:** giáo viên xem trước player, thử nhảy ít nhất ba mốc, xác nhận bản dịch/câu hỏi/nguồn, rồi đổi `draft -> active`. Nếu video bị chặn nhúng, hiển thị lỗi và liên kết mở YouTube; không đánh dấu học xong bằng thời gian giả.
3. **Học:** frontend lấy lesson và progress theo user; IFrame API cung cấp đồng hồ phát. Cue hiện hành là `start <= currentTime < end`; click câu gọi `seekTo(start)`, lặp câu quay lại `start` khi tới `end`. Từ được token hóa trong transcript; `wordTimings` riêng chỉ được dùng khi thực sự có mốc từng từ.
4. **Tra từ và luyện tập:** ưu tiên nghĩa/IPA do giáo viên biên tập, sau đó mới gọi từ điển công khai cho EN/IPA. Hệ thống lưu `savedWord` theo `(studentId, normalizedWord)`; câu trả lời và bản nháp theo `(studentId, lessonId, mode)`. Chấm và giải thích ở máy chủ nếu cần chống sửa điểm; trong prototype hiện tại chỉ là minh họa frontend.
5. **Ghi tiến độ:** gửi các khoảng đã xem khi player đang phát, gộp tập giây đã xem theo `(studentId, lessonId)`, bỏ qua nhảy mốc; lưu vị trí cuối và kết quả bài tập. Một request lặp phải cho cùng kết quả. Server kiểm user/lesson active, chặn client tự sửa điểm hoặc log của người khác. Tính hoàn thành bằng quy tắc hiện hành trong `saveVideoProgress` thay vì tạo một định nghĩa thứ hai.

Gợi ý schema tối thiểu khi chuyển sang server: `video_lessons`, `transcript_segments`, `video_questions`, `video_progress`, `video_attempts`, `saved_words`. Giữ ID và shape API tương thích `js/api.js`; thêm khóa duy nhất cho `(student_id, lesson_id)`, `(student_id, normalized_word)` và `attempt_id`. Dùng timestamp/revision cho cập nhật nhiều thiết bị. Đây là **thiết kế đề xuất**, chưa tạo backend hoặc migration.

## Thứ tự làm tiếp có thể kiểm chứng

1. Chốt giao diện và test lại trọn luồng giáo viên công bố → sinh viên xem/luyện tập → reload trên đúng repo.
2. Tạo bộ VTT/SRT mẫu do nhóm tự biên soạn; kiểm parser, cue lỗi, lệch thời lượng và Unicode. Giữ nhập tay làm đường dự phòng.
3. Nếu cần nhiều thiết bị/thành viên: thêm API nhỏ với xác thực/ủy quyền và lưu học liệu/tiến độ, rồi thay adapter `js/api.js`. Chỉ thêm tích hợp YouTube Data API khi có key và nhu cầu metadata; không dùng để hứa lấy phụ đề video của bên thứ ba.

Chưa chạy thử Hyperaudio Lite, YouTube Data API hoặc backend server trong lượt nghiên cứu này.
