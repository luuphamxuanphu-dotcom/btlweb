# Nhật ký prompt — LinguaFlow

Múi giờ: Asia/Ho_Chi_Minh (UTC+07:00). Ghi mọi yêu cầu, kể cả chỉnh sửa nhỏ. Nhật ký bắt đầu được lập ngày 02/12/2026; các mục hồi tố dưới đây là **ý chính từ hội thoại**, không phải bản chép nguyên văn. Không biết giờ gửi các prompt cũ nên không suy đoán.

## Các yêu cầu trước khi bật quy tắc nhật ký

| STT | Thời điểm | Mốc/file | Nội dung prompt gốc — ý chính hồi tố | Tóm tắt AI sinh/thực hiện được ghi nhận | Cần tự kiểm chứng/chỉnh sửa |
|---|---|---|---|---|---|
| 001 | Trước khi lập log; chưa xác định giờ | Frontend, db.json | Dựng LinguaFlow 16 màn/4 vai trò, ES6, Mock API/LocalStorage, trạng thái UI và dữ liệu mẫu | Khung frontend và tài liệu được báo cáo trong AI Usage Report | Review code, thao tác trình duyệt, đối chiếu đề |
| 002 | Trước khi lập log; chưa xác định giờ | Nhóm teacher/student | Mở rộng CRUD, giao/nộp/chấm, SRS, nghe, quiz và AI-1/2/3 mô phỏng | Module learning/teaching, thuật toán và tài liệu được báo cáo | Kiểm tra đồng bộ, quyền/trạng thái và giải thích thuật toán |
| 003 | Trước khi lập log; chưa xác định giờ | Học liệu, db.json | Tạo dữ liệu tiếng Anh A2–C1, IPA, ví dụ, nghe/quiz, tiến độ và Dictionary API | Gói học liệu được mô tả trong AI Usage Report | Kiểm chứng ngôn ngữ, CEFR và dữ liệu demo |
| 004 | Trước khi lập log; chưa xác định giờ | Mốc 1 | Chuẩn bị cấu trúc repo, README, proposal, phân công, inventory, wireframe/component và thẻ LMS | Bộ tài liệu Mốc 1 và khung wireframe được báo cáo | Nhóm duyệt phân công, cập nhật link thiết kế/thẻ LMS thật |
| 005 | Trước khi lập log; chưa xác định giờ | Tiếp tục Mốc 1 | “tiếp tục” | Tiếp tục công việc trước đó; chưa tách được đóng góp riêng của prompt này từ log cũ | Không coi đây là một lần triển khai độc lập đã kiểm chứng |
| 006 | 02/12/2026; chưa xác định giờ gửi | VS Code | Mở dự án trong VS Code, tích hợp Codex, Antigravity, Claude | Đã mở workspace; cài và xác nhận 3 extension chính thức; tạo extensions.json và vscode-ai-setup.md | Đăng nhập tài khoản; kiểm tra quyền dùng/model; chưa xác nhận chạy yêu cầu AI trong VS Code |

## 007 — Thiết lập vai trò AI Tech Lead và quy tắc dự án

- **Thời điểm:** 02/12/2026 (UTC+07:00); ngày ghi nhận, không khẳng định giờ gửi prompt.
- **Mốc/file liên quan:** Toàn dự án; AGENTS.md, docs/prompts-log.md, docs/ai-usage-report.md.
- **Nội dung prompt gốc — ý chính:** Người dùng yêu cầu AI làm Tech Lead, Repo & AI-Log Keeper và Mentor cho nhóm AI Gánh Còng Lưng, lớp CSE122-67TTNT02, đề BTL-07. Ghi nhớ ba thành viên; tự lưu mọi prompt và prompt trung gian, đồng bộ AI Usage Report; mỗi mục có STT/thời điểm/mốc hoặc file/nội dung/AI sinh/phần tự kiểm chứng. Tuân thủ 16 màn/4 vai trò, toàn bộ trạng thái nghiệp vụ, code dễ hiểu và sửa lại trong 5–10 phút, 10 thực thể mock, 4 cách học trực quan, AI mô phỏng có phê duyệt và thủ công. Giữ quy ước nhánh/PR/Conventional Commit, video OBS từng màn có mặt/giọng/sửa tại chỗ/commit. Bám các mốc 06/12/2026, 20/12/2026, 03/01/2027, 15/01/2027. Xác nhận ngắn và kèm mục log mỗi phản hồi.
- **Tóm tắt phần AI sinh:** Tạo quy tắc bền vững trong AGENTS.md; lập nhật ký với 6 mục hồi tố có ghi rõ giới hạn và mục hiện tại; bổ sung tổng hợp vào AI Usage Report. Không sửa chức năng web hoặc tạo commit/PR trong yêu cầu này.
- **Phần cần tự kiểm chứng & chỉnh sửa:** Nhóm đối chiếu ngày hạn và yêu cầu OBS với LMS/tài liệu chính thức; duyệt phân công, giữ log nguyên văn nếu cần minh chứng toàn văn; bổ sung phần sinh viên thực sự tự sửa và commit/video thật. Các ký hiệu cite:1/cite:2 chưa có nguồn truy cập tương ứng được xác minh trong lượt này.

## 008 — Kiểm tra và hoàn thiện hồ sơ Mốc 1

- **Thời điểm ghi nhận:** 02/12/2026, UTC+07:00; không khẳng định giờ gửi.
- **Mốc/file liên quan:** Mốc 1, hạn 06/12/2026 theo brief; README, bộ tài liệu Mốc 1, design specs, generator/checker, nhật ký AI.
- **Nội dung prompt gốc:** “Hãy kiểm tra toàn bộ dự án LinguaFlow hiện tại theo checklist Mốc 1, chỉ rõ phần đã có và còn thiếu, rồi hoàn thiện các tài liệu còn thiếu trước hạn 06/12/2026. Nhớ cập nhật nhật ký prompt và AI Usage Report.”
- **Tóm tắt phần AI sinh:** Kiểm kê repo và bộ tài liệu; cập nhật ngày nội bộ cho 32 thẻ việc đồng bộ generator/Markdown/CSV/JSON; bổ sung báo cáo audit, kế hoạch chốt mốc, biểu mẫu review/quyết định/minh chứng và ma trận state có Rejected; cập nhật checklist, báo cáo 6 dòng, nguồn, README và AI Usage Report. Kết quả kiểm tra nằm ở milestone-1-verification.md.
- **Phần cần tự kiểm chứng & chỉnh sửa:** Nhóm xác nhận lịch/phân công, đối chiếu giờ đóng bài trên LMS, bổ sung GitHub/PR, thiết kế/prototype, board LMS và review thật; ghi phần tự sửa. Lượt này chỉ kiểm tra cục bộ, không xác minh tài sản online, không tạo commit/PR hoặc nộp LMS.

## 009 — Học tiếng Anh qua video, tham khảo luồng Studee

- **Thời điểm ghi nhận:** 02/12/2026, UTC+07:00; ngày thực hiện, không khẳng định giờ gửi.
- **Mốc/file:** Mở rộng học tập Mốc 2–3; student-video, teacher-content-build, API/migration, db.json, progressLogs, docs/video-learning.md.
- **Prompt gốc — ý chính:** Đọc trang Studee practice/video đang mở trên Cốc Cốc; phân tích bố cục và tương tác, xây tính năng học video cho Sinh viên và quản lý học liệu cho Giảng viên; Mock API/LocalStorage, state/validation, transcript theo thời gian, tra từ/IPA/ví dụ/lưu Cần ôn, bài tập giải thích ngay, tiến độ/streak. Nếu dùng AI phải có toàn bộ luồng phê duyệt và thủ công. Code dễ hiểu, gợi ý branch/commit, cập nhật prompt log và AI report.
- **AI thực hiện:** Đã đọc thư viện và trang bài học Studee qua native Cốc Cốc (accessibility và screenshot). Tạo module video, bài giảng slide/giọng tổng hợp gốc LinguaFlow, dữ liệu/migration không reset kho cũ, trang SV mở rộng và tab video trong trang GV; kiểm tra thuật toán/API và UI theo báo cáo video-verification.md.
- **Cần tự kiểm chứng/chỉnh sửa:** Nhóm review học liệu/IPA/CEFR, xác nhận quyền dùng nguồn video nếu thay bằng video ngoài, thử trên trình duyệt khác; phần giọng đọc tổng hợp không phải giáo viên/người bản xứ thu âm. Không sao chép video/phụ đề Studee, không tạo Git commit/PR hoặc nộp LMS; không thêm LLM/AI mô phỏng mới vào tính năng này.

- **Kết quả cuối mục 009:** 30/30 test đạt; checker Mốc 1 đạt; ba MP4 giải mã toàn bộ không lỗi. Cốc Cốc đã thấy route guard/thư viện/transcript/phát slide và trạng thái lưu; chưa hoàn tất UI CRUD/tra từ/mobile do người dùng đang sử dụng trình duyệt song song. Xem video-verification.md để phân biệt test logic và quan sát UI.

## 010 — Khảo sát tương tác Studee và đối chiếu LinguaFlow

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Mốc/file liên quan: kiểm kê Mốc 1, dashboard và điều hướng Mốc 2–3.
- Ý chính prompt gốc: thử từng mục Studee trên trình duyệt, nêu bằng chứng và bảng thử bổ sung khi thiếu, rà soát repo và lên kế hoạch trước khi sửa giao diện.
- AI đã thao tác trên Cốc Cốc, đọc mã dashboard, kiểm kê trang, chạy kiểm tra Mốc 1 và bộ test. Kết quả cùng kế hoạch ở docs/studee-audit.md.
- Nhóm cần tự kiểm chứng các dòng còn mở trong bảng, quyền xem prototype và luồng trên điện thoại.

## 011 — Hai mục Studee và checklist x/3

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Mốc/file liên quan: Mốc 2–3, js/learning/dashboard.js, js/domain/analytics.js, tests/checklist.test.mjs, docs/studee-audit.md.
- Prompt gốc: “Tiếp tục kiểm tra thực tế hai mục Luyện đọc và Luyện đề trên Cốc Cốc. Sau đó triển khai checklist x/3 trên dashboard sinh viên từ dữ liệu ôn thẻ, luyện nghe và nộp quiz của từng tài khoản. Nhớ kiểm thử và cập nhật nhật ký prompt, AI Usage Report.”
- AI đã thao tác chọn đáp án đọc và chuyển phần đề thi thử, thêm checklist tính từ lịch sử đã lưu và viết test hồi quy. Bộ test đạt 31/31. Sau tải lại, Cốc Cốc hiển thị 3/3 trên tài khoản demo hiện tại.
- Nhóm tự kiểm chứng luồng tài khoản mới trên điện thoại. Hai bài Studee đã mở nhưng chưa nộp.

## 012 — Tích hợp YouTube vào Học qua video

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Mốc 3 · Module player, nguồn video và trình soạn học liệu.
- Prompt gốc “Tiến hành làm tính năng học qua video giống studee có thể sử dụng video từ youtube”.
- AI thêm hỗ trợ link YouTube cho giảng viên, trình phát nhúng đồng bộ mốc transcript và dùng lại luồng từ vựng, quiz, tiến độ. Đã chạy 33 test và thử phát video mẫu trên Cốc Cốc.
- Nhóm kiểm tra quyền nhúng và nhập transcript, bản dịch, mốc câu của video dùng làm học liệu. Luồng tạo bài rồi đổi vai chưa được thử trọn vẹn trong trình duyệt ở lượt này.

## 013 — Kiểm thử đầu cuối bài YouTube trên Cốc Cốc

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Mốc 3 · Giảng viên tạo và công bố, sinh viên học qua video, lưu và tải lại.
- Prompt gốc “Tiếp tục kiểm thử trên Cốc Cốc: giảng viên tạo và công bố một bài YouTube mẫu, rồi đổi sang sinh viên để xem, bấm mốc transcript, làm bài và kiểm tra tiến độ sau khi tải lại. Nhớ cập nhật nhật ký prompt và AI Usage Report.”
- AI đã thao tác toàn bộ trên giao diện Cốc Cốc. Sau tải lại, bài giữ 1% xem, 1/1 câu đúng và tiếp tục ở mốc đã lưu. Minh chứng thao tác nằm trong docs/video-verification.md.
- Nhóm có thể tái hiện bằng tài khoản demo. Mốc hoàn thành 80% và chất lượng transcript thật nằm ngoài lượt thử ngắn này.

## 014 — P0 nghiên cứu và kiểm kê video tương tác

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Mốc/file liên quan: P0, docs/features/ và docs/research/.
- AI đã khảo sát năm chế độ Studee, đối chiếu mã và chạy kiểm thử cục bộ. Tạo thiết kế, kế hoạch nghiệm thu và sổ nguồn.
- Nhóm đối chiếu ảnh gốc, rà soát quy tắc hoàn thành câu và xác nhận học liệu cho giai đoạn tiếp.

<details><summary>Prompt gốc đầy đủ</summary>

# NHIỆM VỤ: REVERSE ENGINEERING & FEATURE DEVELOPMENT — LINGUAFLOW

## 1. Vai trò

Bạn là Senior Frontend Engineer, Product Analyst, UX Researcher và QA Engineer phụ trách phát triển dự án BTL-07 LinguaFlow thuộc học phần CSE122 — Phát triển ứng dụng Web cơ bản.

Bạn có nhiệm vụ tự nghiên cứu sản phẩm tham khảo, phân tích ngược hành vi và nghiệp vụ, tìm kiếm giải pháp kỹ thuật công khai, sau đó xây dựng tính năng tương đương trong LinguaFlow.

Không chỉ tạo giao diện tĩnh giống ảnh mẫu. Mục tiêu là tạo tính năng thực sự hoạt động, có dữ liệu, trạng thái, xử lý lỗi và luồng nghiệp vụ đầu-cuối.

## 2. Tính năng cần nghiên cứu

Tên module: Interactive Video Learning — Học tiếng Anh tương tác qua video.

Website tham khảo:
- https://www.studee.edu.vn/
- https://studee.edu.vn/practice/video

Sử dụng toàn bộ ảnh chụp màn hình được đính kèm.

## 3. Quy tắc khảo sát sản phẩm

Nếu có công cụ Browser, Computer Use hoặc trình duyệt tự động và quyền truy cập:

- Tự mở website tham khảo.
- Tìm và mở tính năng Học qua video.
- Trải nghiệm từng tab, nút, chế độ học và thao tác liên quan không làm thay đổi dữ liệu ngoài phạm vi được phép.
- Quan sát trạng thái trước và sau mỗi tương tác.
- Ghi nhận luồng chuyển màn hình, đầu vào, kết quả, điều kiện kiểm tra, dữ liệu cần lưu và trường hợp lỗi.
- Phân tích cách các module liên kết với nhau.
- Không chỉ quan sát hình thức giao diện.

Nếu website yêu cầu đăng nhập, sử dụng phiên đăng nhập được người dùng cho phép hoặc yêu cầu người dùng đăng nhập thủ công. Không vượt cơ chế xác thực, paywall hoặc truy cập dữ liệu riêng tư.

Nếu không thể truy cập trực tiếp, tiếp tục phân tích bằng ảnh, video quay màn hình và tài liệu được cung cấp. Ghi rõ đâu là hành vi đã xác minh và đâu là giả định kỹ thuật. Không tuyên bố đã trải nghiệm tính năng nếu chưa thực hiện.

## 4. Nghiên cứu giải pháp kỹ thuật

Chủ động tham khảo tài liệu chính thức, GitHub, dự án mã nguồn mở và demo công khai có liên quan tới:

- Interactive video language learning.
- YouTube IFrame Player API.
- HTML5 Media API.
- Subtitle synchronization.
- SRT, WebVTT và transcript parsing.
- Interactive bilingual transcript.
- Dictionary API.
- Web Speech API.
- MediaRecorder.
- Shadowing practice.
- Dictation và word alignment.
- Levenshtein Distance.
- Cloze test generator.
- Learning progress tracking.
- Playwright hoặc công cụ kiểm thử trình duyệt.

Ưu tiên giải pháp miễn phí, dễ hiểu, ít dependency và phù hợp với sinh viên năm 2.

Kiểm tra giấy phép trước khi tái sử dụng mã nguồn. Ghi link, license, mục đích sử dụng và giới hạn vào docs/research/video-learning-sources.md.

Không sao chép mã nguồn độc quyền, thương hiệu hoặc tài sản học liệu không có quyền sử dụng của Studee.

## 5. Kiểm tra dự án hiện tại

Trước khi lập trình:

- Đọc AGENTS.md, README.md và tài liệu đề bài hiện có.
- Kiểm tra Git status, cấu trúc thư mục, các trang sinh viên, CSS, Design System, js/api.js, js/modules và db.json.
- Xác định module nào đã tồn tại và có thể tái sử dụng.
- Không tạo lại toàn bộ dự án.
- Không thay đổi các module không liên quan.
- Không ghi đè công việc chưa commit của thành viên khác.
- Không tự ý chuyển sang React, Vue, TypeScript hoặc backend phức tạp.

Giữ nguyên kiến trúc HTML, CSS, Vanilla JavaScript và Mock API/LocalStorage của LinguaFlow.

## 6. Phạm vi chức năng

### A. Thư viện video
- Phân loại video theo chủ đề, kênh và trình độ CEFR.
- Tìm kiếm, lọc video và hiển thị tiến độ.
- Danh sách video đã lưu và đang học.
- Thêm video từ URL YouTube hợp lệ.
- Hỗ trợ nhập transcript thủ công hoặc từ tệp SRT/VTT có quyền sử dụng.
- Tiếp tục bài học ở vị trí đã lưu.

### B. Video Player Engine
- Phát, dừng và tua video.
- Phát câu hiện tại.
- Câu trước và câu tiếp theo.
- Lặp một câu hoặc đoạn.
- Điều chỉnh tốc độ phát được trình phát hỗ trợ.
- Đồng bộ thời điểm video với transcript.
- Duy trì trạng thái khi chuyển giữa các tab.
- Xử lý video không tải được hoặc không cho phép nhúng.

### C. Interactive Transcript
- Hiển thị phụ đề tiếng Anh và tiếng Việt.
- Highlight câu đang phát và tự động cuộn.
- Bấm vào câu để tua tới thời điểm tương ứng.
- Bấm vào từ hoặc chọn cụm từ để tra cứu.
- Hiển thị IPA, nghĩa, phát âm và ví dụ nếu dữ liệu có sẵn.
- Lưu từ vựng vào hệ thống flashcard hiện tại.
- Ngăn lưu trùng từ.
- Có dữ liệu tra từ offline dự phòng.
- Cho phép bật/tắt bản dịch.

### D. Shadowing
- Chế độ luyện từng câu và luyện liên tục.
- Nghe câu mẫu, ghi âm tối đa 30 giây và nghe lại.
- Sử dụng MediaRecorder và SpeechRecognition khi trình duyệt hỗ trợ.
- So sánh văn bản nhận dạng với câu gốc để đưa ra phản hồi tham khảo.
- Không gọi độ khớp văn bản là điểm phát âm chuẩn xác.
- Xử lý từ chối microphone, trình duyệt không hỗ trợ và nhận dạng thất bại.
- Cho phép tự đánh giá hoặc nhập câu thủ công nếu không thể nhận dạng giọng nói.

### E. Dictation
- Phát câu gốc và ẩn nội dung cần luyện.
- Cho phép nhập lại câu đã nghe.
- Chuẩn hóa chữ hoa/thường, khoảng trắng và dấu câu theo quy tắc rõ ràng.
- So sánh câu trả lời với câu gốc.
- Highlight từ hoặc ký tự đúng sai.
- Tính độ chính xác theo thuật toán có thể giải thích.
- Hiển thị đáp án, nghe lại, làm lại và chuyển câu.
- Hỗ trợ phím tắt không xung đột với ô nhập liệu.

### F. Fill in the Blanks
- Tạo bài điền từ từ dữ liệu transcript.
- Chọn từ bị ẩn dựa trên trình độ hoặc danh sách do giảng viên cung cấp.
- Kiểm tra đáp án và cung cấp gợi ý.
- Giữ nguyên đáp án khi render lại cùng một bài.
- Cho phép làm lại, bỏ qua và chuyển câu.
- Lưu điểm, số lần thử và trạng thái hoàn thành.

### G. AI Conversation
- Trò chuyện bằng văn bản hoặc giọng nói theo chủ đề video.
- Câu hỏi liên quan tới nội dung bài học.
- Gợi ý từ vựng và câu trả lời.
- Phản hồi về câu trả lời của sinh viên.
- Mặc định sử dụng Mock AI với các kịch bản dữ liệu mẫu.
- Ghi nhãn rõ ràng khi AI đang được mô phỏng.
- Nếu tích hợp AI thật, sử dụng adapter phù hợp và không để API key trong frontend.
- Có chế độ nhập văn bản khi microphone hoặc dịch vụ AI không khả dụng.

### H. Learning Progress
- Lưu vị trí video gần nhất.
- Lưu câu đã học và trạng thái theo từng chế độ.
- Lưu điểm, số lần luyện và từ đã ghi nhớ.
- Tính phần trăm hoàn thành từ số câu đã hoàn thành hợp lệ, không cộng trùng.
- Khôi phục dữ liệu sau khi reload.
- Tách dữ liệu tiến độ theo từng sinh viên.
- Đồng bộ với Dashboard, Flashcard và progressLogs hiện có.

## 7. Yêu cầu UI/UX

Tham khảo trải nghiệm Studee nhưng sử dụng nhận diện và Design System của LinguaFlow.

Desktop: trình phát video bên trái, khu vực luyện tập bên phải.

Mobile: video phía trên, khu vực luyện tập phía dưới.

Đảm bảo giao diện gọn gàng, responsive, semantic HTML, điều hướng bàn phím và trạng thái loading, empty, error, success, disabled.

Không tạo nút giả hoặc kết quả giả được trình bày như chức năng thật.

## 8. Yêu cầu kiến trúc

Sử dụng dữ liệu transcript có ID ổn định, thời gian bắt đầu/kết thúc, nội dung tiếng Anh, bản dịch, từ vựng và bài tập liên quan.

Tạo một nguồn trạng thái chung cho player, video hiện tại, câu hiện tại và chế độ học.

Tách logic theo module khi phù hợp:
- video-player.js
- transcript.js
- vocabulary.js
- shadowing.js
- dictation.js
- fill-in-blank.js
- conversation.js
- learning-progress.js

Đây là cấu trúc đề xuất. Ưu tiên tái sử dụng module và quy ước đặt tên sẵn có.

Ưu tiên mở rộng student-listening.html và các thực thể listeningLessons, flashcards, progressLogs hiện tại. Không tự ý tăng số màn hình bắt buộc hoặc thay đổi schema toàn hệ thống. Nếu cần bổ sung trang hoặc dữ liệu, giải thích lý do và cập nhật tài liệu.

## 9. Chia giai đoạn thực hiện

P0 — Research & Audit:
Khảo sát sản phẩm mẫu, kiểm tra repository, thiết kế luồng nghiệp vụ, data model, kiến trúc, rủi ro và tiêu chí nghiệm thu.

P1 — Video Foundation:
Thư viện video, trình phát, transcript đồng bộ và chuyển câu.

P2 — Vocabulary:
Tra từ, phát âm, dịch nghĩa, lưu flashcard.

P3 — Interactive Exercises:
Chính tả, điền từ, kiểm tra đáp án và lưu kết quả.

P4 — Shadowing:
Thu âm, nghe lại, nhận dạng và đánh giá tham khảo.

P5 — Conversation:
Mock AI, hội thoại theo lượt, phản hồi và fallback.

P6 — Integration:
Dashboard, tiến độ học, responsive, accessibility, kiểm thử và tài liệu.

Mỗi giai đoạn phải có đầu ra rõ ràng và có thể kiểm thử độc lập. Chỉ thực hiện giai đoạn được giao, không triển khai tất cả đồng thời.

## 10. Kiểm thử thực tế

Sau mỗi giai đoạn:

- Khởi chạy dự án bằng lệnh phù hợp.
- Kiểm thử các luồng chính trên trình duyệt nếu có công cụ.
- Kiểm tra console và lỗi tải dữ liệu.
- Kiểm tra lưu và khôi phục tiến độ.
- Kiểm tra chuyển tab không mất dữ liệu.
- Kiểm tra lỗi mạng, dữ liệu rỗng và URL không hợp lệ.
- Kiểm tra responsive tại 1440px, 768px và 390px.
- Ghi lại kiểm thử đã chạy, kết quả và phần chưa xác minh.

Không kết luận tất cả đã hoạt động nếu chỉ kiểm tra mã nguồn mà chưa chạy thử.

## 11. Quy tắc quản lý dự án

- Sử dụng main / dev / feature/...
- Commit theo Conventional Commit.
- Không force push hoặc tự ý merge vào main.
- Ghi đầy đủ prompt được giao vào docs/prompts-log.md.
- Cập nhật docs/ai-usage-report.md.
- Ghi tài liệu phân tích vào docs/features/video-learning.md.
- Ghi tiến độ từng giai đoạn vào docs/features/video-learning-progress.md.
- Giải thích logic quan trọng bằng tiếng Việt đơn giản.
- Đảm bảo sinh viên có thể hiểu và sửa code trong 5–10 phút khi bảo vệ.

## 12. Tối ưu hạn mức AI

- Không đọc lại toàn bộ repository nếu không cần thiết.
- Không nghiên cứu lại các nguồn đã được ghi nhận và còn phù hợp.
- Chỉ đọc các file liên quan đến giai đoạn hiện tại.
- Không tạo lại component hoặc logic đã tồn tại.
- Tìm kiếm nguồn kỹ thuật có trọng tâm.
- Không in toàn bộ mã nguồn ra cuộc trò chuyện; sửa trực tiếp các file.
- Chạy kiểm thử có phạm vi trước, sau đó mới chạy kiểm thử tích hợp khi cần.
- Nếu gặp lỗi lặp lại, phân tích nguyên nhân trước khi tiếp tục.
- Báo cáo ngắn gọn nhưng đầy đủ bằng chứng.

## 13. Nhiệm vụ bắt đầu ngay

Thực hiện P0 — Research & Audit.

Tự khảo sát Studee nếu có quyền và công cụ phù hợp. Phân tích các ảnh đính kèm, kiểm tra repository và nghiên cứu giải pháp kỹ thuật cần thiết.

Tạo tài liệu phân tích, danh sách hành vi chức năng, data model dự kiến, kế hoạch triển khai và tiêu chí nghiệm thu P1–P6.

Chưa sửa mã nguồn chức năng trong P0.

Khi hoàn thành, báo cáo:
1. Những hành vi đã xác minh.
2. Những hành vi chưa thể xác minh.
3. Các module hiện có có thể tái sử dụng.
4. Giải pháp kỹ thuật được chọn và lý do.
5. Rủi ro, giới hạn và phương án dự phòng.
6. Danh sách file tài liệu đã tạo.
7. Giai đoạn tiếp theo nên triển khai.

Bắt đầu làm việc trực tiếp trên repository, không chỉ trả lời lý thuyết trong chat.

</details>

## 015 — Triển khai P1 video

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Prompt gốc “Đọc AGENTS.md và tài liệu video-learning. Triển khai P1: thư viện video, player, đồng bộ transcript, chuyển câu và lặp câu. Tái sử dụng code hiện có. Chạy kiểm thử, cập nhật nhật ký và báo cáo kết quả.”
- AI bổ sung thư viện theo kênh/đã lưu/đang học, nhập phụ đề có kiểm tra, giữ ID câu, chuyển câu, tốc độ YouTube và tự cuộn. Sửa nguồn MP4 mẫu thành Blob để hỗ trợ tua trên máy chủ đơn giản.
- Kết quả 34/34 test, kiểm thử giao diện Playwright đạt lưu/reload, next/loop, import VTT, giữ ID, lỗi import và ba viewport. Nhóm cần thử lại YouTube thực và thiết bị di động.

## 016 — Triển khai P2

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Prompt gốc “Triển khai P2 theo tài liệu đã duyệt. Tích hợp tra từ, phát âm, nghĩa tiếng Việt và lưu flashcard. Không sửa các module không liên quan. Kiểm thử và cập nhật nhật ký.”
- AI thêm video-vocabulary.js và nối vào video.js, tái sử dụng từ điển, speech và flashcard. Kiểm thử hồi quy 34/34, Playwright đạt lưu/reload, dedup, lỗi mạng và hai tài khoản.
- Nhóm cần nghe đánh giá giọng đọc thực tế trên thiết bị.

## 017 — Tiếp tục dựng website và dùng ChatGPT

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Ý chính prompt gốc: tiếp tục dựng website, có thể dùng ChatGPT trên Cốc Cốc để viết và tải mã, mô tả rõ tính năng Studee cho chatbot.
- AI hoàn tất kiểm thử P2 và giao yêu cầu module bài tập độc lập cùng mô tả hành vi. Bản mô tả trong docs/features/chatgpt-video-build-brief.md.
- Kết quả từ chatbot cần được rà soát và thử trước khi tích hợp.

## 018 — Model và trình tự build

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Prompt gốc “và báo chatbot đó hướng dẫn build theo trình tự bài tập, chọn đúng model ai trước khi gửi promt”.
- AI chọn GPT-6.2 Chuyên sâu, bổ sung yêu cầu hướng dẫn thứ tự P0–P6, đầu vào/validation/kết quả/lưu/kiểm thử.
- Nhóm đối chiếu kế hoạch với rubric CSE122.

## 019 — Sửa prompt bị lỗi

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Prompt gốc “promt gửi đang bị lỗi”.
- Công cụ nhập làm mất dấu và gửi sớm dòng đầu. AI thay nháp bằng yêu cầu hoàn chỉnh tiếng Anh, kiểm tra đầy đủ phần cuối trong ô nhập, xác nhận GPT-6.2 Chuyên sâu rồi gửi. Yêu cầu ChatGPT phản hồi bằng tiếng Việt.
- Nhóm có thể đối chiếu yêu cầu đã gửi trong hội thoại ChatGPT.

- Kết quả cuối mục 019: prompt sửa đã gửi, sau đó phiên ChatGPT hết hạn. Chưa nhận/tải được gói mã. Phần P2 đã kiểm thử tại dự án cục bộ.

## 020 — Nhận mã ChatGPT và tích hợp P3

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Prompt gốc “Tôi đã đăng nhập lại ChatGPT trên Cốc Cốc. Tiếp tục kiểm tra phản hồi, tải gói mã về, rà soát và tích hợp vào LinguaFlow theo đúng trình tự đã thống nhất. Nhớ kiểm thử và cập nhật nhật ký.”
- AI tải ZIP qua Cốc Cốc, rà soát module và ba file gốc, chạy 39 test trước tích hợp. Bổ sung controller bài tập chính tả/điền từ và lưu theo câu/chế độ/sinh viên. Sửa trạng thái hàng đợi lưu nháp, thêm giới hạn từ đầu vào.
- Node đạt 74/74, Playwright P3 và hồi quy P2 đạt. Checklist Mốc 1 đạt. Chi tiết kiểm thử/giới hạn trong docs/features/video-learning-progress.md.
- Nhóm kiểm tra thêm YouTube thật, điện thoại, ngưỡng đạt câu trước nghiệm thu. Mã AI và phần tích hợp đều cần thành viên đọc và giải thích khi bảo vệ.

## 021 — YouTube P3 thật, Studee và phối hợp ChatGPT

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Ý chính prompt gốc: thử P3 YouTube trên Cốc Cốc, chính tả/điền từ/đổi chế độ/reload, sửa lỗi và ghi log; vào Studee xem video đang dùng; ưu tiên ChatGPT trên Cốc Cốc viết mã và nhận hướng dẫn skill, trao đổi hướng tiếp theo rồi tự thực hiện trong phạm vi được giao.
- AI đã kiểm thử P3 YouTube thật và xác nhận hai điểm 100% sau reload. Studee báo lỗi dữ liệu và hết thời gian kết nối. ChatGPT nhận hướng dẫn và kết quả kiểm thử, đề xuất P3.1 rồi sinh gói helper có test.
- Codex tái hiện lỗi Retry, rà soát helper, sửa việc merge đáp án cloze, bổ sung attemptIds và hàng đợi thử lưu lại, đọc tương thích dữ liệu cũ. Node 101/101 đạt, Playwright P3.1/P3/P2 đạt.
- Phần cần nhóm xác minh: danh mục Studee khi mạng phục hồi, trải nghiệm điện thoại vật lý, chính sách nội dung khi đổi transcript. Hướng P4.1 đã được trao đổi, chưa tích hợp trong lượt này.

## 022 — P4.1 nghe mẫu và thu âm từng câu

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Ý chính prompt gốc: tiếp tục P4.1 nghe câu mẫu, ghi âm tối đa 30 giây và nghe lại; ưu tiên ChatGPT trên Cốc Cốc viết mã rồi Codex review/tích hợp/test. Mọi lần giao code đều yêu cầu chatbot viết nhiệm vụ tiếp theo cho Codex.
- Đã giao ChatGPT GPT-6.2 Chuyên sâu gói recorder thuần, test, README và NEXT-TASK.md. Prompt đã được kiểm tra đầy đủ trước gửi. Kết quả cuối sẽ cập nhật trong tài liệu tiến độ.

## 023 — Mở rộng toàn website theo lát cắt

- Thời điểm ghi nhận 02/12/2026 (UTC+07).
- Prompt gốc “bây giờ hãy vào [study](https://www.studee.edu.vn/) để dựng lại toàn bộ web đó từ trên xuống dưới. Hãy dựng dần dần từng chút một, xây dựng prompt chi tiết cho chatbot AI viết.”
- AI kiểm tra trang Studee qua Cốc Cốc và công cụ web, lập bản đồ source-to-local và bộ prompt từng lát cắt trong docs/features/studee-rollout. Giao diện và học liệu triển khai dùng nhận diện LinguaFlow.
- Cốc Cốc hiện lỗi kết nối Studee; nội dung công khai đọc được qua web và các luồng học xác minh trước được ghi rõ. Phần chưa kiểm chứng trực tiếp cần được quan sát khi nguồn phục hồi.

## 024 — Suy luận luồng Studee và nguồn YouTube

- STT: 024. Thời điểm ghi nhận: 02/12/2026 23:16:58 +0700 (không khẳng định giờ gửi prompt).
- Mốc/file: `docs/research/youtube-source-check.json`, P4.1 video, trang video.
- Ý chính prompt gốc: suy luận ngược logic Studee; mở các liên kết YouTube mà trang dùng và thêm vào LinguaFlow.
- AI đã sinh/thực hiện: Studee timeout trong Cốc Cốc. Đối chiếu các tiêu đề từng quan sát và xác minh 14 liên kết với YouTube oEmbed; tải gói P4.1 từ ChatGPT, tích hợp engine Shadowing và chạy 164/164 unit test. Chưa thêm toàn bộ URL vào UI, chưa xác minh đây là danh mục đầy đủ; kiểm thử mic thật còn chờ.
- Nhóm tự kiểm chứng/chỉnh sửa: đối chiếu lại danh mục Studee khi truy cập được, quyền nhúng, nội dung transcript được phép dùng và trải nghiệm mic.

## 025 — Đọc hội thoại FreeLLMAPI và mở VS Code

- STT: 025. Thời điểm ghi nhận: 02/12/2026 23:16:58 +0700 (không khẳng định giờ gửi prompt).
- Ý chính prompt gốc: đọc `https://chatgpt.com/c/6b103820-706c-83ec-8ee8-cf0395f5fbe6` trên Cốc Cốc rồi mở VS Code tiếp tục LinguaFlow.
- AI đã sinh/thực hiện: đọc hội thoại, xác định mô tả lỗi 401 trước đây, mở đúng repo trong VS Code.
- Nhóm tự kiểm chứng/chỉnh sửa: xác nhận cửa sổ VS Code và tác vụ tiếp theo phù hợp phân công.

## 026 — Cài model FreeLLMAPI trước

- STT: 026. Thời điểm ghi nhận: 02/12/2026 23:16:58 +0700 (không khẳng định giờ gửi prompt).
- Ý chính prompt gốc: đọc cùng hội thoại, mở VS Code và cài model FreeLLMAPI để phát triển website.
- AI đã sinh/thực hiện: kiểm tra gateway 31415, cài Kilo Code 7.8.40, kết nối custom provider `FreeLLMAPI`, chỉ thêm model `auto` đã thử; không cài toàn bộ 338 mục chưa xác minh.
- Nhóm tự kiểm chứng/chỉnh sửa: thử từng model cụ thể và quota trước khi giao code quan trọng.

## 027 — Vì sao bị lỗi

- STT: 027. Thời điểm ghi nhận: 02/12/2026 23:16:58 +0700 (không khẳng định giờ gửi prompt).
- Prompt gốc: “tại sao lại lỗi”.
- AI đã sinh/thực hiện: kiểm tra hội thoại và cấu hình hiện tại. Lỗi Codex 401 trước đây phù hợp với việc chuyển provider sai. Lỗi Kilo 401 mới tái hiện do phiên chọn `auto` của `openai-compatible` cũ; chọn `auto — FreeLLMAPI` thì đọc/ghi tệp thử thành công.
- Nhóm tự kiểm chứng/chỉnh sửa: không suy ra lỗi Codex hiện tại còn tồn tại; nếu tái hiện cần lấy thông báo và cấu hình thời điểm đó, không chia sẻ khóa.

## 028 — Thực hiện prompt multi-AI đã dán

- STT: 028. Thời điểm ghi nhận: 02/12/2026 23:16:58 +0700.
- Mốc/file: `docs/ai-development/`, cấu hình Kilo trong VS Code, `docs/ai-usage-report.md`.
- Prompt gốc: “thực hiện promt trên”; tài liệu đính kèm mang tiêu đề “XÂY DỰNG MÔI TRƯỜNG MULTI-AI DEVELOPMENT CHO LINGUAFLOW”, yêu cầu bảo vệ Codex, kiểm tra/cài FreeLLMAPI và Kilo, thử model, bàn giao và test.
- AI đã sinh/thực hiện: xác minh Codex config checksum trước/sau không đổi; FreeLLMAPI 0.16.57 DMG khớp GitHub digest, chép vào Applications; gateway chạy trên localhost; Kilo cài, kết nối và hoàn thành đọc/ghi nhỏ qua `auto`; lập tài liệu môi trường/model/hàng đợi; npm test 164/164. `codesign` báo chữ ký app DMG không hợp lệ, chưa khởi động lại app từ Applications. Chưa xác minh tất cả provider/model, streaming API độc lập hoặc chạy tác vụ code lớn.
- Nhóm tự kiểm chứng/chỉnh sửa: xác minh chữ ký/khởi động app sau phiên hiện tại, chọn đúng provider, cung cấp key cho provider ngoài nếu muốn và chấp nhận điều khoản riêng; kiểm tra code do Kilo sinh trước tích hợp.

## 029 — Prompt trung gian giao Kilo cải thiện thời lượng video

- STT: 029. Thời điểm ghi nhận: 02/12/2026 23:22:58 +0700 (không khẳng định giờ gửi prompt).
- Mốc/file: `js/domain/video-time.js`, `js/learning/video.js`, `tests/video-time.test.mjs`; `docs/ai-development/`.
- Ý chính prompt trung gian do AI soạn và gửi Kilo: đọc `AGENTS.md`, file thư viện video và `package.json`; tạo helper định dạng thời lượng `m:ss`/`h:mm:ss`, dùng trên thẻ video, thêm test biên; chỉ sửa ba file, chạy test, không commit và nêu nhiệm vụ Codex tiếp theo. Đây là prompt bàn giao phục vụ yêu cầu multi-AI của người dùng, không phải nguyên văn yêu cầu mới của người dùng.
- AI đã sinh/thực hiện: Kilo qua `auto — FreeLLMAPI` đọc, sửa code, tạo test và chạy `npm test` 165/165. Codex review thấy `Infinity` chưa được xử lý và test dùng `process.exit`; đã sửa, chạy lại `npm test` 166/166, fail 0. Tạo `docs/ai-development/TEST-REPORT.md` và `HANDOFF.md`, cập nhật registry và README. Không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: xem trực tiếp thẻ video trong Cốc Cốc, thử đầu vào dữ liệu video thực tế, giải thích helper/test khi bảo vệ; chưa xác minh mic thật hoặc mọi model của FreeLLMAPI. Trang Analytics của gateway hiện chưa có dữ liệu nên chưa xác định provider/model nền hay hạn mức miễn phí của tuyến `auto`.

## 030 — Hỏi tình trạng cài AI FreeLLMAPI vào VS Code

- STT: 030. Thời điểm ghi nhận: 02/12/2026 23:26:22 +0700 (thời điểm kiểm tra, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `docs/ai-development/MODEL-REGISTRY.md`, cấu hình Kilo Code trong VS Code.
- Prompt gốc: “đã cài hết các ai trong freellmapi vào vscode chưa”.
- AI đã làm: đọc lại quy tắc và model registry, kiểm tra danh sách extension VS Code hiện tại; xác nhận Kilo Code 7.8.40 có mặt, cùng Claude Code và Antigravity. Theo kiểm thử đã ghi, Kilo chỉ kết nối và thử model `auto` của FreeLLMAPI; 338 mục Fetch models chưa được cài/chọn/kiểm thử từng model, provider/model nền của `auto` chưa xác định.
- Nhóm tự kiểm chứng/chỉnh sửa: chọn các model cụ thể sau khi xác minh key, hạn mức, điều khoản và khả năng tool calling; không coi danh sách Fetch models là danh sách model chạy được. Không có thay đổi mã nguồn hay cấu hình AI trong lượt hỏi này.

## 031 — Kết nối model mạnh và giao việc trong VS Code

- STT: 031. Thời điểm ghi nhận: 03/12/2026 05:38:10 +0700 (thời điểm ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: cấu hình Kilo Code `~/.config/kilo/kilo.jsonc`, `docs/ai-development/`.
- Prompt gốc: “kết nối tất cả các model mạnh nhất, xịn nhất để cũng xây dựng website linguaflow cho tôi; bạn sẽ là người giao việc cho các ai đó trong vscode”.
- AI đã làm: đối chiếu tài liệu chính thức, kiểm tra gateway và Analytics: 14 lượt `kilo-auto/free` thành công từ Kilo. Kiểm tra danh mục tool calling và thông tin provider của Nemotron 3 Ultra 550B (Kilo), Qwen3.5 397B, Qwen3.8 27B, GPT-OSS 120B (OVH). Sao lưu `kilo.jsonc`, thêm bốn model này vào custom provider FreeLLMAPI và đổi mặc định Kilo sang `freellmapi/auto`; cấu hình Codex giữ nguyên. Chưa xác nhận bốn model mới phản hồi/tool calling khi chạy từ VS Code, chưa giao tác vụ code mới cho chúng.
- Nhóm tự kiểm chứng/chỉnh sửa: mỗi model cần kiểm thử riêng trước khi giao code; các provider Google/Groq/OpenRouter/NVIDIA/Mistral hiện thiếu khóa riêng. Không coi có mặt trong catalog là đã được xác minh hoặc miễn phí vô hạn. Tránh đưa dữ liệu sinh viên/audio vào model bên ngoài.

## 032 — Tiếp tục cài model

- STT: 032. Thời điểm ghi nhận: 03/12/2026 05:38:10 +0700 (thời điểm ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: cấu hình Kilo Code, registry model, tài liệu bàn giao.
- Prompt gốc: “tiếp tục cài”.
- AI đã làm: xác minh cấu hình Kilo trên đĩa là JSON hợp lệ, mặc định `freellmapi/auto` với năm lựa chọn (`auto` và bốn model cụ thể), FreeLLMAPI vẫn lắng nghe `127.0.0.1:31415`; SHA-256 cấu hình Codex vẫn giữ nguyên. Sao lưu rồi bỏ provider `openai-compatible` cũ từng trả 401. Playground thử Nemotron 3 Ultra, Qwen3.8 27B và tuyến `auto`: cả ba yêu cầu đều thất bại do timeout tới upstream; hai model OVH còn lại chưa thử độc lập. HTTPS trực tiếp tới Kilo/OVH/GitHub cũng timeout, Google trả 200, nên chưa kết luận dịch vụ hỏng toàn cục. Lọc danh mục `Công cụ`: 12 model đều qua Kilo (4) hoặc OVH (8), không tìm thấy nguồn keyless hỗ trợ tool khác để thay thế lúc này. Đã cập nhật registry, test report, handoff và hàng đợi. Chưa có code mới, commit/PR hay tác vụ Kilo mới được giao trong lượt này.
- Nhóm tự kiểm chứng/chỉnh sửa: khi kết nối nhà cung cấp hồi phục, mở phiên Kilo mới, xác nhận model picker thuộc `freellmapi` rồi thử chat/tool/đọc-ghi-test trước khi giao nhiệm vụ lớn. Phiên nháp VS Code cũ vẫn hiện `openai-compatible`, chưa xác minh reload thành công. Khóa provider ngoài cần tài khoản người dùng nếu muốn kết nối.

## 033 — Prompt trung gian thử model trong FreeLLMAPI Playground

- STT: 033. Thời điểm ghi nhận: 03/12/2026 05:45:47 +0700 (thời điểm ghi nhận, không khẳng định thời điểm từng lần gửi).
- Mốc/file liên quan: FreeLLMAPI Playground; `docs/ai-development/MODEL-REGISTRY.md`, `TEST-REPORT.md`.
- Prompt do AI soạn, không phải prompt gốc của người dùng: “Trả lời đúng một từ: OK”; gửi riêng cho `nemotron-3-ultra-550b`, `qwen3.8-27b` và `auto` để thử kết nối, không kèm dữ liệu repo/người học.
- AI đã làm: quan sát kết quả trực tiếp trên Playground. Nemotron timeout qua Kilo, Qwen3.8 timeout qua OVH, `auto` timeout qua AI Horde/Kilo/OVH. Ghi nhận lỗi đúng như UI và ngừng giao tác vụ code mới cho các tuyến đang lỗi. Không có output model để tích hợp.
- Nhóm tự kiểm chứng/chỉnh sửa: thử lại khi upstream hoạt động, kiểm tra chat/tool và giới hạn sử dụng trước khi nhận code. Chưa có phần sinh viên tự sửa hoặc xác nhận các model mới hoạt động.

## 034 — Tóm tắt việc cài FreeLLMAPI

- STT: 034. Thời điểm ghi nhận: 03/12/2026 06:59:59 +0700 (thời điểm ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `docs/ai-development/README.md`, `MODEL-REGISTRY.md`, `TEST-REPORT.md`.
- Prompt gốc: “tóm tắt việc cài freellmapi”.
- AI đã làm: đọc lại tài liệu và nhật ký hiện có, tóm tắt bản FreeLLMAPI Desktop 0.16.57, gateway localhost, kết nối Kilo Code, năm model được cấu hình, kiểm thử thành công trước đó qua `auto` và lỗi timeout của lượt thử mới. Không cài thêm phần mềm, không thay đổi cấu hình hoặc mã nguồn trong lượt này.
- Nhóm tự kiểm chứng/chỉnh sửa: xác minh chữ ký ứng dụng và phiên Kilo mới, thử lại đường mạng/model trước khi giao code; không coi các model trong danh mục là đã hoạt động.

## 035 — Ổn định FreeLLMAPI và tiếp tục phát triển LinguaFlow

- STT: 035. Thời điểm ghi nhận: 03/12/2026 07:05:14 +0700 (thời điểm ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: tệp đính kèm “NHIỆM VỤ — ỔN ĐỊNH FREELLMAPI VÀ TIẾP TỤC PHÁT TRIỂN LINGUAFLOW”; `docs/ai-development/`, `scripts/benchmark-freellmapi.mjs`, P4.2 video Shadowing.
- Ý chính prompt gốc (không chép toàn văn tệp): xác minh app/chữ ký và nguồn tải; chẩn đoán timeout, đối chiếu 14 lượt thành công; tạo benchmark T01–T12 và phân loại model; chỉ dùng model đã kiểm chứng; tiếp tục phát triển LinguaFlow bằng Codex nếu chưa có model READY-CODING; cập nhật tài liệu, kiểm thử, bảo toàn dữ liệu và cấu hình Codex.
- AI đã làm: xác minh PID/đường dẫn DMG, phiên bản arm64, checksum DMG khớp release, chữ ký hai bản app đều invalid; gateway localhost HTTP 200, `/v1/models` không khóa trả 401; log cho thấy timeout/ENOTFOUND tới Kilo/OVH/AI Horde. Đọc 14 dòng thành công lịch sử qua `kilo-auto/free` với latency/token nhưng không xác định model nền hoặc ánh xạ từng tool call. Tạo script benchmark T01–T05/T07, đánh dấu T06/T08–T12 chưa chạy; không gửi request có khóa vì chữ ký chưa đạt. Tạo SETUP-STATUS và BENCHMARK-REPORT, cập nhật registry/handoff/queue. Codex triển khai P4.2 đối chiếu bản chép lời thủ công trên Shadowing, 4 test mới; toàn bộ `npm test` 170/170. Không chạy bản Applications, không đổi Codex config (SHA-256 giữ nguyên), không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: xác minh bản phát hành có chữ ký/notarization hợp lệ hoặc nguồn build đáng tin trước khi gửi mã qua gateway; kiểm tra đường mạng/DNS, benchmark lặp lại trong quota và thử Kilo file/tool. Nghiệm thu UI/microphone P4.1–P4.2 trên trình duyệt thật. Chưa có model READY-CODING hoặc fallback chain coding.

## 036 — Tiếp tục nhiệm vụ ổn định và kiểm thử P4.2

- STT: 036. Thời điểm ghi nhận: 03/12/2026 07:09:19 +0700 (thời điểm ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: P4.2 Shadowing, `docs/features/video-learning-progress.md`, `docs/ai-development/HANDOFF.md`, benchmark FreeLLMAPI.
- Prompt gốc: “tiếp tục nhiệm vụ”.
- AI đã làm: chạy server localhost 5179 và kiểm thử P4.2 trên trình duyệt in-app với tài khoản sinh viên/bài `Campus study routine`; câu thiếu một từ báo 6/7 và 86%, đổi câu xóa phản hồi, reload không giữ bản chép lời và nút đối chiếu bị khóa, không có lỗi console. Dừng server test. Không chạy benchmark có khóa hoặc gửi mã qua FreeLLMAPI do chữ ký app còn invalid; không đổi cấu hình Codex, không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: nghiệm thu microphone/audio thật và màn hình di động; tìm bản app có chữ ký được xác minh hoặc build server từ nguồn chính thức đã kiểm tra trước khi chạy benchmark Kilo.

## 037 — Hỏi model AI hỗ trợ code đã cài chưa

- STT: 037. Thời điểm ghi nhận: 03/12/2026 07:15:40 +0700 (thời điểm ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: cấu hình Kilo `~/.config/kilo/kilo.jsonc`, `docs/ai-development/BENCHMARK-REPORT.md`.
- Prompt gốc: “đã cài được các model ai hỗ trợ code website linguaflow cho tôi chưa”.
- AI đã làm: đọc lại cấu hình đang có (`auto` và 4 model ứng viên qua FreeLLMAPI) cùng kết quả benchmark; trả lời tách bạch đã cấu hình trong VS Code với đã kiểm chứng làm coding agent. Không cài thêm model, không gửi mã nguồn qua gateway, không sửa code.
- Nhóm tự kiểm chứng/chỉnh sửa: chờ bản app xác minh chữ ký và đường mạng ổn định, sau đó benchmark chat/tool/sửa file/test trước khi giao code; hiện chưa có model READY-CODING được xác minh.

## 038 — Kiểm tra và khắc phục lỗi các model khác

- STT: 038. Thời điểm ghi nhận: 03/12/2026 07:25:48 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: FreeLLMAPI 0.16.57, cấu hình Kilo, `docs/ai-development/MODEL-REGISTRY.md`, `BENCHMARK-REPORT.md`, `SETUP-STATUS.md`.
- Prompt gốc: “không thể kiểm tra lỗi và khắc phục các mô hình khác à”.
- AI đã làm: kiểm tra proxy, DNS và HTTPS trực tiếp tới Kilo/OVH/AI Horde; các kết nối đã hoạt động lại mà không thay đổi cấu hình mạng, nên chưa xác định nguyên nhân gốc của timeout cũ. Tải ZIP arm64 từ release chính thức, SHA-256 khớp thông báo phát hành nhưng app trích xuất vẫn báo `invalid signature`; không cài/chạy ZIP. Trên Playground, bốn model cấu hình đều trả `OK` một lần qua Kilo/OVH. Cập nhật registry và benchmark với mức xác minh đúng là chat thử, chưa READY-CODING. Không gửi mã nguồn hay dữ liệu người học qua gateway, không sửa cấu hình Codex, không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: cần bản app xác minh chữ ký hoặc nguồn chạy đáng tin, thử chat lặp lại, streaming, JSON, tool và một thay đổi code nhỏ trong Kilo trước khi giao công việc repo; xác minh phiên Kilo mới nạp đúng provider.

## 039 — Prompt trung gian thử bốn model

- STT: 039. Thời điểm ghi nhận: 03/12/2026 07:25:48 +0700 (giờ ghi nhận, không khẳng định giờ gửi từng lần).
- Mốc/file liên quan: FreeLLMAPI Playground; bốn model trong `docs/ai-development/MODEL-REGISTRY.md`.
- Prompt do AI soạn, không phải prompt gốc của người dùng: “Reply with exactly OK.”; gửi riêng cho `qwen3.5-397b`, `nemotron-3-ultra-550b`, `gpt-oss-120b`, `qwen3.8-27b` để thử chat cơ bản, không kèm thông tin dự án.
- AI đã làm: quan sát cả bốn phản hồi `OK`; log gateway ghi một request thành công cho từng model với thời gian xử lý 3.912, 1.501, 1.733 và 1.160 giây tương ứng. Đây là phản hồi thử, không có code để tích hợp.
- Nhóm tự kiểm chứng/chỉnh sửa: kiểm tra độ ổn định theo thời gian và khả năng dùng công cụ/sửa code sau khi xác minh môi trường chạy; chưa có phần sinh viên tự sửa hoặc nghiệm thu model cho coding.

## 040 — Thu gọn bảng kế hoạch hoạt động trong Google Docs

- STT 040. Thời điểm ghi nhận 03/12/2026 09:53:47 +0700 (Asia/Ho_Chi_Minh).
- Phạm vi là tài liệu Google Docs do người dùng liên kết, ngoài các mốc LinguaFlow.
- Ý chính của người dùng: Mở tài liệu trên Cốc Cốc, căn các hàng bảng gần nhau và giữ nguyên nội dung.
- AI đã mở liên kết bằng Cốc Cốc và chỉnh trực tiếp bảng 5 hàng qua Google Docs. Hạ chiều cao tối thiểu, thu khoảng cách đoạn và căn các phần hoạt động tương ứng giữa các cột. Đối chiếu nội dung từng ô và phần ngoài bảng trước/sau cho kết quả giống nhau. Đã xem bố cục PDF trước/sau, từ 9 xuống 7 trang A4.
- Người dùng có thể kiểm tra lại khoảng trống dành cho ghi chú ở hàng cuối theo nhu cầu sử dụng thực tế.

## 041 — Khôi phục bố cục gốc và thu khoảng trắng thừa

- STT 041. Thời điểm ghi nhận 03/12/2026 10:28:26 +0700 (Asia/Ho_Chi_Minh).
- Phạm vi là bảng kế hoạch trong Google Docs ở mục 040, ngoài các mốc LinguaFlow.
- Prompt gốc: “sửa lại giúp tôi file giống như ban đầu
chỉ yêu cầu xoá bớt cách khoảng trắng đi. không làm lệch nội dung”
- AI đã làm: khôi phục toàn bộ khoảng cách đoạn và bố cục cột theo bản trước mục 040. Chỉ giảm chiều cao tối thiểu hàng tiêu đề từ 57 xuống 41 pt và hàng ghi chú từ 114,75 xuống 42 pt. Đối chiếu dữ liệu Google Docs xác nhận phần thân tài liệu giống bản gốc ngoài hai giá trị chiều cao. So sánh PDF xác nhận vị trí chữ trên các trang 1–8 như bản gốc, riêng hàng ghi chú từ trang 9 chuyển lên cuối trang 8.
- Người dùng có thể kiểm tra lại khoảng trống viết tay ở hàng ghi chú cuối.

## 042 — Bỏ khoảng trắng do hàng bảng nhảy trang

- STT 042. Thời điểm ghi nhận 03/12/2026 10:31:44 +0700 (Asia/Ho_Chi_Minh).
- Phạm vi là bảng kế hoạch trong Google Docs ở mục 041, ngoài các mốc LinguaFlow.
- Prompt gốc: “vẫn có các khoảng trắng ở đây”. Hai ảnh chỉ phần trắng giữa tiêu đề bảng và Hoạt động 1, giữa Hoạt động 1 và Hoạt động 2.
- AI đã làm: bỏ chiều cao tối thiểu cố định và đặt ba hàng Hoạt động 1–3 được tiếp tục qua ngắt trang. Xác minh trên PDF Hoạt động 1 bắt đầu ngay dưới tiêu đề ở trang 1, Hoạt động 2 bắt đầu ngay sau Hoạt động 1 ở trang 2, Hoạt động 3 bắt đầu ngay sau Hoạt động 2 ở trang 7. Bản in vẫn có 8 trang. Dữ liệu Google Docs xác nhận chỉ đổi thiết lập ba hàng, giữ nguyên văn bản và định dạng từng ô.
- Người dùng có thể đối chiếu hai vị trí trong ảnh khi xem lại tài liệu ở chế độ trang.

## 043 — Dùng model để xây tiếp website trong VS Code

- STT: 043. Thời điểm ghi nhận: 03/12/2026 10:55:27 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: S01 trang chủ; `js/modules/public-home.js`, `css/public-home.css`, `js/modules/guest.js`, `index.html`, `tests/public-home.test.mjs`; môi trường Kilo/FreeLLMAPI.
- Prompt gốc: “sử dụng các model để build website trong vscode đi”.
- AI đã làm: mở LinguaFlow trong cửa sổ VS Code riêng, kiểm tra Kilo Code và cấu hình global. Phiên Kilo cũ vẫn hiển thị `openai-compatible`; Playground trên localhost từ chối kết nối, `lsof` không có listener 31415. Không gửi yêu cầu code tới model FreeLLMAPI và không khởi chạy lại ứng dụng chữ ký không hợp lệ. Codex tự triển khai S01: bộ chọn A2–C1 cập nhật học liệu active/published từ db, 4 kiểu học, lộ trình, FAQ và CTA; liên kết trang khách hoạt động. Kiểm thử `npm test` 171/171; trình duyệt in-app xác nhận A2/B1/C1, FAQ và mở trang đăng ký. Chưa kiểm thử ba viewport hoặc Cốc Cốc; không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: kiểm tra bố cục trên điện thoại, đối chiếu câu chữ/học liệu, xác minh môi trường FreeLLMAPI trước khi giao mã nguồn cho Kilo và quay minh chứng OBS.

## 044 — Hỏi nguồn model ChatGPT trong VS Code

- STT: 044. Thời điểm ghi nhận: 03/12/2026 10:55:27 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: tiện ích Codex/ChatGPT và Kilo Code trong VS Code.
- Prompt gốc: “model chat gpt trong vscode là tk của tôi hay api của freellmapi”.
- AI đã làm: kiểm tra UI hai tiện ích và giải thích: Codex/ChatGPT dùng đăng nhập tài khoản ChatGPT khi được kết nối; Kilo Code được cấu hình riêng với FreeLLMAPI. Màn hình Codex trong cửa sổ LinguaFlow còn ở bước giới thiệu nên chưa xác nhận phiên đăng nhập của tiện ích đó. Không đổi tài khoản, khóa hoặc cấu hình.
- Nhóm tự kiểm chứng/chỉnh sửa: kiểm tra trạng thái đăng nhập Codex trực tiếp trong VS Code nếu muốn dùng tiện ích đó; không nhầm provider của Kilo với tài khoản ChatGPT.

## 045 — Tìm source public cho từng tính năng thay vì sao chép Studee

- STT: 045. Thời điểm ghi nhận: 04/12/2026 16:15:53 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: nghiên cứu tính năng học video, `docs/research/github-feature-candidates.md`, `docs/research/video-learning-sources.md`.
- Prompt gốc: “nếu khó để sao chép đuọc tính năng trong web studee có thể tìm riêng lẻ các source public trên github xem có không”.
- AI đã làm: kiểm tra code/tài liệu video hiện có và tìm repo GitHub theo từng mảnh: Hyperaudio Lite, subtitle.js, videojs/vtt.js, MDN Web Dictaphone, ts-fsrs. Đối chiếu README và giấy phép công khai, ghi quyết định/giới hạn tích hợp. Không tải/cài/sao chép mã các repo, không nhận là đã thử chức năng Studee hoặc trình duyệt trong lượt này.
- Nhóm tự kiểm chứng/chỉnh sửa: chọn nguồn theo lỗi/tính năng cụ thể, xác minh giấy phép tại phiên bản dùng, kiểm tra quyền nhúng video/transcript và chạy hồi quy trước khi tích hợp; chưa có phần sinh viên tự sửa hoặc nghiệm thu.

## 046 — Tích hợp vào web để trải nghiệm

- STT: 046. Thời điểm ghi nhận: 04/12/2026 16:20:24 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `pages/student-video.html` qua `js/learning/video.js`, `js/learning/video-transcript-search.js`, `css/video.css`, `tests/video-transcript-search.test.mjs`; nghiên cứu Hyperaudio Lite.
- Prompt gốc: “tích hợp vào web để tôi trải nghiệm thử”.
- AI đã làm: thêm tìm kiếm câu tiếng Anh/bản dịch ngay trong transcript, đánh dấu kết quả, chuyển câu trước/tiếp bằng nút hoặc Enter/Shift+Enter và tua player tới câu. Tự viết module ES6, không sao chép thư viện; giữ tra từ và luồng bài tập hiện có. `npm test` đạt 172/172, hai file JS qua `node --check`. Trình duyệt in-app xác nhận tìm “library”, chuyển tới câu 1 và video bắt đầu phát; từ không có kết quả hiện thông báo và vô hiệu hóa nút. Chưa thử Cốc Cốc/YouTube thật trong lượt này; không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: thử trên Cốc Cốc với bài YouTube do giảng viên công bố, kiểm tra mobile và quyền sử dụng transcript; chưa có phần sinh viên tự sửa hoặc video OBS.

## 047 — Quan sát phụ đề và tra từ của Studee

- STT: 047. Thời điểm ghi nhận: 04/12/2026 16:37:53 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: Studee `/practice/video`; `js/learning/video.js`, `js/learning/video-word-card.js`, `js/learning/video-word-store.js`, `js/domain/video-word-timing.js`, `js/components/video-player.js`, `css/video.css`, `tests/video-word-timing.test.mjs`.
- Prompt gốc: “xem cách phụ đề video chạy hiển thị và khi mà nhấn vào 1 từ để thực hiện dịch trong studee họ xử lí như thế nào. rồi tận dụng từ source tính năng public hỗ trợ để phát triển lên”.
- AI đã làm: trong Cốc Cốc, mở bài “How do you take your tea?” của Studee, quan sát câu đang phát được tô nền, từ hiện tại được tô xanh, transcript tự cuộn; bấm từ “about” thấy thẻ từ với IPA, nghĩa Việt và nút phát âm. Không suy diễn mã/backend Studee. LinguaFlow thêm nhấn từ hiện thẻ tra nhanh, phát âm, lưu Cần ôn và tô từ theo nhịp ước lượng trong khoảng mốc câu. Tự viết mã; Hyperaudio Lite chỉ là tham khảo ý tưởng. `npm test` đạt 173/173 và Cốc Cốc xác nhận từ “library” lưu qua tải lại trên bài MP4; chưa xác minh đồng bộ từ chính xác hoặc tính năng này trên bài YouTube trong lượt đó.
- Nhóm tự kiểm chứng/chỉnh sửa: đối chiếu độ chính xác tô từ với transcript có timestamp từng từ, thử bài YouTube và thiết bị di động; xác nhận quyền dùng transcript/nội dung. Chưa có phần sinh viên tự sửa hoặc OBS.

## 048 — Giả thuyết về nguồn phụ đề của Studee

- STT: 048. Thời điểm ghi nhận: 04/12/2026 16:37:53 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: luồng YouTube/transcript, `docs/research/video-learning-sources.md`.
- Prompt gốc: “tính năng học qua video trong studee tôi nghĩ họ liên kết video youtube về sau đó họ sẽ dùng công cụ lấy file mp3/phụ đề để phân tích ra”.
- AI đã làm: phân biệt quan sát UI (YouTube nhúng và transcript đồng bộ) với giả thuyết lấy MP3/phụ đề ở backend; chưa có bằng chứng để khẳng định cách Studee xử lý. LinguaFlow tiếp tục dùng đồng hồ YouTube IFrame API và transcript do giảng viên nhập/import, không tải MP3 hay trích phụ đề tự động.
- Nhóm tự kiểm chứng/chỉnh sửa: nếu mở rộng nhập phụ đề tự động, xác minh nguồn, quyền truy cập và độ chính xác từng mốc; không gán giả thuyết thành sự thật.

## 049 — Ưu tiên nhúng YouTube vào LinguaFlow

- STT: 049. Thời điểm ghi nhận: 04/12/2026 16:37:53 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `js/teaching/video.js`, `js/components/youtube-player.js`, `pages/teacher-content-build.html`.
- Prompt gốc: “tôi muốn bạn thực hiện phần nhúng được video youtube về linguaflow trước”.
- AI đã làm: giữ adapter YouTube hiện có, thêm nút “Thử nhúng link YouTube” vào form giảng viên. Nút kiểm tra URL và phát thử trước khi nhập transcript/câu hỏi, không lưu bài; URL sai dọn khung xem thử. Điều khiển theo câu bị vô hiệu khi chưa có transcript. Cốc Cốc đã mở được khung video YouTube mẫu `M7lc1UVf-VE` và báo player sẵn sàng. Sau chỉnh sửa, `node --check` đạt và `npm test` đạt 173/173; chưa kiểm tra lại trạng thái khóa nút trên Cốc Cốc sau lần chỉnh cuối. Không tải file MP3/phụ đề, không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: thử link học liệu thực tế có quyền nhúng, bổ sung transcript EN/VI và câu hỏi trước khi công bố, kiểm tra trên điện thoại. Chưa có phần sinh viên tự sửa hoặc OBS.

## 050 — Quan sát UI Studee, bàn giao Claude/Qoder và nghiên cứu backend video

- STT: 050. Thời điểm ghi nhận: 04/12/2026 16:58:07 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `docs/design/studee-ui-reference-2026-12-04.md`, `docs/ai-development/UI-HANDOFF-2026-12-04.md`, `docs/research/video-backend-plan-2026-12-04.md`; giao diện dashboard/video của LinguaFlow; Claude Code trong VS Code và Qoder.
- Prompt gốc: “xem giao diện và motion của studee sau đó tổng hợp lại giao diện mong muốn của tôi ( giống studee trước) và tổng hợp source đang phát triển gửi cho claude code lại giao nhiệm vụ code lại giao diện cho Qoder sau khi giao nhiệm vụ xong bạn sẽ tìm hiểu logic kết hợp lên mạng tìm kiếm các tính năng tương tự được public để xử lí phần backend”.
- AI đã làm: thao tác thật trên Cốc Cốc ở dashboard, thư viện video, bài YouTube và transcript của Studee; ghi phần quan sát được và phần motion chỉ là đề xuất. Đối chiếu LinguaFlow cục bộ, viết reference UI và handoff source theo file/luồng. Giao Claude Code viết tài liệu review, Qoder triển khai shell/dashboard/thư viện/bài video trên workspace LinguaFlow; hai tác vụ đang chạy tại lúc ghi mục này, chưa nhận kết quả cuối. Nghiên cứu tài liệu YouTube IFrame/Data API, chính sách captions và Hyperaudio Lite, viết kế hoạch backend có nguồn; không khẳng định cách Studee lấy media/phụ đề, không tải YouTube MP3. `npm test` trước thay đổi UI của Qoder đạt 173/173; `node --check js/main.js` đạt khi Qoder mới bắt đầu sửa. Chưa có backend server mới, chưa commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: review kết quả Claude/Qoder, thử 1440/768/390 px và luồng giáo viên công bố → sinh viên học → reload; đối chiếu nguồn transcript và quyền nhúng. Chưa có phần sinh viên tự sửa hoặc video OBS.

## 051 — Chụp màn Studee để Qoder đối chiếu UI

- STT: 051. Thời điểm ghi nhận: 04/12/2026 17:08:50 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `docs/design/studee-reference-shots/README.md` và bốn ảnh PNG trong cùng thư mục; nhiệm vụ Qoder “Dựng lại UI LinguaFlow”.
- Prompt gốc: “có thể chụp lại màn hình của studee gửi cho qoder để lại lại giống các nút, icon, font chữ, bố cụ , màu sắc”.
- AI đã làm: dùng Cốc Cốc/DevTools chụp trực tiếp dashboard, thư viện video, bài video desktop và khung hẹp; sao chép ảnh vào repo, ghi kích thước/điểm quan sát/nút/icon/bố cục/màu/motion trong README. Chưa xác minh tên font hoặc mã màu chính xác từ CSS; không đưa asset Studee vào sản phẩm. Ảnh và đường dẫn đã sẵn sàng cho Qoder, nhưng ở thời điểm ghi log Qoder còn chạy nên tin nhắn bổ sung chưa được gửi thành công.
- Nhóm tự kiểm chứng/chỉnh sửa: Qoder đối chiếu ảnh và sửa UI; nhóm kiểm font tiếng Việt, tương phản và responsive trên máy thật. Kiểm tra quyền sử dụng ảnh nội bộ trong báo cáo; không dùng ảnh/logo/nội dung Studee để xuất bản. Chưa có phần sinh viên tự sửa hoặc OBS.

## 051 — Qoder dựng lại shell, dashboard sinh viên, thư viện video và bài video

- STT: 051. Thời điểm ghi nhận: 04/12/2026 17:08:48 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `AGENTS.md`, `docs/design/studee-ui-reference-2026-12-04.md`, `docs/ai-development/UI-HANDOFF-2026-12-04.md`, `docs/ai-development/CLAUDE-UI-REVIEW-2026-12-04.md`; `js/main.js`, `js/learning/dashboard.js`, `js/learning/video.js`, `css/style.css`, `css/video.css`; kết quả ghi ở `docs/ai-development/QODER-UI-RESULT-2026-12-04.md`.
- Prompt gốc: “Dự án LinguaFlow trong workspace hiện mở. Đọc AGENTS.md, docs/design/studee-ui-reference-2026-12-04.md và docs/ai-development/UI-HANDOFF-2026-12-04.md trước khi sửa. Nhiệm vụ của bạn là phần “Qoder coding task” trong bản handoff: dựng lại shell, dashboard sinh viên, thư viện video và bố cục bài video theo giao diện Studee đã quan sát, nhưng giữ tên/nhận diện LinguaFlow và tái sử dụng domain, API, LocalStorage, player, transcript, tiến độ hiện tại. Nếu docs/ai-development/CLAUDE-UI-REVIEW-2026-12-04.md đã xuất hiện thì đọc và áp dụng contract đó; nếu Claude còn đang làm, hãy audit source và chờ/kiểm tra file review trước khi chốt CSS. Chỉ sửa file UI liên quan, không đụng mô hình dữ liệu, seed hay backend, không commit/push. Làm từng phần nhỏ, kiểm thử npm test và kiểm tra responsive/keyboard/reduced-motion; báo rõ file sửa, kết quả thực tế và phần cần tôi kiểm tra tiếp.”
- AI đã làm: audit source hiện có và giữ nguyên domain/API/LocalStorage/player/transcript/progress. Dựng lại shell nhóm navigation, topbar gọn, drawer có backdrop/Escape/focus; dashboard đưa checklist thật x/3 lên đầu với một CTA chính; thư viện video có resume banner, pills kênh, thumbnail YouTube hqdefault, thẻ gọn và bộ lọc; trang bài học ẩn thư viện, có nút quay lại, bố cục 2 cột, giữ seek câu, tra từ, 4 chế độ luyện, lưu tiến độ và bài YouTube do giảng viên tạo. File review của Claude xuất hiện trong lúc làm; đọc cả ghi chú kiểm chứng của Codex và áp dụng các mặc định: drawer ≤1024px, `channelName || sourceCredit`, `hqdefault`, word card cột trái, bài tập full-width. Không sửa test có sẵn vì giữ nguyên selector. `npm test` 173/173; browser regression có sẵn PASS; script Playwright tạm trong `/tmp` xác nhận 1440/768/390 không tràn ngang, drawer + Escape + focus, theme giữ qua reload, đổi vai trò, lọc thư viện, resume/mở/quay lại, tua transcript, thẻ tra từ, reduced motion, iframe xem thử YouTube của giảng viên, không lỗi console. Chưa thử Cốc Cốc, chưa phát bài YouTube thật, chưa có focus trap đầy đủ; không commit/push.
- Nhóm tự kiểm chứng/chỉnh sửa: chạy lại trên Cốc Cốc ở ba viewport; công bố một bài YouTube thật rồi học bằng tài khoản sinh viên; quyết định bổ sung focus trap/touch target; đối chiếu câu chữ và quay minh chứng OBS.

## 052 — Đối chiếu ảnh Studee, làm lại UI và trang Talk có lớp phủ báo AI đang phát triển

- STT: 052. Thời điểm ghi nhận: 04/12/2026 17:42:44 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `docs/design/studee-reference-shots/README.md` và 4 ảnh PNG; `docs/ai-development/CLAUDE-UI-REVIEW-2026-12-04.md`; `js/main.js`, `js/ui.js`, `js/modules/student.js`, `js/learning/dashboard.js`, `js/teaching/dashboard.js`, `js/learning/video.js`, `js/learning/talk.js`, `pages/student-talk.html`, `css/style.css`, `css/video.css`, `css/talk.css`.
- Prompt gốc (nguyên văn, gồm hai đoạn sau dòng đầu): “Đọc docs/design/studee-reference-shots/README.md và 4 ảnh PNG. So sánh với UI LinguaFlow bạn vừa xây; chỉnh nút, icon, font, bố cục, màu theo ảnh, giữ thương hiệu và nghiệp vụ. Đọc ghi chú đính chính ở đầu docs/ai-development/CLAUDE-UI-REVIEW-2026-12-04.md. Kiểm thử và báo kết quả; không sửa log 050-051, không commit/push. / toi đã chụp toàn bộ các trang trong website mẫu muốn làm giống / bạn hãy làm giao diện giọng giống như thế / trang talk with studee( làm giao diện che bên ngoài ghi đang phát triển tính năng AI)”.
- AI đã làm: đối chiếu ảnh tham chiếu, thay bộ token sáng/tối sang nền xám-xanh nhạt, chữ xanh đen, xanh `#1a5fe0`, nav active dạng pill; thay glyph bằng bộ icon SVG nét mảnh dùng `currentColor`; dựng lại brand LinguaFlow, topbar 60px, sidebar 248px, nhóm điều hướng và profile gọn. Làm lại checklist dashboard với tiến độ thật và một CTA chính; thư viện video có resume banner, thumbnail/play, thẻ gọn; trang bài học có breadcrumb, tiêu đề, thanh tiến độ và tab transcript theo ảnh. Tạo trang `student-talk` mô phỏng phòng luyện nói, chặn thao tác bằng `inert` và phủ thông báo “Tính năng AI đang phát triển”, hai nút quay lại tổng quan/học video, ghi rõ chưa gửi dữ liệu giọng nói ra ngoài. Giữ nguyên API, LocalStorage, seed, player, transcript, tiến độ và các selector mà test trình duyệt đang dùng; không sửa mục 050–051, không commit/push. Trong lúc kiểm tra ảnh chụp đã sửa nút đóng sidebar hiện sai ở desktop, bỏ viền focus bao quanh tiêu đề bài học và đưa lớp phủ Talk lên đầu khung ở màn ≤760px.
- Kiểm chứng thực tế: `npm test` 173/173; `tests/browser/video-practice.cjs` và `tests/browser/video-practice-integrity.cjs` đều PASS. Playwright tạm chụp dashboard, thư viện video, bài `?lesson=1`, trang Talk ở 1440px và 390px: `scrollWidth` bằng `clientWidth` ở cả 8 trường hợp, không có lỗi console/page error. Đã xem ảnh chụp sáng và tối; chưa thử Cốc Cốc, thiết bị thật, trình đọc màn hình, focus trap đầy đủ hoặc phát YouTube thật. Font hiển thị theo stack hệ thống/Be Vietnam Pro khai báo trong CSS, chưa nạp font ngoài và chưa xác minh khớp font Studee.
- Nhóm tự kiểm chứng/chỉnh sửa: đối chiếu lại 4 ảnh tham chiếu và quyết định giữ hay đổi các điểm khác biệt có chủ đích (demo select, footer dự án, nội dung LinguaFlow); chạy Cốc Cốc/ba viewport và kiểm tra bàn phím, tương phản dark mode, reduced motion; thay dữ liệu/ảnh Studee bằng nội dung thật của nhóm; quay video OBS. Trang Talk hiện là mock có lớp phủ, chưa phải tính năng AI hoạt động.

## 053 — Bốn trang luyện phát âm, đọc, ngữ pháp và từ điển

- STT: 053. Thời điểm ghi nhận: 04/12/2026 17:55:58 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `js/domain/reading-library.js`, `js/domain/grammar-library.js`, `js/learning/pronunciation.js`, `js/learning/reading.js`, `js/learning/grammar.js`, `js/learning/dictionary.js`, `js/ui.js`, `js/modules/student.js`, `js/main.js`; `pages/student-pronunciation.html`, `pages/student-reading.html`, `pages/student-grammar.html`, `pages/student-dictionary.html`; `css/study.css`, `css/style.css`; `tests/study-library.test.mjs`, `tests/browser/study-pages.cjs`.
- Prompt gốc: “Làm tiếp giao diện các trang còn lại giống Studee (phát âm, luyện đọc, ngữ pháp, từ điển), vẫn giữ nghiệp vụ và thương hiệu LinguaFlow, không commit/push.”
- AI đã làm: lập thư viện đọc từ transcript nghe/quiz hiện có, câu hỏi 301/302/304 do AI soạn và đánh dấu “Câu hỏi mẫu”; lập bốn chủ điểm ngữ pháp A2–B2 trỏ tới câu quiz thật, không bịa câu hỏi khi thiếu tham chiếu. Dựng trang phát âm dùng 24 thẻ có IPA, nghe từ/câu, thu giọng tối đa 30 giây trong RAM và đánh dấu tự luyện (không chấm điểm); trang đọc có tô từ khó, thẻ tra nhanh, tăng/giảm cỡ chữ, nghe bài, câu hỏi giải thích ngay; trang ngữ pháp có quy tắc, ví dụ và câu thực hành. Trang từ điển gọi Free Dictionary API cho định nghĩa tiếng Anh, quay về thẻ cục bộ khi lỗi/mất mạng, cho nhập nghĩa tiếng Việt rồi lưu `personalWords` để ôn tiếp. Thêm icon `volume`, `search`, `wave`, page shell và route; thêm CSS dùng token sáng/tối hiện có. Giữ nguyên API, LocalStorage, seed và selector của các trang cũ; không commit/push.
- Kiểm chứng thực tế: `npm test` đạt 178/178; `node --check` đạt cho các module mới/sửa. `tests/browser/study-pages.cjs` PASS: đánh dấu phát âm qua tải lại, mở thẻ từ trong bài đọc, chấm câu hỏi đọc và ngữ pháp, lưu từ điển vào `personalWords`, quay về thẻ cục bộ khi API lỗi, không tràn ngang ở 1440/768/390. Gọi thật `https://api.dictionaryapi.dev/api/v2/entries/en/evidence` trả 200 và trang hiển thị 2 nhóm nghĩa. Đã xem ảnh chụp sáng/tối desktop và mobile của bốn trang; chưa thử Cốc Cốc, microphone thật, trình đọc màn hình hoặc lưu từ điển khi API thật thay đổi cấu trúc.
- Nhóm tự kiểm chứng/chỉnh sửa: duyệt lại câu hỏi đọc AI soạn và bốn chủ điểm ngữ pháp; thử thu âm trên microphone thật và quyền từ chối; kiểm tra nghĩa tiếng Việt do sinh viên nhập trước khi dùng làm dữ liệu ôn; chạy lại trên Cốc Cốc/thiết bị thật; quay video OBS. Chưa có phần sinh viên tự sửa, commit hoặc PR.

## 054 — Đối chiếu danh sách trang trong ảnh sidebar Studee

- STT: 054. Thời điểm ghi nhận: 04/12/2026 17:55:58 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: ảnh sidebar do người dùng gửi; `js/main.js`, `css/style.css`, các trang học sinh viên hiện có.
- Prompt gốc (nguyên văn kèm ảnh): “trong ảnh là các trang cần có”.
- AI đã làm: đối chiếu danh sách trong ảnh và sắp lại điều hướng sinh viên thành các nhóm Học, Luyện tập, Luyện tập thêm (mở/đóng được), Tra cứu; đổi nhãn thẻ từ vựng thành “Thẻ từ vựng”, thêm bốn trang mới vào đúng nhóm, giữ “Talk with LinguaFlow” thay vì tên Studee và giữ mục “Bài tập của tôi” theo nghiệp vụ. Không tạo liên kết giả cho Khóa học, Kiểm tra trình độ, Luyện viết với AI, Luyện đề, Sổ tay lỗi sai, Phòng học nhóm vì chưa có màn hình/nghiệp vụ tương ứng; không sao chép asset/logo Studee.
- Kiểm chứng thực tế: sau khi đổi nav, `npm test` vẫn 178/178 và `tests/browser/study-pages.cjs` PASS ở 1440/768/390; ảnh chụp cho thấy nhóm “Luyện tập thêm” tự mở khi đang ở trang Ngữ pháp và đóng ở các trang khác. Chưa kiểm tra với trình đọc màn hình hoặc mở/đóng nhóm chỉ bằng bàn phím trên Cốc Cốc.
- Nhóm tự kiểm chứng/chỉnh sửa: quyết định có triển khai thêm các màn hình còn thiếu trong ảnh hay không; nếu có, cần đặc tả nghiệp vụ và dữ liệu trước khi thêm liên kết; kiểm tra lại thứ tự nhóm với đề bài/LMS; chưa có commit hoặc PR.

## 055 — Publish link công khai cho mọi người

- STT: 055. Thời điểm ghi nhận: 04/12/2026 18:11:57 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: `dist/`, `.LinguaFlow.qoder.site`; Qoder Sites project `01a240c0-3ec5-74bb-8a7d-8782f4c8b726`, site `01a240c0-3ec8-7477-b61c-79d6835d7345`.
- Prompt gốc: “public cho tôi 1 link để tôi gửi tới mọi người trước”.
- AI đã làm: tạo `dist/` chỉ gồm `index.html`, `css/`, `js/`, `pages/` và dữ liệu/audio/video cần chạy; kiểm tra bản đóng gói trên server tĩnh ở desktop/mobile, không lỗi console và không tràn ngang. Chuẩn bị site mới tên LinguaFlow, publish thành công, rồi đổi phạm vi truy cập từ private sang public theo yêu cầu. Link công khai: `https://linguaflow-english-pmu3yb7kk8b.qoder.website`. Kiểm tra không đăng nhập: trang chủ, trang phát âm và `assets/data/db.json` đều trả 200. Không commit/push source.
- Nhóm tự kiểm chứng/chỉnh sửa: mở link trên thiết bị/mạng khác và kiểm tra trang chủ, đăng nhập demo, bốn trang luyện tập, video/audio; lưu ý đây là nguyên mẫu frontend, tài khoản demo và dữ liệu LocalStorage hiển thị cho người xem, không phải hệ thống có backend/xác thực thật. Nếu cần giới hạn người xem, đổi lại phạm vi private/selected; chưa có video OBS hoặc nghiệm thu của nhóm.

## 056 — Nghiệp vụ JS trang Từ điển và Luyện phát âm (Mock API/LocalStorage)

- STT: 056. Thời điểm ghi nhận: 05/12/2026 11:19:58 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt). Gồm cả prompt trung gian “Continue” (05/12/2026 11:12 +0700) yêu cầu đóng gói.
- Mốc/file liên quan: Mốc 3 (JS, Mock API). Tạo mới `js/domain/dictionary-search.js`, `js/domain/pronunciation-coach.js`, `tests/dictionary-search.test.mjs`, `tests/pronunciation-coach.test.mjs`, `tests/browser/dictionary-pronunciation.cjs`; viết lại `js/learning/dictionary.js`, `js/learning/pronunciation.js`; sửa nhỏ `js/ui.js` (thêm `demoState`), `js/learning/flashcards.js` (câu chữ trạng thái rỗng Cần ôn), `css/study.css` (khối CSS mới ở cuối file). Nguồn: gói `LinguaFlow-Source-2026-12-04.zip` do người dùng tải lên Claude (claude.ai).
- Prompt gốc (nguyên văn): “A. Nghiệp vụ & tương tác JavaScript (Mock API / LocalStorage)Trang Từ điển:Ô tìm kiếm từ/cụm từ có debounce, lọc theo loại từ/cấp độ, lưu lịch sử tra gần đây và bấm Lưu vào từ vựng cần ôn (ghi vào LocalStorage để đồng bộ với khu vực ôn từ vựng). Xử lý đủ trạng thái: Đang tải, Rỗng (không tìm thấy từ / chưa có lịch sử), Thành công, Lỗi (nhập rỗng hoặc lỗi dữ liệu). Trang Luyện phát âm:Hiển thị từ/câu mẫu kèm phiên âm IPA, nút nghe phát âm (Web Speech API / audio mô phỏng), nút ghi âm/luyện đọc mô phỏng và chấm/đánh giá mức độ hoàn thành từng câu. Có Progressive disclosure (giấu phần giải thích/mẹo phát âm chi tiết sau nút bấm để giao diện gọn gàng) và đủ trạng thái Đang tải / Rỗng / Thành công / Lỗi.”
- AI (Claude) đã làm:
  - Từ điển: gõ là tìm (debounce 350 ms) qua `api.list("flashcards")` để có trạng thái Đang tải thật; tìm từ, cụm từ (on time), từ gần nghĩa và nghĩa tiếng Việt không dấu; lọc loại từ/cấp độ (cả khi ô trống); lịch sử tra 8 mục theo từng người dùng ở khóa `linguaflow.dictionaryHistory.v1` (xóa được, chịu được JSON hỏng); Lưu vào Cần ôn ở chi tiết và Lưu nhanh ở danh sách, đều ghi `personalWords` qua `api.save` nên trang Thẻ từ vựng đọc được. Đủ Đang tải / Rỗng (không tìm thấy, chưa có lịch sử, chưa lưu từ) / Thành công / Lỗi (ô rỗng, ký tự không hợp lệ, dữ liệu sai định dạng, mất mạng) có nút Thử lại. Giữ luồng Free Dictionary API và quay về thẻ cục bộ của mục 053.
  - Phát âm: 1 mục từ + tối đa 3 câu mẫu mỗi thẻ; IPA tách âm tiết, tô trọng âm; Nghe/Nghe chậm bằng Web Speech API, dự phòng `assets/audio/word-*.wav` cho 8 từ; Ghi âm (engine `sentence-recorder.js` có sẵn) hoặc Luyện đọc không micro; tự kiểm 3 tiêu chí rồi Chấm. Điểm mô phỏng 0–100 = độ dài lượt đọc (40) + tự kiểm (3 × 20), mức ≥80 / ≥50; lưu điểm cao nhất từng mục vào `progressLogs.sentenceScores`, thẻ tự “Đã luyện” khi mọi mục đạt, vẫn giữ nút tự đánh dấu. Progressive disclosure: nút Mẹo phát âm và “Vì sao có điểm này?” (`aria-expanded`). Đủ bốn trạng thái, kể cả lỗi micro gợi ý chế độ không micro.
  - Tham số `?demo=loading|empty|error` trên hai trang để quay minh chứng.
  - Sửa lỗi có sẵn: `adaptCurriculum` đổi `adj` → `adjective` nên lọc “Tính từ” ở trang phát âm cũ trượt 4 thẻ; thêm `normalizeType`.
- Kiểm chứng thực tế (Chromium headless trong môi trường của Claude, không phải Cốc Cốc/thiết bị thật): `npm test` 196/196 (178 cũ + 18 mới). `study-pages.cjs`, `video-practice.cjs`, `video-practice-integrity.cjs` và test mới `dictionary-pronunciation.cjs` PASS (API từ điển bị chặn bằng Playwright route vì không có Internet). Đã chụp và xem ảnh 1440/390 px sáng/tối, không tràn ngang. Chưa thử giọng đọc có âm thanh thật, micro thật, trình đọc màn hình.
- Nhóm tự kiểm chứng/chỉnh sửa: duyệt nội dung mẹo phát âm do AI soạn trong `pronunciation-coach.js`; quyết định trọng số điểm và ngưỡng 50/80; thử trên Cốc Cốc với micro và mạng thật; quay OBS. Chưa commit/push, chưa có PR.

## 057 — Kiểm tra lại Từ điển/Luyện phát âm trên máy và đẩy lên GitHub `btlweb`

- STT: 057. Thời điểm ghi nhận: 05/12/2026 16:40 +0700 (giờ ghi nhận, không khẳng định giờ gửi prompt).
- Mốc/file liên quan: Mốc 3; `js/learning/dictionary.js`, `js/learning/pronunciation.js`, `js/domain/dictionary-search.js`, `js/domain/pronunciation-coach.js`; repo GitHub `luuphamxuanphu-dotcom/btlweb`.
- Prompt gốc (ý chính, gửi qua Claude Projects): lặp lại yêu cầu mục 056 cho trang Từ điển và Luyện phát âm, thêm “sau khi đã sửa xong hãy đẩy tất cả lên github với repo btlweb”; thư mục `D:\LapTrinh\baihoc\BTLWEB`.
- AI (Claude, chạy trên máy người dùng) đã làm: đối chiếu mã hiện có thì thấy mục 056 đã đủ yêu cầu nên không viết lại. Kiểm tra trong trình duyệt tích hợp qua server tĩnh cổng 5179: Từ điển báo lỗi khi bấm Tra với ô rỗng (`aria-invalid`), gõ “dead” có trạng thái Đang tải rồi ra “deadline”, “zzzq” ra Rỗng, “abc123” ra Lỗi từ khóa, lọc Tính từ khi ô trống ra danh sách, Lưu ghi `personalWords`; Phát âm có 24 thẻ IPA, nút Mẹo phát âm mở/đóng (`aria-expanded`), Luyện đọc không micro → tự kiểm → Chấm ra 100/100; `?demo=loading|empty|error` hiển thị đúng ở cả hai trang; không lỗi console. Khởi tạo git cục bộ, commit và đẩy lên nhánh riêng của repo `btlweb` (repo đã có nhánh `main` chứa một bản LinguaFlow khác nên không ghi đè).
- Giới hạn: máy chưa cài Node.js/Python nên chưa chạy được `npm test` và các test `tests/browser/*.cjs` tại máy này; chưa nghe giọng đọc/micro thật.
- Nhóm tự kiểm chứng/chỉnh sửa: cài Node.js rồi chạy `npm test`; quyết định có thay `main` của repo `btlweb` bằng bản này không; mở PR theo quy ước feature → dev → main.
