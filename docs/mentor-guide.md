# Hướng dẫn hiểu và tự làm lại

## Thứ tự học mã nguồn

1. Mở một HTML, đọc data-page/data-role, theo import đến main.js.
2. Đọc api.js: fetch nguồn, Promise, clone, ghi thành công mới thay bộ nhớ.
3. Đọc ui.js: escape HTML, modal form, toast và chart dùng chung.
4. Đọc guest.js để hiểu FormData, required và kiểm tra email trùng.
5. Đọc student.js: lật thẻ là boolean `back`; danh sách là hàm lọc; quiz so sánh chỉ số lựa chọn với answer.
6. Đọc teacher.js: form thêm/sửa dùng chung, id quyết định create hay update; bài chấm đổi status và feedback.
7. Đọc admin.js: bảo vệ quản trị viên đang dùng, lưu trữ thay xóa vật lý.

## Giải thích ba cách truyền đạt

Flashcard: mặt trước truy hồi từ trí nhớ trước khi lật; mặt sau có nghĩa và câu ví dụ để đặt từ vào ngữ cảnh.

Luyện nghe: điền từ buộc tập trung vào âm thanh; transcript và nghe lại từng câu giúp đối chiếu chỗ chưa hiểu. Giọng đọc là mô phỏng của trình duyệt.

Quiz: chấm ngay và giải thích từng câu giúp sửa hiểu nhầm; điểm được lưu riêng từng lượt để xem tiến bộ.

## Bài tập tự sửa có thể trình diễn

- SV1: thêm nút “Ẩn phiên âm” cho flashcard bằng một biến boolean. Không sửa dữ liệu gốc. Trình diễn trước/sau.
- SV2: thêm trường ghi chú cho bộ từ: bổ sung form, save và cột hiển thị. Kiểm tra reload vẫn còn.
- SV3: thêm bộ lọc tài khoản theo email đuôi trường, kết hợp bộ lọc vai trò hiện tại, kiểm tra rỗng.
- Cả nhóm: viết lại hàm tính điểm quiz trên giấy; giải thích tại sao chỉ số đáp án bắt đầu từ 0.
- Cả nhóm: tạo bài giao, nộp, chấm và quan sát LocalStorage để chỉ ra các khóa ngoại.

## Phân công gợi ý

SV1: khách và sinh viên, responsive/khả năng tiếp cận. SV2: giảng viên và API, review JS. SV3: quản trị và shell/dashboard, tích hợp. Mỗi người phải tự sửa HTML, CSS và JS, có commit riêng có ý nghĩa.

## Câu hỏi bảo vệ

- Vì sao mở file:// không chạy đúng? Vì ES Modules/fetch cần HTTP origin.
- Vì sao hai trình duyệt không thấy cùng điểm? LocalStorage tách theo origin và profile.
- Tại sao không xóa quiz đã có điểm? Giữ khóa ngoại và lịch sử; dùng lưu trữ.
- Có thể sửa role bằng DevTools không? Có. Quyền frontend chỉ là mô phỏng, backend phải xác thực lại.
- Điều gì xảy ra khi ghi LocalStorage lỗi? API báo lỗi, bản sao trong bộ nhớ chưa thay đổi.
- Làm sao tránh nội dung nhập biến thành HTML chạy được? esc trước khi render.

## Tự giải thích bản mở rộng

1. Đọc `domain/srs.js`, tính bằng tay 4 lịch ôn từ intervalDays=4, ease=2.5. So sánh với kiểm thử: Again 10 phút, Hard 4,8 ngày, Good 10 ngày, Easy 13 ngày.
2. Đọc `components/ai-panel.js`, chỉ ra tại sao Accept không tự công bố điểm; thêm một quy tắc lỗi vào assessment.js và viết ca kiểm tra đúng/sai.
3. Trong `learning/listening.js`, giải thích vì sao phải dùng so khớp theo từ khi người học bỏ sót một từ.
4. Mở hai tab, sửa bài ở sinh viên trong lúc giảng viên đang chấm. Chứng minh lỗi stale updatedAt chặn ghi đè.
5. Thêm một từ vào lexicon của ai-mock.js, kiểm chứng IPA bằng nguồn học thuật, không tự bịa từ đồng nghĩa.
6. Sửa ngưỡng cảnh báo từ 5 lên 6 trong analytics.js và giải thích tác động đến dữ liệu ít mẫu.

Phân công: SV1 learning/* + player, SV2 teaching/* + AI panel, SV3 domain/* + API/sync + biểu đồ. Mỗi thành viên cần tự sửa cả giao diện và logic và giải thích lại bằng lời mình.
