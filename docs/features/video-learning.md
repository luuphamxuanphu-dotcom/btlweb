# Học qua video tương tác · Thiết kế nghiệp vụ P0

Ngày 02/12/2026 · BTL-07 · Dành cho nhóm triển khai và kiểm thử P1–P6. Câu hỏi thiết kế chính là làm sao cho một sinh viên có thể chuyển từ xem sang luyện một câu, quay lại video và tiếp tục sau khi đóng trang.

## Khảo sát Studee

Dùng phiên Cốc Cốc đã đăng nhập, mở thư viện Học qua video, chọn Xem tiếp trên bài BBC Learning English về cách uống trà và lần lượt mở năm thẻ. Tệp được chuyển trực tiếp vào workspace chỉ chứa đề bài dạng văn bản. Trong hội thoại gốc có bảy mục đính kèm và phần mô tả, nhưng chưa đọc được từng ảnh gốc ở kích thước đầy đủ. Các quan sát dưới đây dựa vào giao diện thật. [Trang tham khảo](https://studee.edu.vn/practice/video)

| Khu vực | Thao tác và phản hồi quan sát được | Ý nghĩa cho thiết kế LinguaFlow |
|---|---|---|
| Thư viện | Có ô tìm tên/kênh, kệ theo kênh, video cá nhân, mục xem dở và Xem tiếp. Đã bấm thêm video YouTube nhưng chưa xác nhận kết quả nhập URL. | Phân biệt lưu để học sau với học dở. Dùng link do giảng viên nhập và bộ lọc cục bộ. |
| Phụ đề | Bấm Ẩn bản dịch làm nút đổi thành Hiện bản dịch, bật lại được. Có hướng dẫn bấm từ và chọn cụm. | Lựa chọn dịch thuộc trạng thái hiển thị. Cần xác minh tiếp việc lưu cụm và xử lý từ thiếu nghĩa. |
| Shadowing | Từng câu có IPA, câu mẫu, bản máy nghe và kết quả có sẵn. Chuyển sang Liên tục hiện các dòng kế tiếp, mốc bắt đầu, tắt tiếng gốc và giới hạn 90 giây. | Brief LinguaFlow giới hạn 30 giây. Đề xuất tự nghe và so văn bản. Một số giá trị từng từ hiện NaN trên bài đã có kết quả, cần có nhãn “Chưa đủ dữ liệu”. |
| Chính tả | Mở tab thấy bài đang ở trạng thái 7/7, 100%, nút hiện đáp án bị khóa, có làm lại và chuyển câu. | Tách nháp, đã chấm, đã xem đáp án. Chưa chứng minh Studee chấm bằng thuật toán nào. |
| Điền từ | Câu đang mở có hai ô trống, nút kiểm tra bị khóa, tiến độ 0/2. Bấm Gợi ý hiện chữ đầu riêng trong từng ô, nút gợi ý bị khóa và vẫn 0/2. | Gợi ý là thao tác trợ giúp. Chỉ chấm sau khi điền đủ. Có thể bỏ qua rồi quay lại. |
| Trò chuyện | Từ Nói trực tiếp chuyển Nói theo lượt xuất hiện ô gõ, Gửi bị khóa khi rỗng, nút micro và gợi ý. | Dùng hội thoại mô phỏng theo lượt, văn bản là đường vào luôn sẵn sàng. |

Các tab quan sát được mở ở những vị trí bài tập khác nhau. Chưa xác minh nguyên nhân, việc khôi phục từng tab sau đăng nhập lại, nhập phụ đề, lượt thu âm mới, nội dung AI trả lời, công thức chấm của Studee hoặc điều kiện hoàn thành. Bản khảo sát trước có thêm minh chứng thư viện và transcript. [Khảo sát trước](../video-learning.md)

## Kiểm kê theo phạm vi chức năng

| Phạm vi | Tài sản hiện có | Khoảng thiếu cần triển khai |
|---|---|---|
| A · Thư viện | V01 trong pages/student-video.html, js/learning/video.js lọc chủ đề và cấp độ. Giảng viên có tab Video, quyền sở hữu, nháp và công bố. | Kênh, đã lưu, đang học, nhập SRT/VTT và xem trước lỗi theo dòng. |
| B · Phát | js/components/video-player.js và youtube-player.js đọc thời gian thật, tua, nghe lại, lặp câu và khôi phục vị trí. | Trước/sau, lặp đoạn, trạng thái dùng chung khi đổi chế độ và đọc tốc độ thực được nguồn hỗ trợ. |
| C · Transcript | Câu EN/VI có mốc, highlight, tra từng từ và lưu qua personalWords/cardReviews. Có js/dictionary-api.js, phát âm trong luồng thẻ. | Tự cuộn có công tắc, chọn cụm, nghe phát âm trong cửa sổ tra. Adapter online hiện chỉ nhận một từ. |
| D · Shadowing | Luyện nghe, đọc mẫu và biểu mẫu nộp bài nói là các luồng liên quan. | Cần quản lý micro, thu/phát lại, giới hạn thời gian, nhận dạng và đánh giá theo câu video. |
| E · Chính tả | js/domain/assessment.js đã có compareDictation, đếm từ đúng/thay/thiếu/thừa qua bảng khoảng cách. | Trả chuỗi thao tác căn từ để hiển thị lỗi. Công thức hiện tại có thể vẫn cho 100% khi thêm từ. Giữ hành vi cũ của màn nghe tới khi kiểm thử thay đổi. |
| F · Điền từ | domain/video.js chấm câu điền khuyết GV soạn, có đáp án và giải thích. | Sinh ô theo câu, giữ vị trí ổn định, hint/skip/attempt/best riêng. |
| G · Hội thoại | js/components/ai-panel.js và js/domain/ai-mock.js có vòng xét duyệt gợi ý. | Kịch bản gắn chủ đề/câu video, lịch sử lượt và fallback văn bản. |
| H · Tiến độ | js/api.js ghi transaction, videoProgress theo cặp sinh viên/bài, progressLogs đi vào phút và streak. Bộ đếm hiện dùng số giây xem riêng biệt. | Tiến độ theo câu, theo chế độ và phiên bản học liệu. Tránh cộng phút thêm khi chỉ chấm lại. |

Trang luyện nghe vẫn là một trong 16 màn bắt buộc. Dùng lại V01 đã nối với dashboard, bộ player và tab soạn video đang chạy. S03 có thể thêm liên kết sang V01 trong P6. Dùng CSS hiện tại và chung các hàm tra từ, chấm bài giữa hai luồng. Repo tại thời điểm kiểm tra ở main chưa có commit, các file dự án chưa được Git theo dõi.

## Dữ liệu và vòng đời đề xuất

| Nơi lưu | Trường và khóa | Khi ghi |
|---|---|---|
| videoLessons | Giữ id, ownerId, topicId, level, sourceUrl, sourceCredit, duration_sec, segments, questions, status. Bổ sung channelName, revision. Mỗi segment có id bền, start, end, text, translation, targetWords và liên kết câu hỏi tùy chọn. | GV nhập/xem trước rồi lưu. Editor hiện gán id theo i+1 khi đọc form. P1 giữ ID qua sắp xếp, chỉ cấp ID cho câu mới. |
| videoProgress | Khóa studentId + lessonId. Giữ position, watchedSeconds, exercise, status. Thêm bookmarked, lastMode, lastCueId và kết quả theo revision/cueId/mode gồm attempts, best, status, draft, blankIndices. | Bookmark không tự đánh dấu học dở. Ghi sau khi người học xác nhận hoặc dừng phát. Đọc bản mới nhất trong transaction. |
| personalWords / cardReviews | Khóa từ/cụm chuẩn hóa trong tài khoản, liên kết thẻ có sẵn và sourceVideoId. | Chỉ ghi khi bấm lưu. Lưu hai lần không tạo hai thẻ. Đếm “đã ghi nhớ” từ đánh giá thẻ thực tế. |
| progressLogs | Dùng nhật ký video/ngày hiện tại cho phút xem mới. | Hợp giây đã xem rồi mới tính phần tăng, tránh cộng hai lần khi pause và autosave trùng. |
| RAM trong phiên | lessonId, player, activeCueId, mode, nháp theo mode, trạng thái thu âm và URL Blob. | Đổi tab học chỉ thay bảng bài tập. Đổi bài thì dừng player, bộ đếm, micro và giải phóng URL. |

Đề xuất cho học liệu mới: một câu được tính hoàn thành khi có ít nhất một bài chính tả đạt ngưỡng thiết kế 80% hoặc tất cả ô điền đúng trên câu đó. Nếu không sinh được bài, dùng nghe mẫu và thao tác xác nhận tự luyện. Tử số là số ID câu hợp lệ, duy nhất của phiên bản đang học. Mẫu số là số câu có thể luyện. Mẫu số 0 hiển thị trạng thái rỗng. Tách “đã xem” theo giây với “đã luyện” theo câu. Duy trì kết quả bài cũ theo quy tắc 80% thời lượng + đúng toàn bộ bài tập. Khi sửa nội dung câu, tăng revision và giữ lịch sử phiên bản cũ. Bổ sung trường thiếu bằng giá trị mặc định khi đọc. Giữ vị trí và kết quả người dùng cũ khi nâng cấp.

## Quy tắc triển khai và lỗi cần thiết kế

- Nhập SRT/VTT từ tệp người dùng chọn. Chuẩn hóa BOM, CRLF, dấu phẩy/chấm phần nghìn giây. Đọc timecode rồi gom các dòng văn bản đến dòng trống, bỏ metadata VTT được hỗ trợ. Render text thuần. Báo dòng lỗi, mốc chồng lấn hoặc vượt thời lượng. Bản dịch được nhập/ghép theo mốc, cho chỉnh trước công bố. Một lỗi không được ghi một phần bài.
- Một player cho mỗi bài. Cue hiện hành thỏa start ≤ t < end. Khoảng lặng không highlight. Khi luyện một câu, dừng hoặc quay lại ở end. Phím tắt bỏ qua input, textarea và contenteditable. Chỉ cuộn transcript khi sang cue khác và tự cuộn đang bật.
- Chính tả dùng token tiếng Anh, chữ thường, thu gọn khoảng trắng, thống nhất dấu nháy, bỏ dấu câu ngoài từ. Đề xuất accuracy = max(0, 1 − khoảng cách chỉnh sửa / số từ mẫu) × 100. Ví dụ “we study” so với “we study today” đạt 50%, highlight “today” là từ thừa. Nút xem đáp án ghi trạng thái có trợ giúp. Ô rỗng chưa chấm.
- Điền từ ưu tiên targetWords của GV, sau đó chọn từ nội dung theo cấp độ, gắn chỉ số token để phân biệt hai từ giống nhau. Lưu tập vị trí khi tạo bài. Kiểm tra đủ ô mới tăng attempts, lưu điểm tốt nhất. Bỏ qua không hoàn thành. Không có từ phù hợp thì mời chuyển câu.
- Shadowing chỉ xin micro sau khi bấm thu. Chọn MIME qua isTypeSupported, dừng sau 30 giây hoặc khi đổi bài, cho nghe trước khi bỏ bản thu. Nhận dạng tùy khả năng trình duyệt và có thể cần dịch vụ mạng. Khi micro bị từ chối hoặc không có kết quả, cho gõ lại hoặc tự đánh giá. Nhãn kết quả là “độ khớp văn bản”. Chỉ lưu nhận xét/điểm tự đánh giá, giữ audio tạm để tránh đầy LocalStorage.
- Hội thoại mock dùng tiêu đề, câu đang luyện và từ khóa do GV cung cấp. Input rỗng bị chặn, mô phỏng xử lý, trả góp ý kèm lý do và từ khóa khớp. Cho sửa, nhận, từ chối, thử lại hoặc nhập tay rồi mới lưu lượt. Khi thiếu ngữ cảnh, đưa câu hỏi thủ công. Không cần gửi nội dung ra dịch vụ AI.
- Khi nguồn nhúng bị chặn, cho thử lại, mở YouTube hoặc học transcript thủ công. Từ điển cục bộ ưu tiên trước, dữ liệu online có thể thiếu IPA, âm thanh hoặc nghĩa Việt. Khi lưu lỗi, giữ nháp và hiển thị trạng thái chưa lưu. LocalStorage chỉ đồng bộ giữa tab cùng origin trên cùng trình duyệt.

Xem tiêu chí từng giai đoạn và nguồn kỹ thuật trong [kế hoạch nghiệm thu](video-learning-progress.md) và [sổ nguồn](../research/video-learning-sources.md).
