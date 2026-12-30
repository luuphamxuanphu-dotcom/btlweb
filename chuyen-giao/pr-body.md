<!-- claude-projects-attribution: {"github_login":"luuphamxuanphu-dotcom"} -->

Rà soát backend trước khi đưa lên máy chủ và giảm dung lượng tải web. Nhánh này nối tiếp PR 24, nên gộp PR 24 trước. PR có dùng AI hỗ trợ, ghi ở Prompt 160.

## Lỗi đã sửa
- Sau proxy HTTPS, mọi người có chung một địa chỉ: 25 lần sai mật khẩu bất kỳ sẽ khóa đăng nhập cả lớp. Giờ giới hạn theo tài khoản (10 lần) và theo địa chỉ thật (150 lần) trong 10 phút.
- Một người tải video chậm làm người khác không tải hoặc nhận dạng giọng nói được. Giờ chỉ bước xử lý mới xếp hàng.
- AI học thử và gợi ý phụ đề chưa có giới hạn, có thể dùng hết hạn mức chung.
- Gửi `null` hoặc `Origin: null` gây lỗi 500. Giờ trả 400 hoặc 403.
- Lỗi 500 không để lại nhật ký. Giờ ghi mã yêu cầu và vị trí lỗi, không ghi nội dung người học.
- Video mẫu không trả khoảng byte, trong khi Safari cần để phát video.

## Dung lượng tải (Chromium, 1280 px)
| Trang | Lần đầu | Mở lại |
|---|---|---|
| Trang chủ | 2253 → 1174 KB | 2233 → 8 KB |
| Tổng quan sinh viên | 1857 → 753 KB | 1772 → 41 KB |
| Tổng quan giảng viên | 1421 → 702 KB | 1336 → 36 KB |

Không sửa mã giao diện trong `js/`, `css/`, `pages/`. Chỉ nén lại 8 ảnh, giữ nguyên tên tệp.

## Đã kiểm tra
- `npm test`: 304/304, gồm 7 kiểm thử mới trong `tests/release-ready.test.mjs`.
- 30 màn theo 4 vai trò không có lỗi JavaScript hoặc HTTP.
- 12 kịch bản trình duyệt có sẵn đạt trên mã mới, gồm `acceptance`, `shared-coursework`, `grammar-cms`, `teacher-edits`.

## Chưa kiểm tra
Docker bản đầy đủ, Whisper, bộ dịch, YouTube, AI và email thật, Safari thật, máy Arm.

## Người review nên xem
`backend/static-files.js`: import map, ETag, và vì sao `db.json` phải là `private`. Cấu hình `LF_PROXY_HOPS` ở `docs/host-server.md`.
