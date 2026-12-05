# Ảnh tham chiếu Studee cho Qoder · 04/12/2026

Chụp trực tiếp trang đang đăng nhập trong Cốc Cốc bằng lệnh **Capture screenshot** của Chrome DevTools. Ảnh chỉ dùng nội bộ để so sánh UI trong bài tập; không đưa logo, hình thu nhỏ, nội dung hay phụ đề Studee vào sản phẩm LinguaFlow.

| Ảnh | Kích thước | Điểm cần đối chiếu |
|---|---:|---|
| [Dashboard desktop](dashboard-desktop.png) | 1875×967 | Sidebar trắng ~240px, icon nét mảnh, nhãn nhóm chữ hoa xám nhỏ; topbar trắng thấp, nền nội dung xám xanh rất nhạt; lời chào xanh; card onboarding rộng ~720px, một CTA xanh, ba hàng trạng thái và khoảng trắng thoáng. |
| [Thư viện video desktop](video-library-desktop.png) | 1875×967 | Banner đang xem dở xanh đậm gồm thumbnail trái, nhãn/title/progress giữa, CTA trắng phải; ô tìm kiếm gọn; channel pills bo tròn và pill active xanh; card video dùng thumbnail thật, metadata ngắn, không viền nặng; nút thêm video nổi góc phải dưới. |
| [Bài video desktop](video-lesson-desktop.png) | 1875×967 | Breadcrumb và heading ở đầu; khối player 16:9 bên trái, tab transcript trên card trắng bên phải, mốc thời gian + hai dòng EN/VI; nút phát câu/lặp câu và tốc độ sát dưới player; thẻ tra từ xuất hiện dưới player. |
| [Bài video hẹp](video-lesson-narrow.png) | 1095×967 | Sidebar biến thành nút menu; tiêu đề/player xếp dọc, panel học ở phần tiếp theo. Độ rộng này còn chịu ảnh hưởng cửa sổ DevTools dock phải; dùng làm tham khảo thứ tự khối, không đo breakpoint từ ảnh. |

## Quy tắc dựng lại cho LinguaFlow

- Ưu tiên **thứ bậc và nhịp đọc**: sidebar rõ nhóm, một hành động chính mỗi vùng, card viền mảnh, nhiều khoảng trắng. Bám kích thước và tương quan khối theo ảnh trước khi chọn token màu.
- Nút: CTA đặc xanh với bán kính vừa và chữ trắng; secondary trắng có viền mỏng; pill active đặc xanh, pill còn lại trắng; hover/focus phải rõ. Giữ biểu tượng chức năng quen thuộc (nhà, sách, tai nghe, play, danh sách), nhưng dùng icon riêng hoặc ký tự của LinguaFlow, không chép logo Studee.
- Chữ: sans hiện đại, tiêu đề đậm, nhãn nhóm nhỏ chữ hoa, thân bài xám đậm. **Chưa xác minh tên font chính xác từ CSS Studee**; Qoder chọn font nguồn mở phù hợp tiếng Việt, ghi rõ font chọn và kiểm tra dấu tiếng Việt trên macOS/mobile.
- Màu: ảnh cho thấy xanh dương là màu nhấn, nền xám xanh rất nhạt, card trắng, viền xám nhạt, chữ xanh đen. Mã hex và độ tương phản cần lấy bằng kiểm tra thiết kế, không tự khẳng định giá trị chính xác từ screenshot.
- Motion: đã thao tác menu mở/đóng, chọn channel pill, đổi tab, nhảy mốc và thẻ tra từ; screenshot không cho biết thời lượng/easing. Dùng chuyển động nhẹ khoảng 160–220ms theo **đề xuất LinguaFlow**, hỗ trợ `prefers-reduced-motion`.
- Giữ chức năng hiện tại: người dùng/role riêng, LocalStorage, YouTube IFrame, transcript, lưu từ, bài luyện và tiến độ. Không dùng ảnh này làm dữ liệu học liệu.

Qoder đọc cùng `docs/design/studee-ui-reference-2026-12-04.md`, `docs/ai-development/UI-HANDOFF-2026-12-04.md` và chú thích kiểm chứng ở đầu bản Claude review.
