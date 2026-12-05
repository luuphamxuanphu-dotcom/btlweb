# 04 · Danh sách chức năng tương tác

> Tài liệu kiểm thử & bàn giao: từng màn hình làm được gì, hệ thống dùng chung, lược đồ dữ liệu, kịch bản demo, kết quả kiểm thử responsive/accessibility và các đơn giản hoá đã biết.

Liên quan: [02 · Hệ thống thiết kế](02-he-thong-thiet-ke.md) · [03 · Handoff Figma](03-figma-handoff.md)

---

## 1. Kiến trúc tương tác

- **SPA thuần HTML/CSS/JS**, không bundler, không framework; chạy trực tiếp `index.html` qua `file://` hoặc static server.
- **Hash router** (`#/dashboard`, `#/listen`…), mỗi route khai báo `view`, `title`, `full` (landing/onboarding/placement), `focus` (practice ẩn topbar/mobile nav), `nav` (mục nav active).
- **Guard**:
  1. Chưa có hồ sơ → mọi route nội bộ chuyển `#/onboard`.
  2. Có hồ sơ nhưng `placementDone = false` → chuyển `#/placement`.
- **Lifecycle view**: `render(ctx) → HTML`, `mount(root)` gắn sự kiện, `unmount()` dọn timer/speech. Sự kiện uỷ quyền trên `root`, state module-level được reset trong `render/mount`.
- **Điều hướng** bằng `LF.router.nav(route)`; đổi theme bằng attribute `data-theme` trên `<html>`.

---

## 2. Bản đồ route

| Route | Màn hình | Loại | Guard |
| --- | --- | --- | --- |
| `#/` | Landing | Full | – |
| `#/onboard` | Cá nhân hóa 5 bước | Full | – |
| `#/placement` | Kiểm tra đầu vào | Full | Cần hồ sơ |
| `#/dashboard` | Tổng quan | App | Cần hồ sơ + placement |
| `#/path` | Lộ trình | App | Cần hồ sơ + placement |
| `#/listen` | Luyện nghe | Focus | Cần hồ sơ + placement |
| `#/speak` | Luyện nói | Focus | Cần hồ sơ + placement |
| `#/read` | Luyện đọc | Focus | Cần hồ sơ + placement |
| `#/write` | Luyện viết | Focus | Cần hồ sơ + placement |
| `#/chat` | Hội thoại AI | Focus | Cần hồ sơ + placement |
| `#/rewards` | Phần thưởng | App | Cần hồ sơ + placement |
| `#/pron` | Luyện phát âm IPA | App | Cần hồ sơ + placement |
| `#/flashcards` | Thẻ từ vựng (Leitner) | App | Cần hồ sơ + placement |
| `#/exams` | Luyện đề IELTS/TOEIC/CEFR | App | Cần hồ sơ + placement |
| `#/grammar` | Ngữ pháp & sổ lỗi sai | App | Cần hồ sơ + placement |
| `#/dictionary` | Từ điển | App | Cần hồ sơ + placement |
| `#/focus` | Phòng tự học | App | Cần hồ sơ + placement |
| `#/planner` | Lịch học 7 ngày | App | Cần hồ sơ + placement |
| `#/pricing` | Gói học | App | Cần hồ sơ + placement |
| `#/profile` | Hồ sơ | App | Cần hồ sơ + placement |

---

## 3. Chức năng từng màn hình

### 3.1. Landing (`#/`)

| Thao tác | Kết quả |
| --- | --- |
| `Bắt đầu miễn phí` | Có hồ sơ → Dashboard; chưa có → Onboarding |
| `Khám phá bản demo` | Tạo ngay hồ sơ **Minh Anh** (Adults, B1, daily, travel+food, 20 phút, visual, đã placement) → Dashboard |
| 4 thẻ độ tuổi (Nhi đồng / Thiếu niên / Người lớn / Chuyên nghiệp) | Vào Onboarding với tuổi chọn trước; theme đổi ngay khi chọn bước 1 |
| Link demo trên header, CTA cuối trang | Tạo/mở hồ sơ demo |
| CTA "Bắt đầu" trong khối cách học / dải CTA | Onboarding |

Landing có: hero + thẻ tuổi, proof numbers, 3 bước học, bảng so sánh lộ trình, testimonial, CTA band, footer ghi chú dữ liệu cục bộ.

### 3.2. Onboarding (`#/onboard`)

5 bước, thanh tiến độ + nhãn bước, nút Quay lại/Tiếp tục, thẻ "Dùng hồ sơ demo".

| Bước | Nội dung | Điều kiện Tiếp tục |
| --- | --- | --- |
| 1 · Độ tuổi | Tên (2–24 ký tự) + 4 nhóm tuổi | Tên ≥2 ký tự **và** đã chọn tuổi |
| 2 · Mục tiêu | 4 mục tiêu (daily/travel/career/exam) | Đã chọn |
| 3 · Trình độ | 6 mức A1–C2 + "Chưa biết" | Đã chạm chọn (kể cả "Chưa biết") |
| 4 · Sở thích | Chip chọn 2–5 | ≥2 sở thích |
| 5 · Nhịp học | Phút/ngày (10–60) + phong cách học | Đủ cả hai |

- Đổi tuổi → đổi theme tức thì (xem trước cá nhân hóa).
- Hoàn tất → tạo hồ sơ (`placementDone=false`) → chuyển Placement.
- "Dùng hồ sơ demo" → tạo Minh Anh, đánh dấu placement xong → Dashboard.
- Quay lại ở bước 1 → Landing.

### 3.3. Placement (`#/placement`)

- **Intro**: mô tả 10 câu · 12 phút · 4 kỹ năng; `Bắt đầu` / `Bỏ qua` (giữ trình độ tự khai, đánh dấu hoàn tất → Dashboard).
- **Quiz**: 10 câu (ngữ pháp, từ vựng, nghe, đọc), đồng hồ đếm ngược **720s**, cảnh báo đỏ ≤120s, hết giờ tự nộp.
- Câu nghe có nút phát TTS; câu đọc có đoạn văn; chọn đáp án A–D; `Trước`/`Tiếp`; nhảy câu qua dải số; thoát có modal xác nhận.
- **Kết quả**: điểm/10, vòng %, xếp hạng trình độ (`0–2 A1 · 3–4 A2 · 5–6 B1 · 7–8 B2 · 9 C1 · 10 C2`), phân rã 4 kỹ năng, lộ trình đề xuất, CTA Vào tổng quan / Xem lộ trình / Làm lại.
- Kết quả ghi `profile.level`, `placementDone=true`; confetti + SFX.

### 3.4. Dashboard (`#/dashboard`)

| Khối | Tương tác |
| --- | --- |
| Hero chào theo giờ + mục tiêu ngày | Count-up XP/chuỗi; progress mục tiêu; CTA tiếp tục đúng bài kế tiếp |
| 4 stat card | XP & cấp (400 XP/cấp), chuỗi ngày, từ vựng, độ chính xác; count-up khi vào |
| **Hôm nay cần học gì** | 5 hàng do `todayPlan()` chọn: ôn thẻ đến hạn, bài kế tiếp, phát âm, mini test, nghe; hàng đầu nổi bật nút `Bắt đầu`; các hàng khác `Mở`; link `Xem lịch` |
| **Bậc học** | 80 XP/bậc, tên bậc (Người khởi đầu → Người dẫn đường), 8 pip, % tới bậc sau, link quà |
| **Tiến độ từng tính năng** | 7 hàng (thẻ, phát âm, luyện đề, nghe, đọc, ngữ pháp, nói AI) với thanh %; bấm mở đúng công cụ |
| **Quick actions** | 4 tile: Ôn N thẻ, Phát âm IPA, Luyện đề, Từ điển |
| "Tiếp tục hành trình" | Nút `Học tiếp` mở đúng loại bài kế tiếp theo `pathDone`; link lộ trình |
| Biểu đồ tuần | 7 cột XP, cột hôm nay gradient, animate chiều cao |
| Nhiệm vụ hôm nay | 4 nhiệm vụ; đủ điều kiện → `Nhận xu`; nhận xong thay pill "Đã nhận", +xu, confetti, cập nhật quỹ xu |
| Kỹ năng (radar) | SVG radar 5 trục theo tiến độ từng kỹ năng |
| Bảng xếp hạng | Top 5 seeded, highlight "Minh Anh" |
| Sổ tay từ vựng | Nút nghe phát âm; nút `+` mở modal nghĩa/IPA/ví dụ, nghe lại, link luyện đọc |
| Bài đọc gợi ý | Mở bài đọc theo chủ đề |

### 3.5. Lộ trình (`#/path`)

- 5 unit · 13 bài (nghe/nói/đọc/viết/chat/checkpoint), mỗi bài có XP, thời lượng, trạng thái **done/current/locked** theo `pathDone`.
- Nhấn bài **locked** → toast "Hãy hoàn thành bài trước…" + SFX sai.
- Nhấn bài mở **modal xem trước**: kỹ năng, XP, thời lượng, trình độ, mô tả; `Bắt đầu học` điều hướng đúng màn practice; bài đã xong vẫn học lại được (vẫn tính XP – demo).
- **Checkpoint** (bài 13): modal 3 câu B1/B2 (nghe/đọc/ngữ pháp), chọn đáp án, nghe audio; nộp khi đủ 3 câu; đúng ≥2 → +XP, +30 xu, confetti, modal kết quả; sai → gợi ý ôn lại; có thể làm lại.
- Unit 2 đổi chủ đề theo mục tiêu/sở thích (`buildPath`).

### 3.6. Luyện nghe (`#/listen`)

- 3 bước: 2 trắc nghiệm + 1 chính tả; audio TTS phát lại không giới hạn, waveform động.
- Chọn đáp án → `Kiểm tra` → tô đúng/sai + giải thích; chính tả so khớp độ tương đồng, đạt **≥80%**.
- `Gợi ý` bật/tắt hộp gợi ý theo từng bước.
- Kết quả: số câu đúng, điểm, nhận xét; `Luyện lại` reset; hoàn tất +25 XP +5 xu, confetti.
- Thoát giữa bài → về lộ trình.

### 3.7. Luyện nói (`#/speak`)

- 3 câu mẫu (đặt đồ uống, hỏi đường, hội thoại công việc), mỗi câu có IPA, nghĩa, mẹo nối âm.
- `Nghe mẫu` phát TTS; `Ghi âm` dùng SpeechRecognition nếu có, nếu chạy `file://` hoặc trình duyệt không hỗ trợ → **giả lập ghi âm** rồi cho nhập câu đã nói.
- Chấm theo độ tương đồng từng từ, hiển thị % và từ đúng/sai; điểm trung bình → XP 20/25/30; lưu kết quả từng câu.
- Kết quả: điểm từng câu, nhận xét, CTA lộ trình / luyện lại / hội thoại AI.
- Mic pulse khi ghi âm, nút dừng rõ ràng.

### 3.8. Luyện đọc (`#/read`)

- Bài đọc theo chủ đề cá nhân hóa (travel/tech/food…), 3 đoạn; từ mới gạch chấm.
- Chạm từ → modal nghĩa, IPA, ví dụ, nghe phát âm, tự thêm vào **sổ tay** (đếm tăng).
- Nút loa mỗi đoạn → đọc toàn đoạn.
- `Đã đọc xong · Làm 2 câu hỏi` → quiz 2 câu; chọn đáp án, kiểm tra, giải thích; `Đọc lại` quay về bài.
- Kết quả +25 XP +5 xu; luyện lại.

### 3.9. Luyện viết (`#/write`)

- Đề bài theo mục tiêu (travel/career/daily), yêu cầu 60–90 từ.
- Vùng soạn thảo + đếm từ trực tiếp, thanh tiến độ theo khoảng từ; chip từ khóa chèn nhanh; checklist gợi ý.
- `Nhận góp ý`: kiểm tra lời chào/kết thư, từ khóa, độ dài, cấu trúc; vòng điểm + danh sách check; gợi ý cải thiện.
- `Xem bài mẫu` bật/tắt; `Viết lại` giữ nội dung; nộp bài đạt → +XP +5 xu.
- Ghi chú "chỉ lưu trong phiên này" – không lưu bài viết vào localStorage.

### 3.10. Hội thoại AI (`#/chat`)

- 3 kịch bản: quán cà phê (A2), sân bay (A2–B1), phỏng vấn (B2) – chọn theo mục tiêu.
- Chat nhập vai: gia sư gửi câu + gợi ý; người học chọn câu trả lời hoặc tự gõ.
- Chọn câu chất lượng `good` +2 điểm phản xạ, `ok` +1; tự gõ so khớp độ tương đồng (≥45% hoặc có mẫu lịch sự) để phân loại.
- Hiệu ứng "đang gõ" ~950ms; nút nghe lại từng câu; công tắc hiện/ẩn bản dịch tiếng Việt.
- Kết thúc → tổng kết số lượt, điểm, nhận xét; +XP kịch bản +10 xu; làm lại / chọn kịch bản khác / về lộ trình.

### 3.11. Phần thưởng (`#/rewards`)

| Khối | Tương tác |
| --- | --- |
| Tổng quan xu/XP/chuỗi | Count-up, pill cập nhật sau khi nhận |
| Nhiệm vụ ngày | 4 nhiệm vụ theo tiến độ thật; đủ → nhận xu; đã nhận → pill xanh |
| Thử thách tuần | Học ≥5/7 ngày → `Nhận +100 xu`; đã nhận → "Đã nhận 100 xu"; chưa đủ → hiển thị phần thưởng |
| Huy hiệu | 10 huy hiệu, mở theo điều kiện (bài đầu tiên, streak 7/30, 1000 XP, 3 bài nghe, 1 nói, 2 đọc, 1 viết, 1 chat, học sau 22h); hiển thị mờ/khoá nếu chưa đạt |
| Cửa hàng | 4 vật phẩm (băng chuỗi 120, khung avatar 80, x2 XP 150, Aurora 200); mua trừ xu, lưu `owned`; khung avatar áp dụng thật, các vật phẩm khác là demo |
| Bảng xếp hạng | Top 5 seeded |
| `Đổi quà` | Cuộn mượt tới cửa hàng |

### 3.12. Hồ sơ (`#/profile`)

- Hero: avatar (khung nếu đã mua), tên, tuổi, mục tiêu, cấp/XP, nút đổi tên.
- **Đổi tên**: modal, validate 2–24 ký tự, lưu và render lại.
- **Nhóm tuổi**: 4 thẻ, đổi theme ngay, toast xác nhận.
- **Mục tiêu**: 4 lựa chọn, đổi nội dung gợi ý.
- **Sở thích**: chip 1–4 (giữ tối thiểu 1, tối đa 4 khi chỉnh ở hồ sơ).
- **Nhịp học**: 10/20/30/45/60 phút → cập nhật `dailyGoal` (20/40/60/90/120 XP).
- **Phong cách học**: 4 kiểu.
- **Giao diện**: segmented Sáng / Tối / Theo hệ thống → `setTheme()`, đổi `data-surface` ngay, toast xác nhận.
- **Cài đặt**: công tắc âm thanh, công tắc chuyển động; hiển thị trình độ + nút kiểm tra lại; cấp/XP và XP tới cấp sau.
- **Đặt lại dữ liệu**: modal cảnh báo → xoá `linguaflow.v1`, về Landing.

### 3.13. Luyện phát âm IPA (`#/pron`)

- **Thư viện**: 8 nhóm âm khó (TH, R–L, trọng âm, đuôi -ed/s…), mỗi thẻ hiện cặp IPA và tên nhóm; thẻ đang mở có viền primary.
- **Chi tiết âm**: sơ đồ miệng SVG, mô tả khẩu hình, mẹo cho người Việt, cặp âm dễ lẫn, 4 từ mẫu kèm IPA + nghĩa.
- **Nghe mẫu 3 tốc độ**: 0.6× / 1× / 1.2× bằng `LF.speech.speak`; nút có trạng thái `playing`.
- **Ghi âm**: dùng `SpeechRecognition` nếu có; chấm bằng độ tương đồng với từ mẫu, hiện điểm + nhận xét. Khi trình duyệt không hỗ trợ/`file://` → mô phỏng sau ~0.9s để luồng demo không gãy.
- **Hoàn thành**: lần đầu +20 XP +5 xu; luyện lại +8 XP. Có nút chuyển âm kế và link sang Luyện nói câu dài.
- Danh sách "đã luyện" giữ trong phiên xem, không ghi localStorage (demo).

### 3.14. Thẻ từ vựng — Leitner (`#/flashcards`)

| Khối | Tương tác |
| --- | --- |
| Thư viện | 3 bộ seed (Du lịch, Công việc, Đời sống) + bộ "Từ đã lưu" nếu bạn lưu từ điển; mỗi bộ hiện số thẻ, đến hạn, đã nhớ |
| Tạo bộ | Modal nhập tên (≥3 ký tự) → tạo bộ 4 thẻ ngẫu nhiên từ từ điển, thêm ngay vào thư viện (chỉ trong phiên) |
| Thiết lập vòng | Modal chọn cách ôn (Lật thẻ / Trắc nghiệm / Tự luận / Ghép thẻ) và 5 / 10 / 20 thẻ; thẻ đến hạn xếp trước |
| Lật thẻ | Mặt trước từ + IPA + nút nghe; lật xem nghĩa, định nghĩa, ví dụ; đánh giá Chưa thuộc / Đã nhớ / Quá dễ |
| Trắc nghiệm | 4 lựa chọn nghĩa, tô đúng/sai + giải thích; đúng tự lên hộp |
| Tự luận | Nhập lại từ tiếng Anh, Enter để kiểm tra; so khớp không phân biệt hoa thường |
| Ghép thẻ | Nhóm 4 cặp từ–nghĩa, chọn lần lượt, đếm lỗi; xong nhóm chuyển nhóm kế |
| Hộp Leitner | Vàng (1 ngày) → Ngọc (3) → Lá (7) → Tím (14); sai về hộp vàng, đúng lên hộp kế, "Quá dễ" lên tím |
| Kết quả | Vòng % chính xác, số đúng/sai, XP = 10 + 2×số đúng, +5 xu, confetti; lưu `cards` (box + due) vào localStorage |

### 3.15. Luyện đề (`#/exams`)

- **Danh sách**: 3 đề — IELTS Academic Reading (15 phút, 6 câu, 3 passage), TOEIC Listening & Reading (12 phút, 6 câu công sở), CEFR B1 (10 phút, 6 câu ngữ pháp/từ vựng).
- **Đang làm**: đồng hồ đếm ngược, thanh tiến độ, passage (nếu có), 4 đáp án A–D, `Trước`/`Tiếp`, dải số câu (current/answered), nút thoát có modal xác nhận.
- **Tự lưu & hết giờ**: mỗi lựa chọn ghi ngay vào `answers`; hết giờ tự nộp, khóa đáp án; đồng hồ đổi tone khi còn ≤5 phút / ≤2 phút.
- **Chấm**: IELTS → band ước tính 8.5/7.5/6.5/6.0/5.5/5.0 + ≈B2/B1/A2; TOEIC → 300 + %×6.9 trên 990; CEFR → B2/B1/A2/A1.
- **Lưu lỗi**: mọi câu sai được ghi vào sổ lỗi với `kind: exam`, đáp án đúng + giải thích + route `exams`.
- **XP**: IELTS +40, TOEIC/CEFR +30, +8 xu; kết quả có review câu sai và làm lại.

### 3.16. Ngữ pháp & sổ lỗi sai (`#/grammar`)

- **Học ngữ pháp**: 6 chủ điểm (hiện tại hoàn thành vs quá khứ đơn, câu điều kiện, bị động, mệnh đề quan hệ…); accordion công thức, giải thích, 2 ví dụ có nút nghe.
- **Quiz nhanh**: 1 câu/chủ điểm; đúng +15 XP +3 xu và gắn "Đã luyện"; sai tự lưu vào sổ lỗi `kind: grammar`.
- **Sổ lỗi**: tab có badge số lỗi đến hạn; mỗi hàng hiện câu sai, đáp án đúng, giải thích, nhãn "Đến hạn"/"Đã hẹn", nút mở dạng luyện và nút gỡ.
- **Nạp lỗi mẫu**: 3 lỗi từ `mistakeBank` với `due = hôm nay` để thử luồng ôn.
- **Phiên ôn spaced repetition**: xem câu → "Xem đáp án đúng" → "Nhớ rồi — gỡ khỏi sổ" hoặc "Ôn lại sau"; hết queue +20 XP +5 xu, confetti.
- Lỗi từ luyện đề, thẻ từ, phát âm cũng đổ về cùng sổ (tối đa 40 mục, tự gộp theo id).

### 3.17. Từ điển (`#/dictionary`)

- 21 mục seed đủ IPA, từ loại, nghĩa, định nghĩa, ví dụ, chủ đề; tìm theo từ tiếng Anh, nghĩa tiếng Việt hoặc định nghĩa.
- Lọc 6 chủ đề (Đời sống, Công việc, Du lịch, Ẩm thực, Công nghệ, Mua sắm) + chip "Tất cả"; ô tìm kiếm lọc realtime.
- Chip từ tra gần đây; nút loa phát âm; `Lưu vào thẻ` thêm vào `savedWords`, hiện pill "Đã lưu", tăng bộ đếm và tạo bộ "Từ đã lưu" trong Thẻ từ vựng.
- Trạng thái rỗng gợi ý bỏ lọc/thử từ khác.

### 3.18. Phòng tự học (`#/focus`)

- **Pomodoro**: preset 15 / 25 / 50 phút, Bắt đầu/Tạm dừng, Đặt lại; đếm ngược mm:ss; xong phiên +XP = `round(phút/5)×3` và +4 xu.
- **Âm nền**: công tắc tạo brown noise bằng WebAudio (lowpass 820Hz), tôn trọng quyền phát âm của trình duyệt; tắt khi rời view.
- **Phòng chung**: 3 phòng seed (LF-25, LF-50, LF-15) với chủ phòng, trình độ, số người, chủ đề; bấm mở modal có mã mời, QR mô phỏng, nút chép mã, chọn 15/25/50 phút để vào phòng.
- **Tạo phòng**: sinh mã `LF-xx` mới, thêm vào danh sách và mở modal ngay; nút "Mời bạn" chép lời mời.
- Rời view dừng timer + âm nền, reset state.

### 3.19. Lịch học (`#/planner`)

- **Tuần 7 ngày** từ `studySchedule()`: 2–3 slot/ngày theo số phút hồ sơ; chip tổng hoạt động, tổng phút, `x/y hôm nay`; dải ngày hiện đủ 7 nút, chấm "none" cho ngày trống (demo luôn có slot).
- **Chi tiết ngày**: giờ, đường nối, loại hoạt động (icon + tone), phút, nút `Mở` đi đúng route hoặc pill `Xong`; hôm nay có pill giữ chuỗi.
- **Lịch học được dời**: nút "Dời buổi tối sang 21:00" lưu `progress.planShifted = hôm nay`; banner vàng + slot 20:00 → 21:00; hoàn tác về 20:00.
- Chọn ngày khác không ảnh hưởng dời lịch; "Đổi nhịp" về Hồ sơ.

### 3.20. Gói học (`#/pricing`)

- 3 gói Free / Plus (featured) / Pro; toggle Tháng/Năm, giá năm giảm còn 99.000đ và 199.000đ (tiết kiệm 23%).
- Bảng quyền lợi có dòng bật/tắt; gói đang dùng hiện pill "Gói hiện tại".
- Chọn gói khác → modal xác nhận → `profile.plan` đổi, toast "Đã kích hoạt gói X (demo)"; không thanh toán thật.
- FAQ 4 câu về đổi/huỷ gói, dữ liệu học, bản demo.

---

## 4. Hệ thống dùng chung

### 4.1. Điều hướng & shell

- Sidebar desktop 268px (236px ≤1120), 4 nhóm nav "Học tập / Kỹ năng / Công cụ / Khám phá", thẻ mục tiêu ngày, profile footer.
- Topbar sticky: tiêu đề trang + phụ đề, nút đổi bề mặt sáng/tối, chuông thông báo (badge chưa đọc), stat pill (chuỗi, xu, XP), avatar.
- **Chuông thông báo**: panel 5 mục (thẻ đến hạn, lịch dời, đề mới, phòng học, gói học); bấm mục đánh dấu đã đọc và điều hướng; "Đọc tất cả" lưu `readNotifs`, ẩn dot.
- **Lumi dock**: nút nổi mở modal "Lumi gợi ý cho hôm nay" với 3 tip theo tiến độ + 2 CTA (ôn thẻ / xem lộ trình); ẩn ở focus mode.
- Mobile ≤920: ẩn sidebar, bottom nav 5 mục (Tổng quan, Lộ trình, Thẻ từ, Hội thoại, Hồ sơ); practice vào focus mode ẩn cả topbar lẫn bottom nav.
- Chuyển view có animation `viewIn` 450ms; đổi bề mặt chỉ đổi `data-surface`, không remount.

### 4.2. Phản hồi

| Cơ chế | Hành vi |
| --- | --- |
| Toast | Tối đa 3, tự ẩn ~2.8s; tone success/reward/info; `aria-live="polite"` |
| Modal | Backdrop mờ, Escape/backdrop đóng, focus trap cơ bản, action trả `false` để giữ mở |
| Confetti | Canvas, 46–120 hạt, tự dọn |
| SFX | WebAudio: tap/correct/wrong/reward; tôn trọng công tắc âm thanh |
| Count-up | XP/chuỗi/số liệu, tôn trọng giảm chuyển động |
| Speech | TTS `speechSynthesis` (vi-VN/en-US), rate 0.85–0.95; dừng khi rời view |

### 4.3. Kinh tế học tập

- **XP**: cộng khi hoàn thành hoạt động; 400 XP/cấp; XP ngày và tuần cập nhật. Công cụ: thẻ 10 + 2×đúng, phát âm 20 (lần đầu) / 8, luyện đề 30–40, ngữ pháp 15/câu + 20/phiên ôn lỗi, tập trung `round(phút/5)×3`.
- **Xu**: nhận nhiệm vụ (15–30), thử thách tuần (100), hoàn thành bài (5–30), công cụ (3–8), mua vật phẩm.
- **Chuỗi ngày**: hiển thị streak + kỷ lục; nhiệm vụ "giữ chuỗi" dựa trên `dailyXp > 0`.
- **Nhiệm vụ ngày**: 4 nhiệm vụ, reset khi sang ngày mới (theo dõi `today`).
- **Thử thách tuần**: ≥5 ngày có XP trong tuần → 100 xu.
- **Huy hiệu**: 10 điều kiện, tính realtime từ progress.
- **Cửa hàng**: mua một lần, lưu `owned`; khung avatar có hiệu lực.

### 4.4. Cá nhân hóa

| Đầu vào | Ảnh hưởng |
| --- | --- |
| Tuổi | Theme (màu/font/bo góc/mật độ), giọng điệu |
| Trình độ | Placement/checkpoint, nội dung bài, nhãn |
| Mục tiêu | `topicFor`, `writingFor`, `scenarioFor`, Unit 2 của lộ trình |
| Sở thích | Chủ đề bài đọc/nghe ưu tiên |
| Số phút | `dailyGoal` XP |
| Phong cách | Gợi ý định dạng hoạt động |

---

## 5. Lược đồ dữ liệu `linguaflow.v1`

```json
{
  "profile": {
    "name": "Minh Anh",
    "ageGroup": "adults",          // kids | teens | adults | pro
    "goal": "daily",               // daily | travel | career | exam
    "level": "B1",                 // A1..C2 (sau placement)
    "selfLevel": "B1",
    "interests": ["travel", "food"],
    "minutes": 20,
    "style": "visual",
    "theme": "system",             // light | dark | system
    "plan": "free",                // free | plus | pro (trang Gói học)
    "placementDone": true
  },
  "progress": {
    "xp": 1320, "coins": 240,
    "streak": 12, "bestStreak": 18,
    "dailyGoal": 40, "dailyXp": 22,
    "week": [45, 60, 0, 70, 35, 80, 22],
    "stats": {
      "lessons": 8, "listen": 3, "speak": 0, "read": 2, "write": 0, "chat": 1, "night": 0,
      "todayListen": 0, "todaySpeak": 0, "todayRead": 0, "todayChat": 0, "todayWrite": 0,
      "words": 126, "accuracy": 82, "minutes": 96, "pathDone": 4,
      "pron": 0, "flash": 0, "exam": 0, "grammar": 0, "focus": 0
    },
    "toolStats": { "pron": 0, "flash": 0, "exam": 0, "grammar": 0, "focus": 0 },
    "claimed": [],                 // id nhiệm vụ / "weekly"
    "owned": [],                   // id vật phẩm
    "sound": true, "motion": true,
    "readNotifs": [],              // id thông báo đã đọc
    "planShifted": null,           // ISO ngày được dời buổi tối sang 21:00
    "mistakes": [                  // sổ lỗi sai
      { "id": "exam-ielts-ac-1", "kind": "exam", "prompt": "…", "fix": "…", "note": "…", "route": "exams", "at": "2026-11-29", "due": "2026-11-29" }
    ],
    "cards": {                     // Leitner
      "t1": { "box": 2, "due": "2026-12-02" }
    },
    "savedWords": ["commute"],     // từ điển đã lưu
    "dictRecent": ["serendipity", "itinerary", "deadline"],
    "focusMinutes": 0,
    "today": "2026-11-29", "joined": "2026-11-29"
  }
}
```

- Ghi/đọc qua `LF.store` (`localStorage`, bọc try/catch cho chế độ riêng tư).
- `seedProgress()` tạo dữ liệu mẫu khi hồ sơ mới: 1320 XP, 240 xu, chuỗi 12, tuần `[45,60,0,70,35,80,22]`, `pathDone 4`.
- Ngày mới: reset `dailyXp`, các `today*`, `claimed`; dịch `week` sang trái.
- Reset: Hồ sơ → Đặt lại, hoặc `localStorage.removeItem("linguaflow.v1")`.

---

## 6. Kịch bản demo đề xuất (5 phút)

1. **Landing** → chọn thẻ "Thiếu niên" → theme tối áp dụng ngay trong onboarding.
2. Hoàn tất 5 bước với tên bất kỳ → **Placement** → làm 3–4 câu, bấm Bỏ qua hoặc nộp → xem kết quả.
3. **Dashboard**: xem count-up, nhận 1 nhiệm vụ đã đủ, mở sổ tay từ vựng.
4. **Lộ trình** → mở bài nghe → làm 3 bước → kết quả + XP; quay lại thấy tiến độ tăng.
5. **Luyện nói** → ghi âm (hoặc nhập câu) → nhận điểm; **Hội thoại AI** → chọn kịch bản quán cà phê → 3–4 lượt → tổng kết.
6. **Phần thưởng**: nhận thử thách tuần (đủ 5 ngày) → +100 xu → mua khung avatar.
7. **Hồ sơ**: đổi tuổi sang "Nhi đồng" để thấy theme đổi hoàn toàn; bật/tắt giảm chuyển động; cuối cùng "Đặt lại" nếu muốn trình diễn lại từ đầu.

---

## 7. Kiểm thử responsive

Phương pháp: chạy demo trong iframe harness, dùng browser-use đo `scrollWidth`/`clientWidth` toàn trang và từng màn tại các bề rộng; chụp ảnh đối chiếu; kiểm tra nav/sidebar.

| Bề rộng | Thiết bị đại diện | Màn đã kiểm | Kết quả |
| --- | --- | --- | --- |
| 390px | iPhone 14 | Landing, onboarding, dashboard, path, listen, speak, read, write, chat, rewards, profile | Không tràn ngang; bottom nav hiển thị; practice ẩn nav |
| 504px | Mobile lớn / tablet dọc nhỏ | Dashboard, path, rewards | Không tràn; grid 1 cột |
| 920px | Tablet ngang | Dashboard, path, listen | Sidebar ẩn đúng mốc, bottom nav hiện, grid 2 cột |
| 1024px | Tablet ngang lớn / laptop nhỏ | Dashboard, path, profile | Sidebar hiện, grid 2–3 cột, không tràn |
| 1440px | Desktop | Toàn bộ 12 màn | Layout 1300px căn giữa, sidebar 268px, không tràn |

Ghi nhận: ở 920px chính xác là mốc chuyển sidebar → bottom nav; focus mode ẩn topbar và bottom nav; vùng chạm nút chính ≥44px trên mobile.

---

## 8. Accessibility đã kiểm

- [x] Skip link trỏ `#view` + vùng nội dung `<main>`.
- [x] Focus-visible 3px toàn cục; focus ring input 4px.
- [x] Modal đóng bằng Escape/backdrop; nút trong modal là button thật.
- [x] `aria-pressed` cho chip/select-card/level; `aria-checked` cho switch; `aria-current` cho nav.
- [x] Icon-only button có `aria-label`; icon trang trí `aria-hidden`.
- [x] Toast `aria-live="polite"`.
- [x] Tương phản chữ–nền nội dung ≥4.5:1 (bảng ở tài liệu 02); ghi nhận ngoại lệ CTA gradient/avatar.
- [x] Tôn trọng `prefers-reduced-motion` và công tắc giảm chuyển động.
- [x] Nội dung tiếng Việt có dấu, `lang="vi"`; câu tiếng Anh trong ngữ cảnh bài học.

---

## 9. Đơn giản hoá đã biết (demo, không phải production)

1. **Dữ liệu mẫu cố định**: XP/chuỗi/tuần khởi tạo sẵn để dashboard có nội dung đẹp; chuỗi không tự tăng theo ngày.
2. **XP có thể cày lại**: làm lại bài vẫn cộng XP (chủ ý cho demo khám phá).
3. **`pathDone` tăng ở mọi hoạt động**: luyện tự do cũng đẩy lộ trình tiến lên (`finishActivity`), không chỉ bài trong lộ trình.
4. **Thử thách tuần dùng chung `claimed`**: mảng này reset theo ngày, nên về lý thuyết thử thách tuần có thể nhận lại ở ngày mới; production cần khoá `weeklyClaimed` riêng.
5. **Speech**: TTS phụ thuộc giọng cài trên máy; nhận diện giọng nói bị **giả lập** khi chạy `file://` hoặc trình duyệt không hỗ trợ.
6. **Chấm viết/hội thoại là heuristic** (độ dài, từ khoá, lời chào, tương đồng chuỗi), không gọi LLM thật.
7. **Cửa hàng**: khung avatar áp dụng thật; băng chuỗi, x2 XP, Aurora mới ở mức trưng bày.
8. **Bảng xếp hạng tĩnh**, không đồng bộ nhiều người dùng.
9. **Không backend/auth**: toàn bộ dữ liệu nằm trong localStorage; xoá dữ liệu trình duyệt là mất tiến độ.
10. **Placement 10 câu cố định**, chưa sinh đề ngẫu nhiên; thang quy đổi trình độ là quy ước demo.
11. **Avatar chữ cái trên gradient** và nút primary Adults có tương phản 4.31:1 – ngoại lệ nhận diện đã ghi ở tài liệu 02.

---

## 10. Checklist bàn giao

- [x] 12 route chạy được, guard đúng.
- [x] 4 theme chuyển tức thì, lưu vào hồ sơ.
- [x] Onboarding 5 bước có validate.
- [x] Placement 10 câu + timer + kết quả theo kỹ năng.
- [x] 5 màn luyện tập có vòng hoàn thành + XP.
- [x] Nhiệm vụ ngày/tuần, huy hiệu, cửa hàng, bảng xếp hạng.
- [x] Hồ sơ chỉnh tuổi/mục tiêu/sở thích/phút/phong cách/âm thanh/chuyển động/reset.
- [x] Responsive 390–1440 không tràn ngang.
- [x] Tài liệu 01–04, token JSON, theme JSON, README.
- [ ] (Tuỳ chọn) file `.fig` thật – xem hướng dẫn handoff.