# Bàn giao cho lượt tiếp theo

**Bổ sung 03/12/2026:** `SETUP-STATUS.md` xác nhận bản FreeLLMAPI DMG và Applications đều không qua `codesign`; instance hiện chạy từ DMG, giữ nguyên để bảo toàn dữ liệu, không gửi thêm mã nguồn qua gateway. `BENCHMARK-REPORT.md` ghi 14 request thành công lịch sử của `kilo-auto/free` nhưng model nền/tool mapping chưa xác định; script benchmark tạo xong, chưa chạy có khóa. Codex tiếp tục P4.2 đối chiếu bản chép lời thủ công trong Shadowing; không chấm phát âm. Cần test UI/microphone thật trước nghiệm thu.

Kiểm thử tiếp theo đã xác nhận UI P4.2 trên trình duyệt in-app: 6/7 từ và 86% cho câu thiếu một từ, đổi câu xóa nháp, reload không lưu bản chép lời, không có lỗi console. Microphone thật vẫn chưa kiểm thử. Máy chủ test 5179 đã dừng sau lượt thử.

Ngày 02/12/2026. Đọc `AGENTS.md`, [README môi trường](README.md), [hàng đợi](TASK-QUEUE.md) và [tiến độ video](../features/video-learning-progress.md) trước khi giao nhiệm vụ mới.

Repo là Vanilla HTML/CSS/ES6, Mock API/LocalStorage; Git `main` chưa có commit nên không báo đã có feature branch hay PR. Có 16 màn cốt lõi và module video mở rộng. P3 YouTube, dictation/cloze, nháp/điểm sau reload đã được ghi trong tài liệu video. P4.1 engine Shadowing đã tích hợp và unit test, còn kiểm thử mic thật. Danh sách 14 URL YouTube mới ở `docs/research/youtube-source-check.json`, chưa đưa hết vào UI.

Kilo qua FreeLLMAPI đã từng sửa thành công thời lượng thẻ video. Codex đã review, sửa edge case và chạy `npm test` 166/166. Ngày 03/12, ba phép thử mới ở FreeLLMAPI Playground (`nemotron-3-ultra-550b`, `qwen3.8-27b`, `auto`) đều timeout upstream; không có tác vụ code mới. Cấu hình global Kilo có bản sao lưu `~/.config/kilo/kilo.jsonc.backup-before-provider-cleanup-20261203`; default là `freellmapi/auto`, provider `openai-compatible` cũ đã bỏ khỏi bản đang dùng. Phiên nháp VS Code cũ còn hiển thị provider cũ, nên cần xác nhận phiên mới trước khi giao việc.

Bước tiếp theo: khi upstream hồi phục, thử chat/tool trong Kilo, rồi xác minh UI thư viện video và mic P4.1 bằng Cốc Cốc, kiểm tra quyền nhúng các video tham khảo. Chỉ giao mỗi lần một phạm vi tệp cụ thể, review và ghi log sau mỗi tác vụ. Không đưa API key/audio người học vào prompt.
