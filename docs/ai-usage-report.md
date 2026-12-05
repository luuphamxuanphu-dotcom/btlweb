# Khai báo sử dụng AI — LinguaFlow BTL-07

## Nhật ký prompt và quy tắc đồng hành (02/12/2026)

Nhật ký chi tiết ở [prompts-log.md](prompts-log.md), quy tắc cho các phiên AI làm việc trong repo ở [AGENTS.md](../AGENTS.md). Ghi mọi yêu cầu, kể cả hỏi giải thích và chỉnh sửa nhỏ; cập nhật cả hai tài liệu nhật ký/báo cáo theo từng lượt. Những mục hồi tố chỉ là ý chính từ hội thoại, không khẳng định là prompt nguyên văn hoặc có thời điểm gửi chính xác.

- **Prompt 006:** Người dùng yêu cầu mở LinguaFlow trong VS Code và tích hợp AI. Codex mở workspace, cài Codex `openai.chatgpt` 26.1123.91003, Claude Code `anthropic.claude-code` 2.1.334 và Google Antigravity `google.google-antigravity` 1.13.0; xác nhận bằng danh sách extension sau cài. AI tạo `.vscode/extensions.json` và `docs/vscode-ai-setup.md`. Chưa xác nhận đăng nhập hoặc chạy model trong VS Code. Việc cài Claude/Antigravity không đồng nghĩa các công cụ đó đã tạo code cho dự án.
- **Prompt 007:** Người dùng giao vai trò Tech Lead, Repo & AI-Log Keeper và Mentor, yêu cầu ghi nhớ quy tắc xuyên suốt. AI tạo AGENTS.md và prompts-log.md, ghi rõ 4 mốc theo brief, yêu cầu UI/nghiệp vụ/AI/Git/OBS, lập 6 mục hồi tố và mục hiện tại. Đây là thay đổi tài liệu; chưa có chỉnh sửa web, commit, PR hoặc minh chứng OBS mới.

Nhóm cần đối chiếu mốc 06/12/2026, 20/12/2026, 03/01/2027, 15/01/2027 với LMS; kiểm chứng code/học liệu và ghi trung thực đóng góp tự sửa. Không coi ký hiệu cite:1/cite:2 trong prompt là nguồn đã được xác minh.

## Công cụ và mục đích

OpenAI Codex được dùng để dựng bản nháp nguyên mẫu frontend theo yêu cầu của người dùng và nội dung đề bài BTL-07 được cung cấp. AI không tạo minh chứng Git/PR, Figma, Trello hoặc video OBS cho nhóm.

## Prompt chính

Xây dựng frontend đa trang, 4 vai trò, 16 màn hình bằng HTML/CSS/JavaScript ES6; Mock API + LocalStorage; mỗi thực thể 5–8 bản ghi; đầy đủ học liệu, luyện tập, giao/nộp/chấm bài, quản trị, validation và trạng thái UI; comment giải thích để sinh viên tự làm lại được.

## Phần AI sinh

Khung HTML 16 trang, stylesheet và responsive, các module JavaScript, dữ liệu mẫu, hướng dẫn kiến trúc và kiểm thử. Nội dung học tiếng Anh và feedback mẫu là dữ liệu minh họa do AI soạn, nhóm cần tự kiểm chứng ngôn ngữ.

## Phần sinh viên tự sửa

**Chưa ghi nhận.** Nhóm điền trung thực tên thành viên, tệp đã sửa, lý do, commit và minh chứng sau khi thực sự làm. Không nhận phần AI sinh là phần tự viết.

| Thành viên | Tệp/tính năng tự sửa | Điều đã hiểu | Commit / video |
|---|---|---|---|
| NGUYỄN HOÀ ĐÔNG (SV1) | Chưa bổ sung | Chưa bổ sung | Chưa bổ sung |
| PHAM XUAN PHU (SV2) | Chưa bổ sung | Chưa bổ sung | Chưa bổ sung |
| NGUYEN ANH DUONG (SV3) | Chưa bổ sung | Chưa bổ sung | Chưa bổ sung |

## Kiểm chứng

Xem `manual-test.md` và bộ kiểm tra tự động. Kết quả thực chạy được lưu ở `verification.md` khi hoàn thành. Nhóm cần bổ sung kiểm thử trình duyệt và thao tác tự sửa trực tiếp trước khi nộp.

## Mock và thật

Thật trong phạm vi frontend: form, điều hướng, lọc, CRUD LocalStorage, tính điểm quiz, phản hồi, chặn trạng thái, phát giọng Web Speech khi thiết bị hỗ trợ.

Mô phỏng: xác thực, quyền truy cập, máy chủ API, lớp học, tải tệp nói (chỉ tên tệp), phút học ước lượng. Không có AI chấm điểm hoặc LLM API.

## Điều cần học lại

Theo dõi một sự kiện từ nút bấm → validation → API → dữ liệu lưu → render; giải thích vì sao tiến độ tách theo sinh viên; chứng minh cập nhật điểm ở một vai trò xuất hiện ở vai trò còn lại. Xem các bài tập trong mentor-guide.md.

## Bản mở rộng chuyên sâu (02/12/2026)

AI tiếp tục sinh các module SRS, assessment, analytics, AI mô phỏng, giao diện learning/teaching, component AI panel, player và Live Preview; bổ sung các kiểm thử thuật toán/đồng bộ và tài liệu kiến trúc mở rộng. Audio dự phòng 8 từ mẫu được tổng hợp bằng giọng hệ thống Samantha trên máy; âm mô phỏng chung không có lời.

Các tính năng mang nhãn AI là từ điển/quy tắc cục bộ, không phải mô hình LLM thực. Điểm AI-2 không được công bố tự động. Chưa có phần tự sửa của sinh viên được ghi nhận; nhóm tiếp tục điền bảng khai báo khi thực sự sửa và kiểm chứng.

## Gói học liệu nạp sẵn (02/12/2026)

Codex soạn 6 chủ đề/bộ từ, 24 thẻ song ngữ với 48 ví dụ theo ngữ cảnh, 4 script nghe nguyên bản, 20 câu quiz bốn lựa chọn kèm lý do từng phương án, 6 bài giao/rubric và dữ liệu tiến độ demo. Ví dụ, hội thoại và giải thích tiếng Việt do AI biên soạn riêng cho dự án, không sao chép ví dụ từ từ điển. Một số IPA khó (nuance, dataset, algorithm, substantiate) được đối chiếu nguồn từ điển; không khẳng định toàn bộ học liệu được chuyên gia/người bản xứ thẩm định hoặc chứng nhận CEFR.

Nhóm cần tự đọc, sửa và kiểm chứng ngôn ngữ trước khi dùng cho lớp thật. Tất cả điểm/bài nộp mẫu mang isDemo=true. Nội dung tra ngoài qua Dictionary API là định nghĩa tiếng Anh, không phải bản dịch tiếng Việt tự động. Kiểm thử và giới hạn nằm ở docs/curriculum-verification.md.

## Chuẩn bị Mốc 1 — nhóm AI Gánh Còng Lưng (02/12/2026)

Prompt yêu cầu AI phân tích đề CSE122/BTL-07 và chuẩn bị README, proposal P1–P4/O1–O7, phân công cho NGUYỄN HOÀ ĐÔNG/PHAM XUAN PHU/NGUYEN ANH DUONG, inventory 16 màn, spec wireframe/component/prototype và thẻ LMS.

Codex soạn tài liệu, bảng phân công đề xuất, 32 thẻ công việc, 32 SVG low-fi, template issue/PR, checklist và bản nháp báo cáo. Đã đọc lại bản đề HTML do người dùng cung cấp, đối chiếu cây tệp hiện có và khởi tạo Git cục bộ. Không tạo GitHub remote, commit/PR, file Figma/Canva online, thẻ LMS hoặc video OBS trong lượt này.

Phần SV tự sửa/đã phê duyệt vẫn chưa được ghi nhận. Việc gắn tên owner là kế hoạch trách nhiệm, không phải xác nhận người đó đã tự làm nội dung. Cả ba cần review, chỉnh và ghi lại phần có thể giải thích/làm lại; bổ sung commit/frame/video thật. AI không khẳng định nguồn cite:1/cite:2 là hai tài liệu đã đọc khi chỉ có một tệp đề và brief trong chat; source-register.md phân biệt các nguồn.

Giới hạn: SVG chỉ là khung nhập vào công cụ thiết kế, chưa có Auto Layout, component instance hoặc prototype online. Hạn D0–D6 là đề xuất tương đối, không phải deadline của LMS.

## Prompt 008 — Audit và hoàn thiện tài liệu Mốc 1 (02/12/2026)

Yêu cầu gốc và phạm vi nằm ở [prompts-log.md](prompts-log.md), mục 008. AI kiểm kê cấu trúc, Git cục bộ, inventory, task, seed, các spec và báo cáo; bổ sung audit, lịch chốt 02–06/12, evidence index, mẫu review/quyết định và ma trận state. Sửa mâu thuẫn lịch D0–D6 bằng ngày nội bộ theo brief 06/12/2026, đồng bộ nguồn generator và ba định dạng task. Bổ sung Rejected đúng phạm vi từ chối gợi ý AI; không thêm trạng thái bài nộp ngoài nghiệp vụ. Cập nhật README/checklist/proposal/phân công/nguồn/bản đồ tệp/báo cáo và checker.

AI chạy kiểm tra cục bộ; kết quả và giới hạn ở [milestone-1-verification.md](milestone-1-verification.md). Chưa truy cập/xác minh GitHub, thiết kế trực tuyến hoặc LMS; chưa tạo commit/PR, không nộp báo cáo hoặc ký review thay thành viên. Biểu mẫu review và lịch phân công vẫn chờ nhóm xác nhận. Không sửa logic ứng dụng, không tạo video OBS, không tái đóng gói ZIP cũ. Chưa ghi nhận phần sinh viên tự sửa mới.

## Prompt 009 — Học video lấy cảm hứng từ Studee (02/12/2026)

AI đã đọc trực tiếp thư viện/trang video Studee bằng native Cốc Cốc, accessibility và screenshot; phân biệt quan sát được với suy luận trong [video-learning.md](video-learning.md). Không sao chép video/transcript, không liên kết tài khoản YouTube hoặc sửa dữ liệu Studee.

Phần AI sinh: màn SV mở rộng student-video, tab video trong content builder GV, 5 module ES6 video (catalog/domain/player/learning/teaching), stylesheet, migration/transaction/guard và dữ liệu 3 bài video A2/B1/B2. Script sinh slide hình chữ và giọng macOS Samantha tổng hợp qua FFmpeg; video thực MP4, không phải ghi hình người thật. Giữ 16 core; ghi V01/V02 riêng trong inventory. Không thêm tính năng AI/LLM vào video; tra từ dùng học liệu cục bộ, từ chưa biết có cách nhập nghĩa thủ công.

Đã chạy 30 test, giải mã 3 MP4, quan sát route guard/thư viện/bài học/phát slide và trạng thái lưu trên Cốc Cốc. Giới hạn UI và kết quả cuối ở [video-verification.md](video-verification.md); chưa khẳng định CRUD/tra từ/mobile/hoàn thành đã được thao tác bằng UI. Chưa có phần SV tự sửa/commit/PR/frame/OBS mới. Nhóm cần review học liệu và chạy checklist trước nghiệm thu. Prompt ghi ở mục 009 của prompts-log.md.

## Prompt 010 · 02/12/2026 · Đối chiếu trải nghiệm học tập

Codex thử tương tác Studee trên Cốc Cốc, đối chiếu với repo và chạy lại kiểm tra Mốc 1 cùng 30 test. [Bảng khảo sát và kế hoạch](studee-audit.md) ghi riêng phản hồi đã thấy và thao tác cần thử tiếp. Nhóm phụ trách xác minh luồng còn thiếu, thiết kế online và kiểm tra di động. Lượt này chỉ bổ sung tài liệu.

## Prompt 011 · 02/12/2026 · Checklist bắt đầu theo sinh viên

Codex khảo sát trực tiếp hai mục còn thiếu và cập nhật bảng Studee. Dashboard lấy trạng thái từ lịch sử đã hoàn thành theo studentId, tính mỗi kỹ năng một lần và liên kết tới bước kế tiếp. Test tự động kiểm tra 0–3 bước, hai tài khoản, dữ liệu lặp, trạng thái chờ, quiz điểm 0 và đọc lại dữ liệu. Tổng cộng 31/31 test đạt. Đã thấy checklist 3/3 trên Cốc Cốc sau tải lại. Nhóm còn cần kiểm tra thao tác trên điện thoại. Xem mục 011 trong prompts-log.md.

## Prompt 012 · 02/12/2026 · Học qua video YouTube

Codex bổ sung nhận diện link YouTube và trình phát IFrame API dùng chung giữa bản xem trước của giảng viên và trang học của sinh viên. Transcript, bản dịch, mốc câu và câu hỏi do giảng viên nhập. Tiến độ lấy từ thời gian phát và lưu qua Mock API/LocalStorage hiện có. Đã xác nhận tải và phát video mẫu trên Cốc Cốc. 33 test tự động đạt, gồm chuẩn hóa nguồn, lưu tải lại, nhảy câu và lỗi nhúng mô phỏng. Xem mục 012 trong nhật ký prompt.

## Prompt 013 · 02/12/2026 · Nghiệm thu đầu cuối trên Cốc Cốc

Codex dùng tài khoản giảng viên và sinh viên demo để kiểm chứng trực tiếp việc tạo và công bố học liệu YouTube, nhảy đến mốc câu, nhận phản hồi đúng/sai, lưu bài và tải lại. Sau tải lại giao diện hiển thị 1% đã xem, kết quả 1/1 và video phát tiếp từ mốc đã lưu 32 giây. [Nhật ký xác minh](video-verification.md). Bài thử dùng ghi chú theo mốc và nằm trong LocalStorage của bản cục bộ.

## Prompt 014 · 02/12/2026 · Nghiên cứu và kiểm kê video tương tác

Codex thao tác năm chế độ Studee trên Cốc Cốc, kiểm kê khả năng sẵn có của LinguaFlow, đối chiếu tài liệu kỹ thuật và giấy phép, đề xuất dữ liệu và tiêu chí cho P1–P6. Playwright đo ba viewport và thử lỗi tải seed. Bộ test video đạt 8/8 và toàn dự án đạt 33/33. Ảnh gốc chưa được xác minh riêng từng tấm, nhận dạng giọng và cơ chế nội bộ Studee chưa được kiểm chứng. [Thiết kế](features/video-learning.md) · [Tiến độ](features/video-learning-progress.md) · [Nguồn](research/video-learning-sources.md).

## Prompt 015 · 02/12/2026 · Video Foundation P1

Codex mở rộng module video hiện có, bổ sung chuyển câu, tự cuộn, nhập SRT/VTT và danh sách đã lưu theo tài khoản. Các test tự động đạt 34/34, Playwright xác minh luồng MP4 và biểu mẫu giảng viên với hồ sơ tạm. YouTube được kiểm tra qua adapter mô phỏng trong lượt này. Chi tiết và giới hạn trong docs/features/video-learning-progress.md.

## Prompt 016–019 · 02/12/2026 · P2 và phối hợp ChatGPT

Codex hoàn thiện tra từ video và kiểm thử bằng Playwright. Có 34 test hồi quy đạt. Nhật ký 016–019 ghi cả yêu cầu trung gian và lỗi nhập prompt. ChatGPT trên Cốc Cốc nhận mô tả hành vi, yêu cầu module thuật toán và hướng dẫn build theo P0–P6, sử dụng lựa chọn GPT-6.2 Chuyên sâu. Kết quả từ ChatGPT cần được kiểm thử trước khi tích hợp.

Cập nhật kết quả phối hợp: sau khi gửi prompt sửa, ChatGPT hiển thị “Phiên của bạn đã hết hạn”. Bấm Đăng nhập chưa khôi phục được phiên. Chưa tải được ZIP và chưa tích hợp mã do chatbot sinh. P2 cục bộ đã vượt qua kiểm thử độc lập.

## Prompt 020 · 02/12/2026 · Review và tích hợp P3 từ ChatGPT

Codex tải gói mã ChatGPT trên Cốc Cốc, đọc trước khi chạy và xác minh lại 39 test của gói. Tái sử dụng thuật toán qua module domain và viết controller tích hợp riêng cho player hiện có. Thêm kiểm tra giới hạn độ dài, chốt nháp khi đổi chế độ và chỉ báo lưu sau khi hàng đợi kết thúc. Test dự án đạt 74/74. Phần xác minh trình duyệt và giới hạn được ghi tại docs/features/video-learning-progress.md. Bản gốc được giữ trong docs/research/chatgpt-p3. P4–P5 còn chờ triển khai.

## Prompt 021 · 02/12/2026 · P3 YouTube thật và dữ liệu P3.1

Codex xác minh trực tiếp trên Cốc Cốc hai chế độ P3 và giữ nháp/điểm sau reload. ChatGPT GPT-6.2 Chuyên sâu nhận bộ quy tắc bàn giao dựa trên skill-creator, đề xuất nhiệm vụ P3.1 và tạo helper cùng test để tải. Codex rà soát, sửa các trường hiện hành khi hợp nhất, tích hợp và kiểm thử. Tổng 101 test Node đạt, các kịch bản Playwright P3.1/P3/P2 đạt. Bản gốc helper giữ trong docs/research/chatgpt-p31. Skill nội bộ trong docs/skills/linguaflow-handoff/SKILL.md là bộ chỉ dẫn ngữ cảnh cho chatbot. Studee đang lỗi mạng nên chưa xác minh lại danh mục video hiện tại. Xem docs/features/video-learning-progress.md.

## Prompt 024–028 · 02/12/2026 · Nguồn video và môi trường multi-AI

Codex ghi nhận yêu cầu suy luận Studee/YouTube, hai lần yêu cầu đọc hội thoại FreeLLMAPI và mở VS Code, câu hỏi lỗi, cùng prompt thiết lập multi-AI. Studee timeout; 14 URL được xác minh metadata YouTube, chưa đưa toàn bộ vào UI hoặc xác nhận danh mục Studee đầy đủ. Gói recorder P4.1 do ChatGPT sinh được rà soát/tích hợp; unit test tổng 164/164, mic thật chưa thử. Kilo 7.8.40 cài trong VS Code, FreeLLMAPI 0.16.57 gateway localhost và model `auto` của provider custom đã đọc/ghi tệp thử; lựa chọn cũ `openai-compatible` gây 401. Bộ cài DMG khớp digest GitHub; `codesign` vẫn báo chữ ký app không hợp lệ, cần xác minh trước khi khởi chạy lại từ Applications. Codex config checksum giữ nguyên. Tài liệu và giới hạn tại `docs/ai-development/README.md` và `MODEL-REGISTRY.md`. Đây là kiểm thử một tuyến model, không phải bằng chứng multi-agent tự động hoặc mọi model miễn phí đều hoạt động.

## Prompt trung gian 029 · 02/12/2026 · Kilo viết và Codex review code thật

Trong phạm vi yêu cầu multi-AI, Codex giao Kilo qua `auto — FreeLLMAPI` một thay đổi nhỏ: định dạng thời lượng thẻ video. Kilo tạo helper/test và sửa thư viện, tự chạy `npm test` 165/165. Codex đọc lại, bổ sung xử lý `Infinity`, chuyển test sang `node:test` và chạy lại 166/166. Đây là phần AI sinh và tích hợp có review; chưa có phần sinh viên tự sửa hay nghiệm thu UI trên Cốc Cốc. Analytics gateway chưa có dữ liệu nên chưa xác định model nền/hạn mức miễn phí. Chi tiết và việc còn lại ở `docs/ai-development/TEST-REPORT.md`, `HANDOFF.md` và mục 029 trong nhật ký prompt. Không có commit/PR hoặc khóa API được đưa vào repo.

## Prompt 030 · 02/12/2026 · Hỏi tình trạng model trong VS Code

Codex đọc lại registry và kiểm tra extension hiện có: Kilo Code 7.8.40, Claude Code và Antigravity đều xuất hiện trong VS Code. Với FreeLLMAPI, mới cấu hình custom provider trong Kilo và thử tuyến `auto`; 338 mục lấy được bằng Fetch models chưa phải model đã cài và hoạt động từng cái. Chưa xác định model nền/hạn mức miễn phí của `auto`. Lượt này chỉ kiểm tra và trả lời, không thay đổi cấu hình hoặc code. Xem mục 030 của `docs/prompts-log.md`.

## Prompt 031–032 · 03/12/2026 · Mở rộng cấu hình model và tiếp tục cài

Codex kiểm tra lại FreeLLMAPI Analytics: 14 lượt Kilo Code dùng `kilo-auto/free` thành công trước đó, khác với màn “Chưa có dữ liệu” quan sát ban đầu. Đã sao lưu cấu hình Kilo rồi thêm Nemotron 3 Ultra 550B, Qwen3.5 397B, Qwen3.8 27B và GPT-OSS 120B vào custom provider FreeLLMAPI, đặt `freellmapi/auto` làm mặc định. JSON hợp lệ, gateway cục bộ đang chạy, cấu hình Codex không đổi. Sau đó sao lưu lần nữa và bỏ provider `openai-compatible` cũ từng trả 401. Phiên nháp VS Code vẫn hiển thị provider cũ; chưa xác minh phiên mới đã nạp mặc định. Không có phần sinh viên tự sửa, commit/PR hoặc tác vụ code mới do bốn model này thực hiện. Xem mục 031–032 của nhật ký prompt.

## Prompt trung gian 033 · 03/12/2026 · Thử model kết nối

Codex gửi prompt thử không nhạy cảm “Trả lời đúng một từ: OK” trong FreeLLMAPI Playground, lần lượt chọn Nemotron 3 Ultra, Qwen3.8 27B và `auto`. Cả ba yêu cầu đều thất bại vì timeout tới upstream; tuyến `auto` đã thử AI Horde, Kilo và OVH. HTTPS trực tiếp từ máy tới Kilo, OVH và GitHub cũng timeout, còn Google trả 200; chưa đủ bằng chứng kết luận provider hỏng toàn cục. Lọc danh mục cho thấy 12 model có khả năng gọi công cụ đều qua Kilo hoặc OVH. Qwen3.5 397B và GPT-OSS 120B chưa được thử độc lập. Không có code AI sinh trong lượt thử này, không giao tác vụ mới khi model không trả lời. Tài liệu kiểm thử và registry đã được cập nhật; nhóm cần thử lại và review trước khi dùng model cho repo.

## Prompt 034 · 03/12/2026 · Tóm tắt cài đặt FreeLLMAPI

AI đọc lại tài liệu dự án và tóm tắt trạng thái cài đặt, cấu hình, kết quả kiểm thử và giới hạn cho nhóm. Lượt này chỉ trả lời câu hỏi; không cài thêm phần mềm, sửa cấu hình, tạo code, commit hoặc PR. Xem mục 034 của `docs/prompts-log.md`.

## Prompt 035 · 03/12/2026 · Ổn định gateway và tiếp tục P4.2

Codex đọc nhiệm vụ đính kèm, quy tắc repo và tài liệu chính thức. DMG v0.16.57 khớp SHA-256 release nhưng app trong DMG lẫn Applications không qua `codesign`; chưa gửi mã nguồn qua gateway hoặc đổi ứng dụng đang chạy. Gateway localhost hoạt động; log ghi timeout/ENOTFOUND tới các upstream. 14 request lịch sử đi qua `kilo-auto/free`, chưa biết model nền hay request nào thực hiện tool. Script benchmark được tạo và kiểm tra cú pháp, chưa chạy có khóa; chưa có model READY-CODING hoặc fallback chain mới. Codex tiếp tục phát triển cục bộ P4.2 phản hồi bản chép lời thủ công, nêu rõ không chấm phát âm; 4 test mới, toàn bộ Node test 170/170. Không có kiểm thử UI/mic thật, phần sinh viên tự sửa, commit hay PR. Xem mục 035 trong `docs/prompts-log.md` và `docs/ai-development/SETUP-STATUS.md`.

## Prompt 036 · 03/12/2026 · Kiểm thử giao diện P4.2

Codex kiểm thử thật trên trình duyệt in-app: câu thiếu một từ được báo 6/7 và 86%, đổi câu xóa nháp/phản hồi, reload không lưu bản chép lời, không có lỗi console. Máy chủ test được dừng. Không thử microphone thật, không gửi request có khóa qua FreeLLMAPI và không sửa mã nguồn trong lượt này. Xem mục 036 của `docs/prompts-log.md`.

## Prompt 037 · 03/12/2026 · Hỏi khả năng dùng model hỗ trợ code

AI kiểm tra cấu hình Kilo và benchmark hiện có rồi trả lời: đã cấu hình `auto` cùng 4 model ứng viên qua FreeLLMAPI, nhưng chưa có model được xác minh READY-CODING trong tình trạng chữ ký ứng dụng và mạng hiện tại. Lượt này không cài đặt hoặc sửa code. Xem mục 037 của `docs/prompts-log.md`.

## Prompt 038–039 · 03/12/2026 · Chẩn đoán và thử lại bốn model

Theo yêu cầu kiểm tra lỗi, Codex đo DNS/HTTPS trực tiếp tới Kilo, OVH và AI Horde: kết nối hoạt động lại, không có thay đổi cấu hình nên chưa xác định nguyên nhân timeout trước đó. ZIP arm64 v0.16.57 tải từ release chính thức có SHA-256 khớp công bố nhưng app bên trong vẫn không qua `codesign --verify --deep --strict`; không cài hoặc chạy bản ZIP. Prompt trung gian công khai “Reply with exactly OK.” được gửi trên Playground tới bốn model đã cấu hình; mỗi model trả `OK` một lần. Registry, benchmark và trạng thái cài đặt ghi rõ đây chỉ là kiểm thử chat, chưa xác minh streaming/tool/sửa file và chưa model nào đạt READY-CODING. Không gửi mã nguồn, dữ liệu người học hoặc mã bí mật qua model; không có code AI sinh, phần sinh viên tự sửa, commit hay PR. Nhóm cần xác minh môi trường chạy và thử tác vụ coding nhỏ trước khi giao việc. Xem mục 038–039 trong `docs/prompts-log.md`.

## Prompt 040 · 03/12/2026 · Căn bảng tài liệu ngoài dự án

AI mở tài liệu trong Cốc Cốc, chỉnh khoảng cách dọc của bảng Google Docs và kiểm tra văn bản từng ô cùng phần ngoài bảng vẫn trùng bản gốc. Bản PDF giảm từ 9 xuống 7 trang A4. Người dùng có thể xem lại chỗ ghi chú cuối bảng. Xem mục 040 trong `docs/prompts-log.md`.

## Prompt 041 · 03/12/2026 · Khôi phục bố cục bảng

AI khôi phục định dạng đoạn và bố cục bảng theo bản gốc. Chỉ thu bớt chiều cao hàng tiêu đề và hàng ghi chú. Đối chiếu văn bản và vị trí chữ trên PDF xác nhận hàng ghi chú lên cuối trang 8, các phần còn lại ở nguyên vị trí. Xem mục 041 trong `docs/prompts-log.md`.

## Prompt 042 · 03/12/2026 · Sửa khoảng trắng do ngắt trang trong Google Docs

AI chỉnh thiết lập của ba hàng hoạt động để hàng có thể tiếp tục qua ngắt trang. Xác minh PDF đã xử lý hai khoảng trắng trong ảnh và khoảng trắng tương tự trước Hoạt động 3. Đối chiếu dữ liệu xác nhận giữ nguyên nội dung và định dạng từng ô. Xem mục 042 trong `docs/prompts-log.md`.

## Prompt 043–044 · 03/12/2026 · Xây trang chủ và làm rõ tuyến model VS Code

Người dùng yêu cầu dùng các model để xây LinguaFlow trong VS Code và hỏi tiện ích ChatGPT dùng tài khoản hay FreeLLMAPI. Codex mở đúng dự án trong cửa sổ VS Code riêng, kiểm tra Kilo nhưng chưa thể giao việc: gateway localhost ngừng lắng nghe và phiên Kilo cũ còn hiển thị provider `openai-compatible`. Không khởi chạy lại app chữ ký chưa hợp lệ hoặc gửi mã nguồn qua gateway. Codex tự tạo S01 gồm chọn cấp độ A2–C1, học liệu active/published, bốn kiểu học, lộ trình, FAQ và CTA; nối module/CSS vào trang chủ. Node test 171/171 và UI trình duyệt in-app xác nhận đổi cấp độ, FAQ, liên kết đăng ký. Chưa kiểm thử Cốc Cốc/ba viewport, chưa có code từ Kilo hay các model FreeLLMAPI trong lượt này, không có sinh viên tự sửa, commit hoặc PR. Tiện ích Codex/ChatGPT dùng tài khoản ChatGPT khi đăng nhập, tách biệt provider FreeLLMAPI của Kilo; phiên đăng nhập Codex trong cửa sổ LinguaFlow chưa được xác nhận. Xem mục 043–044 của `docs/prompts-log.md`.

## Prompt 045 · 04/12/2026 · Nghiên cứu nguồn GitHub theo tính năng

Người dùng đề xuất tìm từng source public nếu việc sao chép tính năng Studee khó. Codex rà soát module video hiện có và năm repo công khai cho transcript/YouTube, phụ đề, ghi âm, lịch ôn; xác minh README và giấy phép MIT/Apache-2.0/CC0 tương ứng. Kết quả, độ phù hợp và thứ tự áp dụng được ghi trong `docs/research/github-feature-candidates.md`. Đây là nghiên cứu và đề xuất, chưa tải/cài/tích hợp mã, chưa thử repo trên trình duyệt, chưa có phần sinh viên tự sửa hoặc nghiệm thu. Xem mục 045 của `docs/prompts-log.md`.

## Prompt 046 · 04/12/2026 · Tìm và chuyển câu trong transcript

AI viết module ES6 tìm câu tiếng Anh hoặc bản dịch tiếng Việt trong transcript, đánh dấu kết quả và nối nút/Enter với `player.seek()` có sẵn. Hyperaudio Lite là nguồn tham khảo về ý tưởng điều hướng; không chép mã hoặc cài dependency vì transcript của LinguaFlow chỉ có mốc theo câu. Kiểm thử Node đạt 172/172, kiểm tra cú pháp JS đạt. Trình duyệt in-app xác nhận kết quả khớp, tua câu và trạng thái không có kết quả; tài khoản demo trong trình duyệt thử có phát video nên tiến độ thử thay đổi. Chưa thử Cốc Cốc, YouTube thật hoặc mobile trong lượt này; không có phần sinh viên tự sửa, video OBS, commit hay PR. Xem mục 046 của `docs/prompts-log.md` và chi tiết trong `docs/research/github-feature-candidates.md`.

## Prompt 047–048 · 04/12/2026 · Quan sát Studee và phân biệt giả thuyết nguồn media

Codex thao tác thật trên Cốc Cốc với bài video Studee: câu đang phát và từ được tô màu, transcript tự cuộn, bấm từ hiện IPA/nghĩa Việt/phát âm. Cách Studee lấy MP3 hoặc phụ đề ở máy chủ chưa được xác minh. Mã LinguaFlow tự viết thẻ tra từ và tô từ theo thời gian ước lượng từ mốc câu; không sao chép source bên ngoài. Cốc Cốc xác nhận lưu từ trên bài MP4 qua tải lại; Node test 173/173. Chưa có kiểm chứng timing từng từ hoặc luồng từ trên YouTube. Xem mục 047–048 của `docs/prompts-log.md`.

## Prompt 049 · 04/12/2026 · Thử nhúng link YouTube trước khi soạn bài

Codex thêm bước thử phát link YouTube trong form giảng viên mà không yêu cầu transcript/câu hỏi. Preview chỉ chạy trên trình duyệt và không lưu; URL sai dọn khung xem thử. Điều khiển theo câu được đặt khóa khi chưa có transcript. Cốc Cốc đã hiển thị player YouTube mẫu Google for Developers và trạng thái sẵn sàng; sau chỉnh sửa, `node --check` và Node test đạt 173/173. Trạng thái khóa nút chưa được kiểm tra lại trên Cốc Cốc sau lần chỉnh cuối. Chưa có bài học YouTube mới được công bố hoặc sinh viên tự sửa; không lấy MP3/phụ đề tự động, không commit/PR. Xem mục 049 của `docs/prompts-log.md`.

## Prompt 050 · 04/12/2026 · Bàn giao giao diện Studee và nghiên cứu backend video

Codex quan sát dashboard và trang Học qua video của Studee trên Cốc Cốc ở desktop/narrow viewport, thao tác filter kênh, mốc transcript và thẻ tra từ. Phần motion chỉ mô tả trạng thái quan sát; thời lượng/easing được ghi là đề xuất chứ chưa đo. Bản tham chiếu ở `docs/design/studee-ui-reference-2026-12-04.md`; bản giao việc gồm map source và tiêu chí nghiệm thu ở `docs/ai-development/UI-HANDOFF-2026-12-04.md`. Claude Code trong VS Code đã nhận nhiệm vụ viết UI review; Qoder đã nhận nhiệm vụ triển khai UI trong đúng workspace LinguaFlow, cả hai còn chạy khi cập nhật mục này. Codex cũng đối chiếu code hiện có với tài liệu chính thức YouTube và repo Hyperaudio Lite, viết `docs/research/video-backend-plan-2026-12-04.md`. Không suy diễn backend Studee, không tích hợp thư viện công khai hoặc tải âm thanh YouTube. `npm test` đạt 173/173 trước thay đổi UI từ Qoder; chưa có kiểm thử cuối hoặc backend server. Không có phần sinh viên tự sửa, OBS, commit hay PR. Xem mục 050 của `docs/prompts-log.md`.

## Prompt 051 · 04/12/2026 · Ảnh Studee cho Qoder

Codex dùng lệnh Capture screenshot trong DevTools của Cốc Cốc để lưu bốn ảnh Studee (dashboard, thư viện video, bài học desktop và khung hẹp) vào `docs/design/studee-reference-shots/`, kèm README nêu điểm đối chiếu nút, icon, bố cục, màu và giới hạn quan sát motion/font. Ảnh chỉ là tham chiếu nội bộ; không sao chép asset vào LinguaFlow. Lúc cập nhật mục này Qoder còn chạy, chỉ dẫn bổ sung chưa được gửi. Chưa có phần sinh viên tự sửa, OBS, commit hoặc PR. Xem mục 051 của `docs/prompts-log.md`.

## Prompt 051 · 04/12/2026 · Qoder triển khai UI Studee cho LinguaFlow

Qoder đọc `AGENTS.md`, bản tham chiếu Studee và handoff, sau đó chỉ sửa `js/main.js`, `js/learning/dashboard.js`, `js/learning/video.js`, `css/style.css`, `css/video.css`: shell nhóm nav + drawer backdrop/Escape/focus, dashboard checklist thật lên đầu, thư viện có resume banner/pills/thumbnail/lọc, bài học ẩn thư viện với nút quay lại và bố cục 2 cột. Giữ nguyên API, domain, seed, player, transcript và 4 chế độ luyện; không đổi selector nên browser regression cũ vẫn chạy. Review của Claude xuất hiện trong lúc làm và đã được áp dụng theo ghi chú kiểm chứng của Codex (drawer ≤1024px, hqdefault, bài tập full-width...). `npm test` 173/173, `tests/browser/video-practice.cjs` PASS, script Playwright tạm xác nhận responsive 1440/768/390, drawer + Escape/focus, theme giữ qua reload, đổi vai trò, lọc, resume/mở/quay lại, tua transcript, thẻ tra từ, reduced motion và iframe xem thử YouTube; chưa thử Cốc Cốc, YouTube thật, focus trap đầy đủ hoặc touch target. Chi tiết ở `docs/ai-development/QODER-UI-RESULT-2026-12-04.md`; không commit/PR.

## Prompt 052 · 04/12/2026 · Đối chiếu ảnh Studee, làm lại UI và trang Talk

Qoder đọc README bốn ảnh tham chiếu và ghi chú đính chính của review, sau đó chỉnh token màu sáng/tối, icon SVG, brand, topbar/sidebar, dashboard, thư viện video và bố cục bài học theo ảnh; giữ nguyên API, LocalStorage, seed, player, transcript, tiến độ và selector của test. Trang `student-talk` mới mô phỏng phòng luyện nói nhưng bị lớp phủ “Tính năng AI đang phát triển” chặn thao tác, ghi rõ chưa gửi dữ liệu giọng nói ra ngoài. `npm test` đạt 173/173; hai browser regression PASS; ảnh Playwright 1440px/390px của dashboard, thư viện, bài `?lesson=1` và Talk không tràn ngang, không lỗi console. Đã sửa nút đóng sidebar hiện sai ở desktop, viền focus quanh tiêu đề bài học, lớp phủ Talk bị đẩy xuống dưới ở mobile và tương phản nút primary ở dark mode. Chưa thử Cốc Cốc, thiết bị thật, trình đọc màn hình, focus trap đầy đủ hoặc YouTube thật; font chưa nạp ngoài và chưa xác minh khớp Studee. Không sửa mục 050–051, không commit/push. Xem mục 052 của `docs/prompts-log.md`.

## Prompt 053–054 · 04/12/2026 · Bốn trang luyện tập mới và điều hướng theo ảnh Studee

Qoder dựng thêm bốn trang sinh viên: phát âm (24 thẻ IPA, nghe mẫu, thu giọng tối đa 30 giây trong RAM, đánh dấu tự luyện, không chấm điểm), luyện đọc (bài từ transcript/quiz hiện có, tô từ khó, thẻ tra nhanh, nghe bài, câu hỏi giải thích ngay), ngữ pháp (bốn chủ điểm A2–B2 trỏ câu quiz thật, quy tắc, ví dụ, thực hành) và từ điển (Free Dictionary API, thẻ cục bộ khi lỗi, lưu `personalWords` với nghĩa tiếng Việt do người học nhập). Thư viện đọc/ngữ pháp nằm trong `js/domain/`, không tạo seed mới; câu hỏi đọc tự soạn được đánh dấu “mẫu”. Điều hướng sinh viên được nhóm lại theo ảnh: Học, Luyện tập, Luyện tập thêm (mở/đóng), Tra cứu; không tạo liên kết giả cho các màn hình chưa có. `npm test` đạt 178/178, `tests/browser/study-pages.cjs` PASS cho đánh dấu phát âm, thẻ từ, chấm đọc/ngữ pháp, lưu từ điển, offline fallback và responsive 1440/768/390; API từ điển thật trả 200 cho “evidence”. Chưa thử Cốc Cốc, microphone thật, trình đọc màn hình hoặc toàn bộ luồng trên thiết bị thật; chưa có sinh viên tự sửa, commit hoặc PR. Xem mục 053–054 của `docs/prompts-log.md`.

## Prompt 055 · 04/12/2026 · Publish link công khai

Qoder đóng gói bản tĩnh trong `dist/` (không gồm source nội bộ, test, tài liệu), kiểm tra các trang chính trên server tĩnh, sau đó tạo và publish Qoder Sites cho LinguaFlow. Site được chuyển sang chế độ public theo yêu cầu; truy cập không đăng nhập trả 200 cho trang chủ, trang phát âm và dữ liệu mock. Link: `https://linguaflow-english-pmu3yb7kk8b.qoder.website`. Đây là nguyên mẫu frontend dùng LocalStorage và tài khoản demo, không có backend/xác thực thật; không commit/push source. Xem mục 055 của `docs/prompts-log.md`.

## Prompt 056 · 05/12/2026 · Nghiệp vụ JS trang Từ điển và Luyện phát âm

Claude (claude.ai) nhận gói source tải lên, viết hai module domain thuần (`dictionary-search.js`, `pronunciation-coach.js`) và viết lại hai trang. Từ điển: tìm khi gõ có debounce qua Mock API, cụm từ/nghĩa Việt/từ gần nghĩa, lọc loại từ và cấp độ, lịch sử tra theo người dùng, Lưu/Lưu nhanh vào `personalWords` (đồng bộ trang Thẻ từ vựng), đủ Đang tải/Rỗng/Thành công/Lỗi. Phát âm: từ + câu mẫu kèm IPA tách âm tiết và trọng âm, nghe bằng Web Speech API có file âm thanh dự phòng, ghi âm thật hoặc luyện đọc không micro, chấm mô phỏng từng mục (ghi rõ không đo độ chuẩn âm), lưu điểm cao nhất vào `progressLogs`, mẹo phát âm và chi tiết điểm ẩn sau nút. Sửa lỗi bộ lọc tính từ do `adjective`/`adj`. `npm test` 196/196; 4 test trình duyệt PASS trên Chromium headless; chưa thử Cốc Cốc, micro/giọng đọc thật. Nội dung mẹo phát âm do AI soạn, cần nhóm duyệt. Không commit/PR. Xem mục 056 của `docs/prompts-log.md`.

## Prompt 057 · 05/12/2026 · Kiểm tra lại và đẩy lên GitHub

Claude chạy trên máy người dùng, xác nhận phần Từ điển và Luyện phát âm của mục 056 đã đủ yêu cầu và hoạt động trong trình duyệt (bốn trạng thái, debounce, bộ lọc, lưu `personalWords`, mẹo ẩn, chấm từng mục), rồi commit và đẩy source lên một nhánh riêng của repo GitHub `btlweb`, không ghi đè `main` có sẵn. Chưa chạy `npm test` tại máy vì thiếu Node.js. Xem mục 057 của `docs/prompts-log.md`.
