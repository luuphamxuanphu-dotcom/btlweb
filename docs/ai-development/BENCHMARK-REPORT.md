# Benchmark model · 03/12/2026

Đã tạo `scripts/benchmark-freellmapi.mjs` cho T01–T05 và T07 (T03 có streaming). Script dùng prompt công khai, timeout 30 giây/request, không in khóa và không tự retry. T06, T08–T12 được ghi `not_run` để không ngộ nhận đã đạt. Chỉ chạy sau khi xác minh bản app; chưa chạy request có khóa trong lượt này.

| Model | Provider | Thành công lịch sử | Thử mới | Phân loại hiện tại |
|---|---|---:|---|---|
| `kilo-auto/free` qua `auto` | Kilo | 14 request, latency 2.718–12.149 giây, có số token input/output trong log | `auto` gần đây timeout qua AI Horde, Kilo, OVH | UNSTABLE; chưa đạt READY-CODING |
| `nemotron-3-ultra-550b` | Kilo | 0 được xác minh | 1 timeout cũ; 1 chat `OK` mới, 1.501 giây | UNSTABLE; coding/tool chưa thử |
| `qwen3.8-27b` | OVH | 0 được xác minh | 1 timeout cũ; 1 chat `OK` mới, 1.160 giây | UNSTABLE; coding/tool chưa thử |
| `qwen3.5-397b` | OVH | 0 được xác minh | 1 chat `OK`, 3.912 giây | Chat thử đạt; cần lặp lại |
| `gpt-oss-120b` | OVH | 0 được xác minh | 1 chat `OK`, 1.733 giây | Chat thử đạt; cần lặp lại |

14 request thành công được đọc từ `freeapi.log` lúc 16:14–16:21 UTC ngày 02/12. Log chỉ ghi tuyến `kilo-auto/free`; không chỉ ra model nền thực tế, không ánh xạ từng request tới thao tác tool của Kilo. Kilo từng đọc/sửa/chạy test thành công trong phiên đó, nhưng chưa thể gán chính xác mỗi thao tác cho một request cụ thể. Ngày 03/12 07:22–07:23, bốn model cấu hình đã trả lời chat đơn giản; đây mới là một lần/model, chưa có test streaming, JSON, tool hay code. Chưa có model READY-CODING được xác nhận và không thiết lập fallback chain coding mới.

Kiểm tra `node --check` với script đạt; chạy không có khóa dừng đúng bằng thông báo thiếu `FREELLMAPI_KEY`. Không chạy benchmark có khóa vì chữ ký app chưa hợp lệ. Tài liệu và số liệu là dữ liệu kiểm tra thật, không phải điểm chất lượng mô hình.
