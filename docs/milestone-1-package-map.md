# Bản đồ tệp bàn giao Mốc 1

Tất cả đường dẫn dưới đây tính từ thư mục gốc dự án. Gói ZIP là bản sao mã nguồn/tài liệu, không chứa thư mục .git hay minh chứng online chưa có.

| Đường dẫn | Nội dung |
|---|---|
| README.md | Tổng quan, lớp/nhóm/thành viên, cấu trúc, cách chạy, nhánh/commit và trạng thái |
| docs/project-proposal.md | Ngữ cảnh, P1–P4, O1–O7, actor, 4 cơ chế học trực quan, AI tùy chọn, dữ liệu/rule |
| docs/team-assignment.md | Phân công chính/chéo, reviewer, bàn giao, kế hoạch và nhật ký tự sửa |
| docs/screen-list.md | 16 core, 9 nhóm common UI, CRUD/state/owner/task và checklist frame/minh chứng |
| docs/ai-usage-report.md | Khai báo phần AI, phần SV chưa xác nhận, kiểm chứng và giới hạn |
| docs/source-register.md | Phân biệt đề HTML, brief Mốc 1 và bằng chứng mã nguồn |
| docs/git-workflow.md | Cách init/commit/branch/PR, quyền repo và checklist GitHub |
| docs/lms-task-cards.md | 32 thẻ có phạm vi, owner/reviewer, DoD, phụ thuộc, hạn tương đối |
| docs/lms-task-cards.csv | Cùng dữ liệu để copy/import nếu LMS hỗ trợ |
| docs/milestone-1-tasks.json | Cùng dữ liệu dạng máy đọc để kiểm tra nhất quán |
| docs/milestone-1-audit.md | Audit hiện trạng, khoảng trống và việc đã bổ sung |
| docs/milestone-1-closeout-plan.md | Lịch nội bộ 02–06/12/2026, owner/reviewer và cổng chốt |
| docs/milestone-1-evidence-index.md | Chỉ mục minh chứng và mẫu ghi URL/quyền xem |
| docs/milestone-1-review-log.md | Biểu mẫu xác nhận, lỗi, quyết định và nghiệm thu |
| design/state-coverage.md | Ma trận 9 state bắt buộc, Rejected đúng phạm vi |
| AGENTS.md; docs/prompts-log.md | Quy tắc AI và nhật ký từng yêu cầu |
| docs/milestone-1-checklist.md | Việc đã chuẩn bị, việc chờ xác nhận, cổng nghiệm thu và chỉ mục minh chứng |
| docs/milestone-1-report.md | Báo cáo tiến độ 6 dòng để nhóm rà soát/copy |
| docs/milestone-1-verification.md | Kết quả kiểm tra cấu trúc và giới hạn kiểm chứng |
| design/figma-link.txt | Nơi điền link file/prototype thật; hiện ghi chưa xác nhận |
| design/component-spec.md | Tokens, grid, typography, variants, UI states, accessibility và cách dựng |
| design/wireframe-spec.md | Bố cục/CTA/mobile/validation/state cho từng màn hình |
| design/prototype-flows.md | Sitemap, 5 luồng Desktop/Mobile và tiêu chí liên kết |
| design/screen-manifest.json | Screen IDs, tên, tệp, owner, task và block bố cục |
| design/wireframes/index.html | Trang xem 32 wireframe cục bộ |
| design/wireframes/*-desktop.svg | 16 khung Desktop 1440×1024 |
| design/wireframes/*-mobile.svg | 16 khung Mobile 390×1600, viewport prototype 390×844 |
| design/mockups/README.md | Quy ước mockup exports, chưa có mockup đã duyệt |
| .github/pull_request_template.md | Mẫu PR có task, kiểm chứng và AI usage |
| .github/ISSUE_TEMPLATE/task.md | Mẫu task/issue |
| .gitignore | Loại tệp cục bộ, secrets, ZIP và bản ghi hình lớn |
| scripts/build-milestone-one.py | Tái tạo manifest/inventory/tasks nhất quán |
| scripts/build-wireframes.py | Tái tạo 32 SVG và gallery |
| scripts/check-milestone-one.py | Kiểm tra số lượng, file/link, CSV/JSON, phụ thuộc, report |
| pages/, css/, js/, assets/data/db.json | Nguyên mẫu và học liệu hiện có được giữ lại |

Cần chỉnh thẻ/màn hình có cấu trúc: sửa nguồn trong build-milestone-one.py, chạy lại script rồi build-wireframes.py. Nếu sửa Markdown trực tiếp, tránh chạy generator đè phần nhóm đã bổ sung; ưu tiên cập nhật nguồn hoặc tách ghi chú review ở file riêng. Chạy check-milestone-one.py sau thay đổi.

Các gói ZIP đã tạo trước lần kiểm tra này là bản chụp cũ; lượt này không tái đóng gói. Dùng thư mục hiện tại làm nguồn đối chiếu hoặc tạo lại gói trước khi bàn giao. Không nhận ZIP cũ đã chứa audit/log/lịch mới.
