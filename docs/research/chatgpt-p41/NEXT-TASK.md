# NEXT TASK — LinguaFlow P4.1 controller integration

Giao file này cho Codex (model GPT-6.2 Chuyên sâu đang được chọn theo người dùng; không cần đổi model để bắt đầu). Phạm vi duy nhất: tích hợp và kiểm thử Shadowing **luyện nói từng câu**. Không tạo website hoặc player mới. Không triển khai P4.2/SpeechRecognition/chấm phát âm/P5.

## A. Review trước khi sửa code

1. Đọc AGENTS.md, project skill/tài liệu đặc tả, Git status; không ghi đè code chưa commit. Kiểm tra `js/learning/video-practice.js`, các adapter player/cue, progress `api.transaction`, test P3.1 và quy ước module/test hiện có. Không đọc lại toàn bộ repo nếu không cần.
2. Review toàn bộ `sentence-recorder.js`, `sentence-recorder.test.mjs`, `README.md`. Đối chiếu API, duration, permission race, track cleanup và Object URL. Giải nén staging và chạy `node --test sentence-recorder.test.mjs` trước integration. Handoff baseline 63/63 độc lập; 101/101 repo là kết quả nhóm đã báo, cần tự chạy lại, không mặc định PASS.
3. Nếu thấy lỗi, viết focused regression test tái hiện trước, sửa tối thiểu, chạy lại test. Xác định đường dẫn đặt engine phù hợp cấu trúc hiện có, sửa import test theo quy ước repo, không đổi package type toàn repo một cách tùy tiện.

## B. Tích hợp cụ thể trong `js/learning/video-practice.js`

- Thêm/tích hợp chế độ Shadowing từng câu vào UI hiện có, dùng Design System LinguaFlow. Hiển thị active sentence, IPA nếu curriculum có dữ liệu, nghĩa tiếng Việt local khi có; không gọi AI hoặc từ điển mới nếu không cần.
- Reuse đúng một shared MP4/YouTube player, existing cue ID, `seek(index)`, `pause()`, cue playback/clock hiện có. Nút nghe mẫu phải phát đúng câu đang chọn; dùng cơ chế dừng/lặp câu sẵn có.
- Mount duy nhất một recorder engine cho view. Gắn context generation theo student, lesson, active cue ID/revision, mode. `onChange` và Promise hoàn thành phải bỏ qua context đã đổi hoặc view unmount. Nếu thay cue khi quyền mic chưa resolve, cancel ngay; stream về muộn do engine release.
- Nút: Nghe mẫu, Thu âm, Dừng, Nghe lại, Thu lại. Thu âm chỉ do click chủ động. Pause shared player và preview trước khi record; pause shared player trước khi preview; pause preview trước khi phát mẫu. Không tự resume player.
- Render đồng hồ tối đa 30 giây từ `snapshot.elapsedMs`, không tạo recording timer thứ hai. Disable thao tác không hợp lệ lúc requesting/recording/stopping; Stop/cancel vẫn khả dụng. Hiển thị trạng thái đang xin quyền, đang thu, đang hoàn tất, ready, error. Khi error còn clip cũ có thể nghe lại sau khi pause player.
- Dùng native audio preview (phần tử audio hiện có hoặc một audio preview do controller quản lý, không phải video player thứ hai). Đọc URL của engine, không tự tạo/revoke URL. Dừng audio và xóa src khi chuyển context, thay clip hoặc unmount; không giữ Blob trong dataset, localStorage, JSON Server hay api.transaction.
- Cleanup: đổi cue, mode, lesson, student, tab học, visibility hidden, pagehide => pause player/preview, xóa preview source, reset recorder và vô hiệu context cũ. Unmount => dispose recorder, gỡ tất cả listener/timer của controller. Không phát lại audio/recording tự động khi quay lại tab. Kiểm tra không có listener/player/recorder trùng.
- Mic bị từ chối/thiếu thiết bị/codec lỗi: hiển thị câu, lỗi tiếng Việt, tùy chọn luyện thủ công; không auto-request permission. Giữ khả năng quay về mode khác. Không suy đoán thuật toán Studee (catalog hiện chưa reverify).
- Optional: chỉ nếu phù hợp với schema và nghiệp vụ đã duyệt, thêm marker tự xác nhận hoàn thành sau nút "Tôi đã luyện xong". Không ghi điểm/chấm phát âm, không tự hoàn thành khi thu/dừng/nghe lại. Nếu ghi marker, dùng `api.transaction`, merge từ persisted mới nhất, bảo toàn unknown fields `videoProgress`, lưu theo student/lesson/cue/revision và mode, idempotent; lỗi save giữ trạng thái chưa lưu và retry rõ ràng. Không tính credit trùng cho replay/hint/reveal/skip/giây xem lặp. Nếu marker cần đổi schema lớn, không làm trong P4.1 và ghi hạn chế.

## C. Kiểm thử nghiệm thu

- [ ] Chạy focused engine tests và focused controller tests sau tích hợp; thêm regression tests cho context guard, failed permission, cleanup và không phát sinh credit. Chạy toàn bộ Node tests repo, báo cáo số thực tế (không cộng 63+101 một cách máy móc).
- [ ] Native Cốc Cốc tại localhost/HTTPS, với microphone thật do người dùng chủ động cấp quyền: nghe mẫu, Record, Stop, Play preview, re-record, nghe lại bản mới; kiểm tra audio có thể phát thực sự và không có video/audio mẫu phát đồng thời với capture.
- [ ] Auto-stop quanh 30 giây trên native browser, elapsed UI không vượt 30s; kiểm tra track ended/microphone indicator tắt. Ghi nhận duration thực tế và giới hạn browser timer, không tuyên bố sample-level hard trim.
- [ ] Deny microphone, missing device nếu khả thi, đổi cue khi đang xin quyền/đang thu, đổi mode/lesson, tab hidden, unmount. Chứng minh không có audio capture hoặc callback vào cue mới; permission muộn không tạo recorder mới.
- [ ] Double Record/Stop, error hoặc failed re-record giữ clip cũ, reset/dispose revoke URL, không có uncaught exception, listener hoặc timer trùng; kiểm tra controls/feedback responsive.
- [ ] Kiểm tra LocalStorage/Mock API không có audio; optional completion chỉ xuất hiện sau xác nhận và không cộng trùng. Kiểm tra 2 sinh viên không lẫn progress.
- [ ] Regression P0–P3.1: MP4/YouTube player, cue playback, vocabulary, Dictation/Cloze, mode switch/reload, Retry clears current completion, failed check write -> retry, unchanged double Check, idempotent attempts, legacy migration, preservation of unknown videoProgress fields. Dùng video M7lc1UVf-VE cho smoke test YouTube nếu khả dụng và dữ liệu cũ phù hợp.

Nếu không có quyền dùng microphone thật hoặc native Cốc Cốc, không giả mạo kết quả. Báo blocker, ghi rõ thao tác người dùng cần kiểm chứng; để P4.1 pending native acceptance.

## D. Bàn giao bắt buộc sau từng code handoff

Mỗi khi nhận module/ZIP mới: (1) review và chạy unit tests độc lập, (2) kiểm tra adapter/schema hiện có, (3) tích hợp phạm vi nhỏ, (4) focused tests, (5) regression + native test phù hợp, (6) cập nhật tài liệu và chỉ định đúng một next task có điều kiện nghiệm thu. Không chạy song song module mới nếu dependency chưa PASS.

Báo cáo gồm:
- **Inputs:** file/module, API/cue context, trạng thái Git, dữ liệu kiểm thử.
- **Outputs:** file đã sửa, UI/luồng nghiệp vụ và hành vi mới, có marker tùy chọn hay không.
- **Validation:** control guards, permission, context identity, no duplicate credit, persistence merge.
- **Cleanup:** track/listener/timer/URL/preview, late callbacks và tab lifecycle.
- **Tests:** lệnh, tổng pass/fail, focused/regression/native evidence; phân biệt mock và native.
- **Limits:** browser/device, timeout vật lý, thiếu quyền hoặc dữ liệu; không báo hoàn thành phần chưa test.

Cập nhật `docs/prompts-log.md`, `docs/ai-usage-report.md`, tài liệu tiến độ module và ghi logic đủ rõ để nhóm giải thích OBS trong 5–10 phút. Giữ `main/dev/feature/...`, không tự merge main hoặc force push. Commit đề xuất: `feat(video-learning): integrate sentence shadowing recorder`.

**Dừng sau P4.1.** Nếu focused, regression và native acceptance đạt, báo đề xuất nhiệm vụ kế tiếp **P4.2 — Shadowing continuous sentence flow + optional speech recognition adapter**, nhưng chưa thực hiện. Nếu chưa đạt, next task chỉ là xử lý blocker/regression P4.1 cụ thể.
