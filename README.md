# LinguaFlow — CSE122 / BTL-07

Hệ thống hỗ trợ giảng dạy và học tập môn Ngoại ngữ (Tiếng Anh). Nguyên mẫu web đa trang, bốn vai trò, HTML/CSS/JavaScript ES6, Mock API và LocalStorage.

| Thông tin | Nội dung |
|---|---|
| Học phần | CSE122 — Phát triển ứng dụng Web cơ bản |
| Lớp | CSE122-67TTNT02 |
| Nhóm | AI Gánh Còng Lưng |
| Nhóm trưởng | NGUYỄN HOÀ ĐÔNG |
| Thành viên | PHAM XUAN PHU; NGUYEN ANH DUONG |
| Nguyên tắc | Độ đầy đủ nghiệp vụ quan trọng hơn số lượng giao diện |
| Phạm vi cốt lõi | Khách 3; Sinh viên 5; Giảng viên 5; Admin 3; thành phần dùng chung |

## Mốc 1 và trạng thái minh chứng

Mốc 1 chuẩn bị tổ chức nhóm, cấu trúc kho mã, phân tích nghiệp vụ, kiểm kê màn hình, hướng dẫn wireframe/mockup và bảng công việc. Nguyên mẫu hiện có là tài sản để nhóm kiểm chứng và học lại, không thay thế minh chứng thiết kế, Git hoặc giảng giải của sinh viên.

| Hạng mục | Trạng thái |
|---|---|
| Cấu trúc thư mục, mã nguồn và dữ liệu mẫu | Có trong thư mục dự án |
| Tài liệu đề xuất, phân công, kiểm kê, đặc tả thiết kế | Đã soạn; chờ nhóm rà soát/phê duyệt |
| 32 khung wireframe SVG Desktop/Mobile | Có tệp cục bộ; chưa đồng nghĩa đã dựng/duyệt trên Figma |
| Kho Git cục bộ | Xem `docs/milestone-1-checklist.md` và trạng thái Git thực tế |
| Kho GitHub, quyền truy cập, nhánh/PR trên GitHub | Chưa xác minh; không có URL được cung cấp |
| File Figma/Canva và prototype tương tác trực tuyến | Chưa có link xác nhận; xem `design/figma-link.txt` |
| Thẻ công việc và báo cáo trên LMS | Đã chuẩn bị nội dung; chưa đăng lên LMS |
| Tự sửa của từng SV, peer review, video OBS | Nhóm cần thực hiện và gắn bằng chứng thật |

## Lịch và kiểm tra Mốc 1

Hạn theo brief: **06/12/2026** (UTC+07:00), chưa xác minh giờ đóng bài LMS. [Audit hiện trạng](docs/milestone-1-audit.md) phân biệt phần đã có/còn thiếu. [Kế hoạch chốt](docs/milestone-1-closeout-plan.md) phân việc ngày 02–06/12; [minh chứng](docs/milestone-1-evidence-index.md) và [review log](docs/milestone-1-review-log.md) chờ nhóm điền bằng chứng thật. Chưa đánh dấu Mốc 1 hoàn thành.

Mốc 2: 20/12/2026; Mốc 3: 03/01/2027; Mốc 4: 15/01/2027 theo brief người dùng. Mọi prompt tiếp theo lưu ở [prompt log](docs/prompts-log.md), tổng hợp vào AI Usage Report.

## Thành viên và trách nhiệm

| Mã | Thành viên | Trách nhiệm chính | Trách nhiệm chéo |
|---|---|---|---|
| SV1 | NGUYỄN HOÀ ĐÔNG — Nhóm trưởng | Khách + Sinh viên; đề xuất, điều phối, báo cáo | UX/khả năng tiếp cận, responsive, review giao diện giảng viên |
| SV2 | PHAM XUAN PHU | Giảng viên; dữ liệu, Mock API, logic JS | Review CRUD/validation, thiết kế và kiểm tra luồng liên vai trò |
| SV3 | NGUYEN ANH DUONG | Admin; shell, điều hướng, hệ thống thành phần, tích hợp | Kiểm tra nhất quán dashboard, responsive, kiểm kê minh chứng |

Chi tiết quyền sở hữu từng màn hình/task và người review: [team-assignment](docs/team-assignment.md), [screen-list](docs/screen-list.md).

## Cấu trúc dự án

```text
README.md
.gitignore
.github/                       # Mẫu issue/task và pull request
pages/                         # 15 HTML; trang khách đầu tiên ở index.html
css/                           # style.css, extended.css
js/                            # main.js, api.js, modules/, domain/, components/
assets/data/db.json            # JSON gốc dùng bởi ứng dụng
assets/data/localstorage.seed.json
assets/audio/                  # Audio dự phòng mô phỏng
docs/
  project-proposal.md          # P1–P4, O1–O7, phạm vi và tiêu chí chấp nhận
  team-assignment.md           # Phân công chính/chéo, review, bàn giao
  screen-list.md               # 16 màn hình + màn hình/thành phần chung
  lms-task-cards.md            # Danh sách thẻ Mốc 1 có DoD
  lms-task-cards.csv           # Dữ liệu để copy/nhập theo khả năng của LMS
  milestone-1-checklist.md     # Trạng thái và cổng nghiệm thu
  git-workflow.md              # Quy trình Git/GitHub và minh chứng
  source-register.md           # Nguồn và giới hạn đối chiếu
  ai-usage-report.md           # Khai báo AI, phần SV tự sửa
  architecture.md             # Luồng dữ liệu nền tảng
  extended-architecture.md     # Thuật toán và module mở rộng
  curriculum-guide.md         # Bộ học liệu nạp sẵn
  manual-test.md               # Kịch bản kiểm tra
design/
  figma-link.txt               # Trạng thái link thiết kế; không bịa URL
  wireframe-spec.md           # Bố cục 16 màn hình Desktop/Mobile
  component-spec.md           # Tokens, variants, trạng thái, accessibility
  prototype-flows.md          # Luồng prototype và checklist liên kết
  wireframes/                 # SVG + trang xem cục bộ, 32 khung
  mockups/README.md            # Quy ước xuất ảnh mockup sau khi nhóm dựng
scripts/                       # Script dựng dữ liệu, wireframe và kiểm kê
tests/                         # Kiểm tra dữ liệu, API và thuật toán
index.html
package.json
db.json                        # Bản JSON chuẩn để dùng ngoài ứng dụng
```

## Chạy và xem nguyên mẫu

```sh
python3 -m http.server 5179
```

Mở http://localhost:5179. Không mở trực tiếp file HTML bằng `file://` vì ES Modules/fetch cần HTTP. Xem wireframe tại http://localhost:5179/design/wireframes/.

Trang chủ có **Đăng nhập demo**. Tài khoản mẫu: Nguyễn Hoà Đông (sinh viên), Nguyễn Thu Hà (giảng viên), Trần Đức Nam (admin). Đây là tên trong dữ liệu demo; Nguyễn Thu Hà/Trần Đức Nam không phải thành viên nhóm.

Dữ liệu chỉ lưu trên trình duyệt theo origin. Hai tab cùng cổng có thể dùng hai vai trò; tab nhận thay đổi hiện “Tải dữ liệu mới”. Lưu nháp trước khi tải lại. Xác thực/quyền chỉ là mô phỏng frontend. Audio nói chỉ lưu metadata/kịch bản; không có đánh giá phát âm thật. Mọi AI là quy tắc cục bộ, cần người dùng xem xét.

## Quy ước Git/GitHub

Tên repo đề xuất: `cse122-67ttnt02-linguaflow-ai-ganh-cong-lung`. Đây là tên đề xuất, không phải URL repo đã được tạo.

- `main`: phiên bản ổn định đã được nhóm kiểm tra.
- `dev`: nhánh tích hợp; nhận PR từ các nhánh công việc.
- `feature/<task-id>-<short-name>`: một nhiệm vụ có phạm vi rõ, ví dụ `feature/lf-m1-12-student-flashcard`.
- Sửa lỗi dùng `fix/<task-id>-<short-name>`; tài liệu có thể dùng `docs/<task-id>-<short-name>`.
- Quy trình: Task → branch từ `dev` → thay đổi → tự kiểm tra → commit → PR vào `dev` → thành viên khác review → merge → kiểm tra liên vai trò → PR `dev` vào `main` khi chốt mốc.
- Không tự merge PR của mình khi chưa có review; không dùng force push vào `main`/`dev` trong quy trình nhóm đề xuất.

Conventional Commit:

```text
feat: add flashcard review controls
fix: prevent empty submission
style: improve mobile assignment layout
docs: add milestone one screen inventory
```

Có thể thêm scope: `docs(screen-list): map screens to owners`. Không dùng commit “update”, “done”, “final” không nêu thay đổi. Chi tiết thiết lập, nhánh thật, PR và bảo vệ nhánh xem [git-workflow](docs/git-workflow.md).

## Đọc tài liệu theo thứ tự

1. [Nguồn đối chiếu](docs/source-register.md) và [đề xuất dự án](docs/project-proposal.md).
2. [Phân công](docs/team-assignment.md) và [kiểm kê màn hình](docs/screen-list.md).
3. [Wireframe](design/wireframe-spec.md), [components](design/component-spec.md), [prototype](design/prototype-flows.md).
4. [Thẻ LMS](docs/lms-task-cards.md) và [checklist Mốc 1](docs/milestone-1-checklist.md).
5. [Khai báo AI](docs/ai-usage-report.md), [kiến trúc](docs/extended-architecture.md), [học liệu](docs/curriculum-guide.md).

## Kiểm tra và minh chứng

`npm test` cần Node.js 20+ và chạy bộ kiểm tra hiện có. Thay đổi tài liệu không thay thế kiểm tra giao diện. Báo cáo các lượt kiểm tra trước nằm trong docs/verification.md, docs/extended-verification.md và docs/curriculum-verification.md; đó là lịch sử kiểm chứng theo phiên bản, không phải khẳng định mọi mục Mốc 1 đã được giảng viên duyệt.

Nhóm phải bổ sung link GitHub, PR, thiết kế, bảng LMS và minh chứng tự sửa thực tế. Mỗi giao diện thực tế được duyệt cần video OBS theo đề BTL; xác nhận lịch nộp từng loại minh chứng với thông báo LMS. Không đưa tệp ghi hình lớn, thông tin đăng nhập hoặc dữ liệu cá nhân thật vào repo.

## Mở rộng học qua video (02/12/2026)

Sinh viên: [Học qua video](pages/student-video.html), cũng có trong sidebar/dashboard. Giảng viên: [Xây dựng học liệu → Video](pages/teacher-content-build.html). Đây là một màn mở rộng, không thay bất kỳ màn nào trong 16 core. Có 3 MP4 bài giảng gốc A2/B1/B2, transcript EN/VI theo mốc, tra từ/Cần ôn, bài tập và tiến độ riêng từng SV. Xem [kiến trúc và hướng dẫn video](docs/video-learning.md) và [kết quả kiểm chứng](docs/video-verification.md).
