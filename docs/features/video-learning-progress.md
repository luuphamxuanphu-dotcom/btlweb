# Tiến độ và tiêu chí nghiệm thu · 02/12/2026

| Giai đoạn | Đầu ra độc lập | Kịch bản đạt |
|---|---|---|
| P0 · Đã thực hiện khảo sát | Kiểm kê, thiết kế, nguồn, số liệu kiểm thử bên dưới | Tách hành vi trực tiếp, minh chứng cũ và giả định. Các điểm chưa thử được ghi riêng. |
| P1 · Có nền, bổ sung tiếp theo | Mã câu bền, import SRT/VTT, channel/bookmark/in-progress, chuyển câu và trạng thái dùng chung | Nhập VTT và SRT chứa CRLF và câu nhiều dòng. Sai mốc báo đúng dòng và không ghi dữ liệu. Sửa câu đầu vẫn giữ ID câu sau. Lưu bài bằng A, tài khoản B không thấy trong Đã lưu. Thử MP4 và YouTube, tua đúng câu, đổi tab giữ vị trí, tua qua khoảng trống không cộng giây xem. |
| P2 · Một phần có sẵn | Cửa sổ tra từ/cụm, IPA/nghĩa/ví dụ/phát âm và lưu vào Cần ôn | Chọn một từ rồi một cụm; mở bằng bàn phím, đóng trả focus. Mất mạng vẫn tra được từ mẫu. Lưu hai lần chỉ có một mục của SV A, SV B không thấy. |
| P3 · Có thuật toán và bộ chấm cơ bản | Chính tả căn từ, điền khuyết theo cue, nháp/trợ giúp và điểm | Thêm/bớt một từ ở đầu không làm sai toàn câu. Đổi tab vẫn có nháp và cùng ô khuyết. Bấm gợi ý thấy chữ đầu; skip không tăng số câu đạt. Reload khôi phục điểm tốt nhất và số lần nộp. |
| P4 · Chưa triển khai trên video | Nghe mẫu, thu từng câu/liên tục, nghe lại, nhận dạng hoặc nhập tay | Thử cho phép/từ chối micro và trình duyệt thiếu nhận dạng. Thu dừng ở 30 giây. Thoát giữa lượt giải phóng mic. Phản hồi ghi rõ nguồn là tự đánh giá hoặc độ khớp văn bản. |
| P5 · Chưa triển khai trên video | Hội thoại theo lượt, input nói/gõ, gợi ý theo chủ đề | Input rỗng chặn gửi. Kết quả mock có giải thích; chỉnh rồi nhận thì ghi đúng nội dung đã sửa. Reject/lỗi không lưu. Tắt mic vẫn hoàn tất qua văn bản. |
| P6 · Có tích hợp cơ bản | Khôi phục nhiều chế độ, tiến độ theo câu, dashboard/flashcard, kiểm thử các kích thước | Cùng câu đạt ở hai chế độ chỉ tăng một lần. Hai SV độc lập, hai tab lưu đồng thời không nhân đôi phút. Kho cũ giữ điểm và vị trí. Thử hoàn thành trên bài ngắn, lưu trữ bài và kiểm tra lịch sử. Bàn phím và thông báo lỗi dùng được ở 1440/768/390. |

## Kết quả kiểm thử P0

- Cốc Cốc, phiên thật Studee: đã mở năm tab, đổi kiểu Shadowing và Trò chuyện, thử gợi ý hai ô trống, ẩn/hiện bản dịch. Chi tiết trong [phân tích](video-learning.md).
- LinguaFlow chạy tại 127.0.0.1:5179. Chuyển lại tab đang học vẫn thấy kết quả đã lưu 1/1. Tìm chuỗi không khớp hiện “Chưa có video phù hợp”; xóa bộ lọc khôi phục bài Campus study routine. Lượt kiểm thử trước đã xác minh reload và phát tiếp từ giây 32. [Biên bản](../video-verification.md)
- Playwright/Chromium dùng phiên tạm, đăng nhập demo và mở một bài MP4 qua giao diện. Đo thư viện và khu vực bài học với chiều cao 900 px. Ở 1440 px, vùng player và transcript có hai cột khoảng 570/518 px. Ở 768 và 390 px, bố cục lần lượt là một cột 502 và 354 px. Chiều rộng tài liệu bằng viewport cả ba lần. Trên đường đi bình thường không ghi nhận pageerror, console error hay phản hồi HTTP từ 400 trở lên.
- Trong phiên trống riêng, chặn yêu cầu assets/data/db.json. Trang hiện “Chưa tải được dữ liệu”, “Failed to fetch”, nút Thử lại và Khôi phục dữ liệu mẫu.
- node --test tests/video.test.mjs đạt 8/8; npm test đạt 33/33. Test hiện có kiểm URL không hợp lệ, migration, tiến độ theo người học, lưu lại và nhúng bị chặn qua mô phỏng. Chưa đo chất lượng giọng nói, hành vi offline của dịch vụ ngoài, độ tương phản mọi trạng thái hoặc dùng điện thoại vật lý. Phép đo kích thước là kiểm tra bố cục của bài hiện có.
- Trạng thái Git đầu lượt là main chưa có commit. P0 chỉ thêm/cập nhật Markdown. Bước giao tiếp theo là P1 với ưu tiên ID câu ổn định trước import và trước khi gắn lịch sử bài tập vào câu.

## P1 · Cập nhật triển khai

Đã bổ sung bộ lọc kênh/tác giả, Đã lưu/Đang học, nút lưu video theo sinh viên, nhập SRT/VTT có báo dòng lỗi, giữ ID câu khi xóa câu trước, nút câu trước/tiếp trên MP4 và YouTube, tốc độ YouTube theo khả năng trình phát và tự cuộn transcript có công tắc. Nền player, bài tập và transaction được tái sử dụng.

Kiểm thử Playwright trên hồ sơ tạm đã xác nhận lưu bookmark và reload, chuyển câu MP4, lặp câu, nhập VTT hai câu, xóa câu đầu giữ ID câu sau, nhập sai giữ editor cũ. Đo 1440/768/390 px không tràn ngang, không có pageerror. npm test đạt 34/34. YouTube adapter được kiểm tra tự động qua mẫu mô phỏng; lượt này chưa chạy lại YouTube trực tiếp trên Cốc Cốc. Biên bản phát YouTube thật ở lượt 013 vẫn nằm trong docs/video-verification.md.

Máy chủ HTTP hiện tại trả khoảng tua bằng 0 cho tệp MP4 mẫu. Player tải tệp assets/video thành Blob và giải phóng khi rời bài để tua được. Cách này cần bộ nhớ tương ứng kích thước tệp mẫu. Nhập phụ đề hỗ trợ cue văn bản thông thường, không render định dạng hoặc hiệu ứng VTT. Bản dịch do giảng viên bổ sung trước khi công bố. Lặp đoạn tùy chọn và mô hình nhiều chế độ học còn dành cho giai đoạn sau.

## P2 · Tra từ và lưu flashcard

Đã tích hợp video-vocabulary.js với trang học video. Tra từ cục bộ có IPA, ví dụ và nghĩa Việt khi dữ liệu sẵn có. Có nút phát âm qua SpeechSynthesis, tra bổ sung trực tuyến cho từng từ, tra cụm qua vùng chọn hoặc ô nhập dùng được bằng bàn phím. Nghĩa Việt có thể chỉnh trước khi lưu. Từ/cụm được chuẩn hóa và upsert trong transaction theo sinh viên để ngăn trùng. Flashcard hiện có đọc personalWords và cardReviews.

Đã sửa lỗi sự kiện đóng hộp thoại cũ ảnh hưởng lần tra kế tiếp. Playwright đạt tra nghĩa offline, gửi yêu cầu phát âm qua API mô phỏng, mở bằng Enter và trả focus, lưu hai lần chỉ một mục, tra cụm, lỗi mạng rồi nhập nghĩa thủ công, reload giữ nghĩa, hiện trong flashcard và tách tài khoản. Không có pageerror. Âm thanh thực tế và chất lượng giọng thiết bị chưa được nghe đánh giá. Bộ test dự án hiện có đạt 34/34.

## P3 · Nhận và tích hợp gói mã ChatGPT

Đã tải LinguaFlow-P3-Exercises.zip từ phản hồi trong hội thoại ChatGPT trên Cốc Cốc. Ba tệp gốc lưu tại docs/research/chatgpt-p3 để đối chiếu. Đã đọc thuật toán và kiểm thử trước khi chạy. Module là các hàm thuần, không có DOM, mạng, storage hoặc dependency. Gói có 39 test, chạy lại tại dự án đạt đủ 39.

Module thuật toán đặt tại js/domain/video-exercises.js, thêm giới hạn 500 từ để giới hạn bộ nhớ của bảng căn chỉnh, cùng một test bảo vệ. Controller js/learning/video-practice.js gắn vào trang video hiện tại, dùng cùng player và transaction. Có ba chế độ Phụ đề, Chính tả, Điền từ. Chính tả ẩn transcript khi nhập, có nghe mẫu dừng tại cuối câu, kiểm tra, các nhãn đúng/sai/thừa/thiếu và hiện đáp án. Điền từ chọn vị trí cố định theo từ mục tiêu hoặc quy tắc độ dài/vị trí, có gợi ý chữ đầu, làm lại, bỏ qua và chuyển câu. Bài tập GV hiện có tiếp tục hoạt động riêng.

Nháp, ô khuyết, điểm tốt nhất, kết quả gần nhất, số lần chấm và trạng thái được lưu trong videoProgress.practice theo tài khoản, video, ID câu, nội dung và chế độ. Đổi tab chỉ thay vùng luyện tập. Số giây xem và phút luyện vẫn dùng đồng hồ phát hiện có. Bài tập theo câu chưa được gộp thành tỷ lệ hoàn thành mới trên dashboard, thuộc P6. Mốc đạt đề xuất là 80% chính tả hoặc đúng toàn bộ ô điền. Đã xem đáp án thì lượt đó ghi trạng thái có trợ giúp. Lưu nháp có hàng đợi và chỉ báo “Đã lưu” khi ghi hết hàng đợi. Trước khi rời trang cần chờ trạng thái đó.

Playwright P3 đạt chính tả 100%, khóa chấm khi trống, gợi ý điền từ, giữ nháp khi chuyển chế độ và reload, bỏ qua và ba viewport 1440/768/390 không tràn ngang. Không có pageerror trong kịch bản. P2 đã chạy lại đạt offline, speech dispatch mô phỏng, bàn phím/focus, lưu trùng, lỗi mạng/nhập tay, flashcard và hai tài khoản. Test P1 cần bộ chọn nút Câu tiếp riêng trong player vì P3 bổ sung nút cùng tên. Bộ test Node đạt 74/74. Kiểm tra Mốc 1 đạt.

Có script tái hiện P3 tại tests/browser/video-practice.cjs. Cần Playwright được cài ở môi trường chạy và máy chủ tại 127.0.0.1:5179. Playwright dùng hồ sơ tạm. Chưa chạy lại P3 với YouTube thật trên Cốc Cốc và chưa thử trên điện thoại vật lý trong lượt này. P4 và P5 sẽ được triển khai khi được giao.

Kết quả hồi quy cuối lượt: P1 và P3 đều chạy lại đạt, gồm bookmark/reload, chuyển/lặp câu MP4, nhập phụ đề và giữ ID khi xóa câu đầu. Đã giới hạn bộ chọn nút theo vùng player trong kịch bản kiểm thử.

## P3 YouTube thật và P3.1 · 02/12/2026

Trên Cốc Cốc, dùng sinh viên demo Trần Minh Anh ở 127.0.0.1:5179 và bài YouTube M7lc1UVf-VE. Nhập chính tả “Embedded Web Player Customization”, chấm 100%. Điền Embedded và Player được 100%. Chuyển qua lại giữ nguyên câu trả lời. Sau báo Đã lưu, tải lại và mở Học tiếp, hai chế độ khôi phục cả nội dung và điểm 100%. Nghe mẫu phát bằng YouTube và dừng ở 5 giây, đồng hồ nguồn có tổng 22 phút 24 giây. Mốc và ghi chú bài thử phục vụ QA.

ChatGPT GPT-6.2 Chuyên sâu nhận bộ hướng dẫn bàn giao và kết quả thực tế, đề xuất rà soát P3.1 trước Shadowing. Đã tải gói LinguaFlow-P3.1-Practice-State.zip, giữ nguyên bản trong docs/research/chatgpt-p31. Codex đọc và chạy test trước tích hợp. Helper practiceKey thêm từ mục tiêu vào khóa, mergePractice hợp tập attemptIds để đếm lần chấm duy nhất và giữ bộ đếm cũ chưa có ID. Sửa thêm nhóm trường hiện hành gồm answers, indices, skipped để đáp án mới không bị ghi đè bởi bản cũ.

Đã tái hiện trên trình duyệt lỗi Retry giữ status completed. Bản sửa đưa lượt hiện tại về learning, giữ best cho lịch sử. Bổ sung khóa nút Check khi câu trả lời vừa chấm chưa đổi. Bản lỗi lưu vẫn được giữ trong hàng đợi chờ thử lại, re-save dùng cùng attemptIds. Dữ liệu P3 ban đầu được đọc lại bằng khóa cũ khi câu chưa có targetWords, giữ điểm và số lần cũ khi chuyển sang khóa mới. Đã mở lại trên Cốc Cốc sau bản sửa và thấy cả hai điểm 100% cùng đáp án cũ được bảo toàn.

Kết quả kiểm thử Node 101/101 đạt. Playwright tái hiện lỗi Retry trước sửa và đạt sau sửa, lỗi lưu lần chấm rồi thử lại vẫn đủ 2 lần làm, bấm lưu lại không tăng lần làm. Hồi quy P3 đạt nháp/reload, gợi ý, bỏ qua, responsive 1440/768/390 và không có pageerror. Hồi quy P2 đạt hai tài khoản, lỗi từ điển, lưu/reload và chống trùng. Script tái hiện bổ sung nằm tại tests/browser/video-practice-integrity.cjs, yêu cầu Playwright ở môi trường chạy.

Studee hiện không tải được dữ liệu và có ERR_CONNECTION_TIMED_OUT sau thử lại. Danh mục kênh được ghi nhãn quan sát lịch sử trong docs/research/video-learning-sources.md. Skill hướng dẫn bàn giao trong docs/skills/linguaflow-handoff/SKILL.md đã được chuyển thành chỉ dẫn hội thoại cho ChatGPT. Việc này bổ sung ngữ cảnh làm việc cho chatbot. Bước tiếp theo theo kế hoạch là P4.1 nghe mẫu, thu âm từng câu và nghe lại, sau đó P4.2 nhận dạng/luồng liên tục.

## Bổ sung 03/12/2026 · P4.2 phản hồi văn bản thủ công

Repo hiện đã có P4.1 ghi âm từng câu. Codex bổ sung `js/domain/shadowing-feedback.js` dùng thuật toán căn chỉnh chính tả hiện có và giao diện nhập bản chép lời tại `js/learning/video-shadowing.js`. Phản hồi đếm từ khớp, thiếu, khác, thừa và nói rõ đây không phải chấm phát âm. Không dùng SpeechRecognition, không lưu bản thu/đoạn nhập. Test mới gồm 4 ca; toàn bộ `npm test` đạt 170/170. Chưa thử UI hoặc quyền microphone trên trình duyệt thật; đây chưa phải nghiệm thu P4.1/P4.2.

Kiểm thử bổ sung 03/12 trên trình duyệt in-app với `student-video.html`: vào tài khoản sinh viên, mở bài `Campus study routine`, chuyển sang Luyện nói, nhập `I study in library after class`. UI báo `6/7 từ`, `86%`, thiếu 1 từ; đổi câu thì ô nhập/phản hồi cũ được xóa. Sau reload và mở lại bài, chế độ Luyện nói còn chọn nhưng ô nhập trống, nút Đối chiếu bị khóa. Console không ghi lỗi. Chưa cấp quyền microphone hoặc nghe bản thu thật; phần âm thanh vẫn chờ nghiệm thu riêng.
