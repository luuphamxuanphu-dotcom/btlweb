# Nguồn GitHub công khai cho tính năng học video

Rà soát ngày 04/12/2026. Mục đích là tìm **thành phần riêng lẻ** có thể nghiên cứu hoặc tích hợp vào LinguaFlow. Đây không phải mã nguồn Studee và không chứng minh các dự án dưới đây triển khai cùng logic với Studee. Chưa sao chép mã, media, phụ đề hoặc cài dependency trong lượt này.

| Nhu cầu | Nguồn và giấy phép đã kiểm | Mức phù hợp với repo hiện tại | Quyết định |
|---|---|---|---|
| Transcript tương tác, nhảy theo mốc, YouTube | [Hyperaudio Lite](https://github.com/hyperaudio/hyperaudio-lite), [MIT](https://github.com/hyperaudio/hyperaudio-lite/blob/main/LICENSE). README nêu vanilla JS, không dependency/build step, có ví dụ YouTube và active word. | Cao về kỹ thuật; LinguaFlow đã có `js/components/video-player.js`, `js/learning/video.js` và điều khiển transcript. Thay toàn bộ sẽ trùng player và làm phức tạp trạng thái luyện tập. | Dùng làm mẫu đối chiếu cho highlight/focus và YouTube, chỉ tách ý tưởng hoặc helper nhỏ sau khi có test hồi quy. |
| Nhập phụ đề SRT/VTT phức tạp | [subtitle.js](https://github.com/gsantiago/subtitle.js), [MIT](https://github.com/gsantiago/subtitle.js/blob/master/LICENSE). | Trung bình; thư viện stream và dependency phù hợp pipeline hơn là trang ES6 chạy trực tiếp. Repo đã có `js/domain/subtitles.js` hỗ trợ tập con cue. | Giữ parser hiện có; cân nhắc thư viện nếu yêu cầu hỗ trợ thêm cú pháp thực tế. |
| WebVTT đầy đủ | [videojs/vtt.js](https://github.com/videojs/vtt.js), [Apache-2.0](https://github.com/videojs/vtt.js/blob/main/LICENSE). | Trung bình; parser/spec đầy đủ nhưng bản build và polyfill tăng trọng lượng. | Chỉ dùng khi tập con VTT hiện tại không đáp ứng; tránh hai parser cùng tồn tại. |
| Ghi âm từng câu | [MDN Web Dictaphone](https://github.com/mdn/dom-examples/tree/main/media/web-dictaphone), [CC0 của kho ví dụ](https://github.com/mdn/dom-examples/blob/main/LICENSE). | Cao về học cách dùng MediaRecorder; LinguaFlow đã có `js/domain/sentence-recorder.js` và `js/learning/video-shadowing.js`. | Đối chiếu xử lý quyền mic, stop track và nghe lại; không thay module đang chạy. |
| Lịch ôn flashcard | [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs), [MIT](https://github.com/open-spaced-repetition/ts-fsrs/blob/main/LICENSE). | Trung bình; là bộ lập lịch FSRS chuyên sâu, bản hiện tại cần toolchain Node >=24, trong khi repo có `js/domain/srs.js` dễ giải thích. | Chưa tích hợp ở môn Web cơ bản. Có thể dùng làm hướng nâng cấp khi đã có lịch sử ôn đủ lớn và chấp nhận build step. |

## Thứ tự áp dụng cho LinguaFlow

1. Hoàn tất/kiểm thử luồng còn thiếu trên code hiện có: luyện nói với mic thật và phản hồi, hội thoại theo lượt, tổng hợp tiến độ theo câu trên dashboard. Trạng thái P4/P5/P6 trong `docs/features/video-learning-progress.md` là bản ghi theo thời điểm, cần đối chiếu code và test trước khi triển khai tiếp.
2. Nếu gặp lỗi đồng bộ transcript/YouTube, dựng ca kiểm thử nhỏ với cùng cue và player rồi so sánh hành vi với Hyperaudio Lite. Chỉ thay một helper khi chứng minh được lỗi cụ thể; giữ ID câu, nháp và LocalStorage hiện có.
3. Nếu giáo viên nhập tệp VTT/SRT không đọc được, lưu tệp mẫu lỗi, mở rộng `js/domain/subtitles.js` hoặc chọn đúng **một** parser công khai; thêm test cue, mốc thời gian, CRLF và lỗi dòng.
4. Khi nhập mã từ repo MIT/Apache-2.0, giữ thông báo bản quyền/giấy phép tương ứng và ghi nguồn, phiên bản hoặc commit trong báo cáo AI. Giấy phép mã không cấp quyền dùng video/phụ đề của Studee hay của chủ kênh YouTube; dùng video được phép nhúng và transcript do nhóm biên soạn/được phép sử dụng.

## Kết luận lượt rà soát

Có nguồn public phù hợp cho từng mảnh kỹ thuật, đặc biệt Hyperaudio Lite (transcript/YouTube) và MDN Web Dictaphone (ghi âm). Không thấy căn cứ để lấy trọn trải nghiệm Studee từ các repo này. Phần lớn nền tảng P1–P4 của LinguaFlow đã có mã riêng; giá trị trước mắt là kiểm chứng hành vi và chọn helper có giấy phép rõ khi phát sinh lỗi thực tế. Lượt rà soát nguồn ban đầu chỉ nghiên cứu tài liệu và kiểm tra đường dẫn; không chạy thử các repo ứng viên.

## Tích hợp tiếp theo · 04/12/2026

Theo yêu cầu trải nghiệm, đã bổ sung **tìm trong transcript** cho `pages/student-video.html` bằng module ES6 riêng `js/learning/video-transcript-search.js`, kết nối với `player.seek()` hiện có. Tìm theo câu tiếng Anh hoặc bản dịch tiếng Việt, đánh dấu câu khớp, chuyển câu trước/tiếp và Enter/Shift+Enter, báo rỗng. Đây là code LinguaFlow tự viết dựa trên ý tưởng điều hướng transcript của Hyperaudio Lite; **không nhúng hoặc chép thư viện Hyperaudio Lite** vì học liệu hiện chỉ có mốc theo câu, không có thời gian từng từ mà thư viện cần để đồng bộ mức từ. Phần tra từ, bài tập và LocalStorage hiện có được giữ nguyên.

Đã chạy `npm test` đạt 172/172 và kiểm tra cú pháp hai file JS. Trên trình duyệt in-app, tài khoản demo Nguyễn Hoà Đông mở `Campus study routine`, chuyển sang Phụ đề, tìm “library” thấy 1 câu, bấm Tiếp chuyển đến câu 1 và video bắt đầu từ đầu; tìm “phỏng vấn” báo không có kết quả và khóa hai nút. Không thử Cốc Cốc hoặc YouTube trong lượt tích hợp này. Việc mở trang demo làm phát video mẫu, tiến độ của tài khoản demo trong trình duyệt thử thay đổi; không sửa seed `db.json`.
