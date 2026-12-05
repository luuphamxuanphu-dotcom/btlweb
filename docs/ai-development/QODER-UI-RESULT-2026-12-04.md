# Qoder UI result — shell, dashboard, video library, lesson · 04/12/2026

> Phạm vi: một lát cắt UI theo `UI-HANDOFF-2026-12-04.md` và bản tham chiếu `docs/design/studee-ui-reference-2026-12-04.md`. Không sửa `js/api.js`, `js/domain/`, seed `db.json`, CRUD giảng viên/admin hay module khác. Không commit/push.

## 1. File đã sửa

| File | Thay đổi chính |
|---|---|
| `js/main.js` | Shell nhóm navigation theo Học / Luyện tập / Bài tập (sinh viên) và Lớp học / Học liệu / Đánh giá (giảng viên), Hệ thống / Cấu hình (admin); topbar gọn, skip link, drawer có backdrop + `aria-expanded`; Escape đóng drawer và trả focus về nút menu; focus vào nút đóng sau khi mở; ngưỡng drawer đổi sang 1024px; `bindTheme()` đồng bộ `aria-pressed`; `render()` gỡ `nav-open` khi đổi trang. |
| `js/learning/dashboard.js` | Checklist thật `x/3` lên đầu với thanh tiến độ và một CTA chính cho bước kế tiếp; hai thẻ phụ (video, gói ôn 10 phút); 4 stat; biểu đồ/AI-3 xuống dưới. Bỏ panel gradient tím cũ. |
| `js/learning/video.js` | Thư viện có banner "Đang xem dở" từ `videoProgress` của người dùng hiện tại, pills kênh, thumbnail YouTube `hqdefault` (fallback gradient), thẻ video gọn, bộ lọc search/level/topic/scope + xóa lọc, đếm kết quả. Khi mở bài: ẩn thư viện, hiện vùng bài học có nút "← Thư viện video", tiêu đề nhận focus, bố cục 2 cột player/practice; đóng bài thì lưu tiến độ, hiện lại thư viện và focus ô tìm kiếm. Giữ nguyên id/selector cũ mà test đang dùng. |
| `css/style.css` | Sidebar 248px, topbar 64px, nhóm nav, nền trang, onboarding/shortcut/plan-nudge, dark mode cho mark hoàn thành; drawer ở ≤1024px với backdrop và chuyển visibility đúng thứ tự để focus được; vẫn giữ các breakpoint nội dung hiện có. |
| `css/video.css` | Viết lại cho resume banner, pills, tile thumbnail, lesson-top, tab practice, transcript dính, hộp tra từ, word card dùng token `--line`, iframe, dark mode và responsive 1100/760/600. Hàng tìm trong transcript chuyển sang grid để input + Trước/Tiếp nằm cùng hàng ở 390px. |

Không tạo `css/responsive.css` (dự án chưa có file này; giữ media query trong `style.css`/`video.css` để không phải sửa 16 trang HTML). Không đổi metadata HTML.

## 2. Đối chiếu với review của Claude

`docs/ai-development/CLAUDE-UI-REVIEW-2026-12-04.md` xuất hiện trong lúc đang triển khai. Đã đọc toàn bộ, gồm ghi chú kiểm chứng của Codex ở đầu file (dùng repo thực tế + handoff làm contract, không dùng selector/tên hàm bịa). Đã áp dụng các quyết định mặc định của review:

- Drawer ở ≤1024px (trước đó là 760px), backdrop, Escape, focus vào nút đóng và trả focus.
- Pills kênh lấy `channelName || sourceCredit` (qua `channelOf`).
- Thumbnail YouTube `hqdefault.jpg`, ảnh lỗi thì ẩn và giữ nền gradient.
- Word card giữ ở cột trái dưới player.
- Bài tập nằm full-width sau `.video-layout`.
- Giữ 4 chế độ luyện hiện có của `video-practice.js` (Phụ đề / Chính tả / Điền từ / Luyện nói); không thêm tab "Trò chuyện" vì module đó không thuộc phạm vi sửa.

Không cần cập nhật `tests/browser/video-practice.cjs`: các id/selector cũ (`#video-practice`, `.video-cue`, `#video-word-card`, `#video-exercises`, `#video-study`…) được giữ nguyên, nên test hiện có vẫn chạy mà không sửa.

## 3. Kết quả kiểm thử thực tế (04/12/2026)

### 3.1 Unit test

- `npm test`: **173/173 pass, 0 fail** (chạy lại sau lần chỉnh CSS cuối).

### 3.2 Browser regression có sẵn

- `tests/browser/video-practice.cjs` (Playwright, Chromium): **PASS** — dictation/cloze, hint, incomplete, mode draft, reload, skip, responsive, console.

### 3.3 Kiểm tra bổ sung bằng script tạm trong `/tmp` (không thêm vào repo)

Ba script Playwright tạm (`/tmp/ui-check.cjs`, `/tmp/ui-check2.cjs`, `/tmp/ui-check3.cjs`), chạy với Chromium qua Playwright cài tạm ở `/tmp/pw` (không thêm dependency dự án):

- Shell/dashboard/library/lesson ở 1440, 768, 390: không tràn ngang (`scrollWidth <= clientWidth`).
- Drawer: 1440 giữ sidebar 248px, không có hamburger; 1024 và 768 mở drawer có backdrop, `aria-expanded="true"`, focus vào nút đóng; Escape đóng và trả focus về nút menu.
- Theme: đổi sáng/tối đổi nền + `body.dark` + `aria-pressed`; **giữ trạng thái qua reload** (localStorage `linguaflow.theme`).
- Đổi vai trò demo sang giảng viên: chuyển trang `teacher-dashboard`, nav 3 nhóm / 5 link.
- Bộ lọc thư viện: search "Campus" còn 1 video; level A2 chỉ còn bài A2; topic trả tập con; "Xóa bộ lọc" trả lại 3 video.
- Resume → mở bài → quay lại thư viện; tua transcript; mở thẻ tra từ; lưu từ; dictation giữ nháp sau reload (browser regression có sẵn).
- Giảm chuyển động (`prefers-reduced-motion: reduce`): transition của pill/sidebar bằng 0s.
- Giảng viên: "Thử nhúng link YouTube" với `https://www.youtube.com/watch?v=aqz-KE-bpKQ` tạo iframe `youtube.com/embed/...`, trạng thái "Đã nhận link…"; không lưu bài.
- Không có lỗi console/pageerror trong các lượt kiểm tra trên.

### 3.4 Chưa kiểm chứng / giới hạn

- **Chưa thử Cốc Cốc**, chỉ Chromium. Chưa phát thật một bài YouTube mới do giảng viên công bố (chỉ xác nhận iframe nhúng được tạo).
- **Chưa có focus trap đầy đủ** trong drawer: hiện focus vào nút đóng, Escape trả focus, nhưng Tab vẫn có thể đi ra ngoài drawer (review A1 đề xuất trap; chưa làm).
- Touch target 44px chưa đo toàn bộ phần tử; word card/transcript trên thiết bị cảm ứng thật chưa thử.
- Search thư viện chỉ khớp title + description, **không** khớp tên chủ đề/kênh.
- Độ tương phản dark mode mới kiểm bằng mắt qua ảnh chụp, chưa đo contrast ratio từng cặp màu.
- Ảnh thumbnail YouTube thật cần mạng; khi ảnh lỗi đã có fallback gradient nhưng chưa thử chặn mạng.
- Chưa có phần sinh viên tự sửa, video OBS, commit/PR.

## 4. Việc nhóm cần kiểm tra tiếp

1. Mở trên Cốc Cốc ở 1440/768/390: menu, backdrop, Escape, theme, đổi vai trò, mở/đóng bài video.
2. Công bố một bài YouTube thật từ tài khoản giảng viên rồi học bằng tài khoản sinh viên; kiểm tra thumbnail, phát video, transcript và lưu tiến độ.
3. Quyết định có cần focus trap đầy đủ và touch target tối thiểu 44px cho bản nộp hay không.
4. Đối chiếu lại câu chữ tiếng Anh/tiếng Việt trên dashboard/thư viện/bài học và ghi minh chứng OBS.
