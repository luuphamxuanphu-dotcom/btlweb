# Model registry · 03/12/2026

| Model / tuyến | Cấu hình trong Kilo | Kiểm chứng thực tế | Dùng cho nhiệm vụ code lúc này |
|---|---|---|---|
| `auto` qua `freellmapi` | Mặc định trong `~/.config/kilo/kilo.jsonc` | Trước đó Kilo đọc/ghi file và chạy test; Analytics ghi 14 lượt `kilo-auto/free` thành công. Lần thử mới trên Playground: cả 3 tuyến dự phòng timeout. | Chờ kết nối nhà cung cấp ổn định rồi thử lại trong một phiên Kilo mới. |
| `nemotron-3-ultra-550b` | Đã thêm vào provider `freellmapi` | Trước đó timeout; ngày 03/12 07:22 trả `OK` qua Kilo, log latency 1.501 giây. | Chat thử đạt; chưa kiểm thử coding/tool lặp lại. |
| `qwen3.8-27b` | Đã thêm vào provider `freellmapi` | Trước đó timeout; ngày 03/12 07:23 trả `OK` qua OVH, log latency 1.160 giây. | Chat thử đạt; chưa kiểm thử coding/tool lặp lại. |
| `qwen3.5-397b` | Đã thêm vào provider `freellmapi` | Ngày 03/12 07:22 trả `OK` qua OVH, log latency 3.912 giây. | Chat thử đạt; chưa kiểm thử coding/tool lặp lại. |
| `gpt-oss-120b` | Đã thêm vào provider `freellmapi` | Ngày 03/12 07:23 trả `OK` qua OVH, log latency 1.733 giây. | Chat thử đạt; chưa kiểm thử coding/tool lặp lại. |
| `auto` qua `openai-compatible` cũ | Đã bỏ khỏi cấu hình đang dùng, có bản sao lưu | Trước đó trả `401 Invalid API key`. | Không dùng. |

`/v1/models` từng hiển thị 338 mục trong Kilo Fetch models; đây là danh mục, không phải 338 model đã hoạt động. Bốn model cụ thể ở trên mới là cấu hình ứng viên. Trong VS Code, một bản nháp phiên cũ vẫn hiện `openai-compatible`; [tài liệu Kilo](https://kilo.ai/docs/customize/custom-modes) nói lựa chọn thủ công của phiên có thể ghi đè mặc định. Chưa xác minh phiên Kilo mới sau reload chọn đúng `freellmapi/auto`.

Đã lọc trực tiếp danh mục FreeLLMAPI theo khả năng gọi công cụ: cả 12 model hiện ra đều thuộc `kilo` (4) hoặc `ovh` (8). Các nguồn keyless khác không có model tool-capable trong bộ lọc này tại thời điểm kiểm tra, nên không có tuyến thay thế đã xác minh để giao tác vụ sửa file.

FreeLLMAPI vẫn lắng nghe `127.0.0.1:31415`. Lần kiểm tra mới, DNS và HTTPS tới Kilo/OVH/AI Horde đã hoạt động lại; không thay đổi cấu hình mạng. Timeout cũ phù hợp với sự cố kết nối tại thời điểm đó nhưng chưa xác định được nguyên nhân gốc. Bốn model mới đạt một phép thử chat không nhạy cảm, chưa đạt ngưỡng READY-CODING hay khả năng ổn định nhiều lần. Không gán vai trò Coding/Reasoning/QA trước khi thử tool và sửa code thành công trên bản app đã xác minh. Không ghi khóa API trong repo.
