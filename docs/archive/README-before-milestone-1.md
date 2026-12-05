# LinguaFlow · BTL-07 / CSE122

Nguyên mẫu frontend tiếng Anh, 16 màn hình, 4 vai trò, HTML/CSS/JavaScript ES6. Không cần cài thư viện. Dữ liệu và đăng nhập đều mô phỏng trên trình duyệt.

## Chạy dự án

Mở Terminal tại thư mục dự án và chạy:

```sh
python3 -m http.server 5179
```

Truy cập http://localhost:5179. Có thể dùng VS Code Live Server thay thế. Không mở trực tiếp bằng `file://` vì ES Modules và fetch cần HTTP.

Bấm **Đăng nhập demo** trên trang chủ, chọn Nguyễn Hoà Đông (sinh viên), Nguyễn Thu Hà (giảng viên), Trần Đức Nam (quản trị viên). Thanh trên cho phép đổi tài khoản demo. Tài khoản mới đăng ký có tiến độ rỗng, không tự sao chép dữ liệu của sinh viên mẫu.

## Kiến trúc thư mục

```text
index.html                     # Trang khách giới thiệu
pages/                         # 15 trang còn lại, mỗi trang có URL riêng
css/style.css                  # Tokens, bố cục, thành phần, responsive, dark mode
css/extended.css               # Giao diện 10 trang học/giảng dạy chuyên sâu
js/
  main.js                      # Khởi tạo, phiên đăng nhập, guard vai trò, điều hướng
  api.js                       # Mock API bất đồng bộ + LocalStorage
  ui.js                        # Escape HTML, form modal, toast, chart, speech
  domain/                      # SRS, assessment, analytics, AI mô phỏng
  components/                  # AI panel, player, charts, shared previews
  learning/                    # 5 module giao diện sinh viên
  teaching/                    # Dashboard/giao bài/chấm bài/soạn AI
  modules/
    guest.js                   # Khách: giới thiệu, học thử, đăng ký
    student.js                 # 5 luồng học và nộp bài
    teacher.js                 # 5 luồng tổ chức học liệu và chấm bài
    admin.js                   # 3 luồng vận hành
assets/data/db.json            # Học liệu gốc: 24 thẻ, 4 bài nghe, 4 quiz
docs/
  architecture.md              # Luồng dữ liệu, quan hệ và quy tắc
  extended-architecture.md     # Kiến trúc mở rộng, thuật toán, đồng bộ hai chiều
  screen-list.md               # Ma trận 16 màn hình
  mentor-guide.md              # Giải thích và bài tập tự làm
  manual-test.md               # Kịch bản kiểm thử trình duyệt
  ai-usage-report.md           # Khai báo AI trung thực, phần nhóm cần bổ sung
tests/                         # Kiểm tra dữ liệu và Mock API
```

## Luồng trình diễn

1. Khách học thử thẻ và quiz → đăng ký hoặc đăng nhập mẫu.
2. Giảng viên tạo bộ từ / thẻ → mở tài khoản sinh viên để học.
3. Sinh viên lật thẻ và đánh dấu, làm quiz, xem thay đổi dashboard.
4. Giảng viên giao bài → sinh viên nộp → giảng viên chấm → sinh viên xem feedback.
5. Admin tạo tài khoản, lọc theo vai trò, vô hiệu hóa / kích hoạt / lưu trữ.
6. Ở cuối trang nội bộ có **Thử trạng thái lỗi**, **Khôi phục dữ liệu mẫu**. Gõ từ khóa không tồn tại để xem trạng thái rỗng.

## Giới hạn mô phỏng

- Dữ liệu chỉ tồn tại trong LocalStorage của cùng origin/trình duyệt; đồng bộ giữa các tab/vai trò cùng origin, không đồng bộ giữa thiết bị. Không dùng cho dữ liệu thật.
- Phiên nằm ở SessionStorage; kiểm tra vai trò ở frontend không thay thế bảo mật máy chủ.
- Bài nghe và phát âm dùng Web Speech API, có audio dự phòng. Tua giọng Web Speech theo từ ước lượng; audio URL thật tua chính xác. WAV 8 từ mẫu được tổng hợp bằng giọng hệ thống; âm dự phòng chung không có lời.
- Tải bài nói chỉ lưu tên tệp và kịch bản, không lưu nội dung audio. Không có ghi âm micro hoặc AI chấm nói thật.
- Điểm dashboard được tính từ dữ liệu. Phút luyện được ước lượng theo phiên và tối thiểu 1 phút mỗi thao tác hoàn thành; không phải đo thời gian nền chính xác.
- Biểu đồ dựng bằng HTML/CSS, không cần thư viện.
- Font Google có fallback hệ thống khi mất mạng. Các chức năng khác không cần mạng sau khi tải dữ liệu gốc.
- Có thể quản lý mô tả danh mục bổ sung; động cơ bài luyện giữ các mã A2–C1 và writing/speaking/vocabulary/listening để dễ bảo vệ.

Chạy kiểm tra dữ liệu và API: `npm test` (Node.js 20+). Kiểm thử tương tác theo `docs/manual-test.md`. Việc phân công Git, Figma và video OBS do nhóm thực hiện; không có minh chứng được tạo giả.

## Bộ học liệu nạp sẵn

Đọc `docs/curriculum-guide.md`. Có `db.json` gốc (bản sao tại assets/data), `assets/data/localstorage.seed.json` dùng cho LocalStorage và `js/dictionary-api.js` để tra bổ sung. Lần mở đầu đã có điểm, biểu đồ và gói ôn mẫu; kho cũ chỉ nhập học liệu, giữ nguyên bài làm/điểm đã có.

## Mở rộng chuyên sâu

Đọc `docs/extended-architecture.md` để xem sơ đồ module và luồng đồng bộ hai chiều. Có SRS Again/Hard/Good/Easy, dictation, tra từ transcript, phản hồi quiz từng phương án, AI-1/2/3 mô phỏng, kiểm tra nháp, Live Preview, 4 kỹ năng giao bài, lọc nộp muộn và cảnh báo theo kỹ năng. Dữ liệu cũ được migration không xóa.

Mở hai tab cùng `localhost:5179`: một tab chọn giảng viên, tab kia chọn sinh viên. Khi có thay đổi, tab còn lại hiện “Tải dữ liệu mới”. Lưu nháp trước khi bấm tải lại để giữ nội dung đang soạn.

Kết quả kiểm thử bản mở rộng: `docs/extended-verification.md`.
