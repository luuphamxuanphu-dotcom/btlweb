# Hàng đợi bàn giao

**Cập nhật 03/12/2026:** ưu tiên xác minh chữ ký/bản phát hành FreeLLMAPI và đường mạng tới Kilo/OVH. Không gửi mã nguồn qua gateway hiện tại. Benchmark độc lập đã tạo nhưng chưa chạy request có khóa; xem [trạng thái cài đặt](SETUP-STATUS.md) và [báo cáo benchmark](BENCHMARK-REPORT.md). Codex tiếp tục phát triển LinguaFlow cục bộ: P4.2 đối chiếu văn bản Shadowing đã có helper, UI và test; nghiệm thu microphone và UI trình duyệt vẫn còn.

1. Sau khi xác minh bản app và kết nối upstream, mở phiên Kilo mới trong VS Code, xác nhận model thuộc `freellmapi` và thử chat/tool bằng dữ liệu không nhạy cảm. Nếu phiên nháp cũ vẫn hiện provider `openai-compatible`, đổi lựa chọn thủ công hoặc reload VS Code rồi kiểm tra lại. Bốn model cụ thể mới cấu hình chưa được chứng minh làm code; không giao tác thực trước phép thử. Một tác vụ code nhỏ qua `auto` đã chạy và được review trước lần timeout này trong [TEST-REPORT.md](TEST-REPORT.md).
2. P4.1: kiểm thử giao diện Shadowing/thu âm với Cốc Cốc thật, quyền mic và mốc 30 giây; kiểm tra cleanup khi đổi câu/tab, không lưu Blob vào LocalStorage. Unit test gần nhất 166/166; chưa xác nhận native mic.
3. Video tham khảo: 14 URL đã khớp tiêu đề/kênh qua YouTube oEmbed trong `docs/research/youtube-source-check.json`. Kiểm tra quyền nhúng rồi đưa vào danh mục xem, không gán transcript/bài tập tự bịa. Studee hiện timeout nên chưa thể cam kết đây là toàn bộ thư viện.
4. S01 trang đầu: prompt đã giao ChatGPT trong Cốc Cốc, chờ gói mã, review/tích hợp/test. Bộ prompt ở `docs/features/studee-rollout/prompts.md`.

Mỗi lần bàn giao cần ghi: input, file được phép sửa, kết quả, kiểm thử thực tế, giới hạn và nhiệm vụ tiếp theo. Repo hiện ở `main` nhưng chưa có commit; không báo có nhánh feature/PR trước khi tạo thật.
