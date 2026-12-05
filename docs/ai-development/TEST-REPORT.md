# Kiểm thử môi trường multi-AI · 02/12/2026

## Kết quả đã xác minh

- FreeLLMAPI Desktop 0.16.57 đang chạy từ DMG, gateway lắng nghe `127.0.0.1:31415`. Kilo Code 7.8.40 chọn model `auto` của custom provider `FreeLLMAPI`.
- Kilo đọc file qua tool, viết `docs/ai-development/MODEL-SMOKE.md`, rồi thực hiện thay đổi code giới hạn ở `js/domain/video-time.js`, `js/learning/video.js`, `tests/video-time.test.mjs`. Kilo tự chạy `npm test` với quyền cho phép một lần: 165/165.
- Codex review và sửa helper để `Infinity` không thành chuỗi `NaN`, chuyển test sang `node:test` để tránh `process.exit` làm dừng suite. `npm test` chạy độc lập sau sửa: 166/166, fail 0.
- Tìm mẫu khóa API trong file dự án không cho kết quả. SHA-256 `~/.codex/config.toml` giữ nguyên `134cace0026486269d47f680870048099a6bf0ea670ac7de973e16b9b813d0e8`.

## Giới hạn

Analytics đọc lại ngày 03/12/2026 cho thấy 14 lượt Kilo qua `kilo-auto/free` thành công trước đó; màn “Chưa có dữ liệu” là quan sát cũ. Trong lượt thử mới, Playground gửi cùng prompt không nhạy cảm “Trả lời đúng một từ: OK”: Nemotron 3 Ultra timeout qua Kilo; Qwen3.8 27B timeout qua OVH; `auto` thử ba tuyến AI Horde, Kilo và OVH, cả ba timeout. Qwen3.5 397B và GPT-OSS 120B mới được cấu hình, chưa thử độc lập. Không giao tác vụ code mới khi upstream đang lỗi.

Kiểm tra HTTPS trực tiếp từ máy (chỉ HEAD, không gửi prompt/khóa): `api.kilo.ai` và endpoint OVH đều timeout sau 12 giây; thử ép IPv4 cũng timeout sau 8 giây. `github.com` cũng timeout, còn `www.google.com` trả HTTP 200. Vì thế không thể kết luận nhà cung cấp bị sự cố toàn cục; đường mạng hiện tại tới một số tên miền là nguyên nhân khả dĩ. Lần `curl` trong sandbox mặc định không phân giải được DNS do giới hạn sandbox, nên số liệu trên lấy từ lần chạy ngoài sandbox đã được duyệt.

Bộ lọc `Công cụ` trên danh mục FreeLLMAPI cho 12 model: 4 qua Kilo, 8 qua OVH. Vì cả hai miền upstream này đang timeout từ máy, chưa có model keyless hỗ trợ tool khác được xác minh để thay thế trong lượt này.

Chưa đo streaming API độc lập, quota, tốc độ, context hay khả năng code của bốn model mới. Trong VS Code, bản nháp Kilo cũ còn hiện provider `openai-compatible`; chưa xác nhận phiên mới sau reload dùng default `freellmapi/auto`. Chưa thao tác xác minh UI danh mục video sau sửa trên Cốc Cốc. Ứng dụng trong DMG bị `codesign --verify --deep --strict` báo chữ ký không hợp lệ dù SHA-256 DMG khớp release GitHub; bản đã chép vào Applications chưa được khởi động lại. Không xem kết quả này là chứng nhận mọi model hoặc bản cài mới hoạt động.
