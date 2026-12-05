# Môi trường AI phát triển LinguaFlow

Kiểm tra đến 03/12/2026. Codex Desktop dùng cấu hình OpenAI hiện có; Kilo Code trong VS Code dùng provider riêng `FreeLLMAPI` tại `http://127.0.0.1:31415/v1`. Không đưa khóa vào repo hoặc frontend. FreeLLMAPI là gateway local, nhưng prompt gửi tới model bên ngoài vẫn có thể rời máy.

## Máy và ứng dụng

macOS 27.2 arm64; Node 24.22.0, npm 11.19.1, Git 2.54.0, VS Code 1.148.0. Kilo Code extension `kilocode.kilo-code` 7.8.40. FreeLLMAPI Desktop 0.16.57 đã chép vào Applications từ DMG chính thức; SHA-256 DMG khớp digest GitHub `a4938c5742759fb2a65fe77f817a8861fa13edbaa089d3458c3a9d0b0bba6515`. Bản đang chạy tại thời điểm kiểm tra vẫn là tiến trình từ DMG, gateway lắng nghe `127.0.0.1:31415`. Chưa thử khởi động lại từ Applications. Lệnh `codesign --verify --deep --strict` báo chữ ký không hợp lệ trên ứng dụng trong DMG; không tắt Gatekeeper để bỏ qua. Kiểm tra lại trước khi tin cậy bản cài mới.

## Kết nối đã thử

Trong FreeLLMAPI Keys có 7 provider cấu hình: 5 nguồn model keyless (HAL-X, AI SENSE, Kilo Gateway, OVH AI Endpoints, AI Horde) và 2 nguồn search (Parallel, Keenable). Đây là trạng thái UI, chưa xác minh hạn mức hay chất lượng từng provider. Kilo lấy được 338 mục qua Fetch models; `auto — FreeLLMAPI` từng đọc `AGENTS.md`, `package.json`, tạo `MODEL-SMOKE.md` và thực hiện một sửa code nhỏ. Analytics sau đó ghi 14 lượt `kilo-auto/free` thành công. Ngày 03/12 đã thêm bốn model ứng viên vào `~/.config/kilo/kilo.jsonc`, đặt `freellmapi/auto` làm mặc định và sao lưu rồi bỏ provider `openai-compatible` cũ từng trả 401. Lần thử mới trên Playground cho thấy Nemotron, Qwen3.8 và `auto` đều timeout tại các nhà cung cấp ngoài. Xem [model registry](MODEL-REGISTRY.md).

Codex config SHA-256 trước và sau: `134cace0026486269d47f680870048099a6bf0ea670ac7de973e16b9b813d0e8`. Không chạy `setup-codex`, không sửa `auth.json`. Sau tác vụ code nhỏ và review của Codex, `npm test` đạt 166/166. Xem [báo cáo kiểm thử](TEST-REPORT.md) và [bàn giao](HANDOFF.md).

## Quy trình nhóm

1. Lead Reviewer (Codex chính thức) đọc `AGENTS.md`, [trạng thái video](../features/video-learning-progress.md) và [hàng đợi](TASK-QUEUE.md), chia nhiệm vụ thành một module có tiêu chí nghiệm thu.
2. Architect xác định hợp đồng dữ liệu và ranh giới file. Frontend/Logic Developer chỉ sửa file được giao. QA thử tình huống biên, Security Reviewer xem XSS, khóa, quyền mic; UI/UX xem responsive; Writer cập nhật tài liệu. Đây là **vai trò và prompt bàn giao**, chưa phải 8 agent tự chạy đồng thời.
3. Model Kilo chỉ được giao code sau khi kiểm thử chính model đó với chat, đọc file, ghi file và tool. Khi upstream timeout, dừng giao việc cho model đó và dùng phần code đã xác minh hoặc chờ thử lại. Lead Reviewer xem diff, chạy test, tích hợp rồi ghi `docs/prompts-log.md` và `docs/ai-usage-report.md`. Không auto merge/push.
4. Lỗi 401/403: kiểm tra provider đang chọn và khóa, dừng retry. Lỗi 429: chờ giới hạn rồi thử model miễn phí đã xác minh; không tự chuyển sang trả phí. Không đưa dữ liệu người học hoặc audio cho model bên ngoài.

Nguồn cấu hình: [FreeLLMAPI Desktop](https://github.com/tashfeenahmed/freellmapi/blob/main/desktop/README.md), [CLI/agents](https://github.com/tashfeenahmed/freellmapi/blob/main/docs/en/clients/02-supported-agents.md), [Kilo OpenAI Compatible](https://kilo.ai/docs/ai-providers/openai-compatible).
