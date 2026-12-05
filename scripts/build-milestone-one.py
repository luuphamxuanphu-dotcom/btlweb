"""Generate one consistent manifest, screen inventory and LMS task data."""
from pathlib import Path
import json,csv
ROOT=Path(__file__).resolve().parents[1]
PEOPLE={'SV1':'NGUYỄN HOÀ ĐÔNG','SV2':'PHAM XUAN PHU','SV3':'NGUYEN ANH DUONG'}
# Layout labels are English for easy use as Figma layer/frame names.
ROWS=[
('G01','guest','index.html','Home','R','SV1','SV3','Giới thiệu cấp độ và mở học thử','topics, vocabSets, lessons','L/E/X; catalogue active/archive','Hero + levels + sample lessons',['Header: Logo / Explore / Preview / Register','Hero: Learning journey / Start learning / Try preview','Level cards: A2 / B1 / B2 / C1','Three ways to learn: Flashcard / Listening / Quiz','Footer: course / team / demo note']),
('G02','guest','pages/visitor-preview.html','Visitor preview','R','SV1','SV2','Trải nghiệm thẻ và quiz không lưu tiến độ','flashcards, quizzes','L/E/X/S; quiz correct/incorrect','Two panels: card and quiz',['Header: back to Home / Register','Filter: Level','Flashcard: front / back / pronunciation','Quick quiz: 4 choices / explanations','CTA: Create account to save progress']),
('G03','guest','pages/register.html','Register','C','SV1','SV2','Đăng ký student/teacher và cấp độ','users','Empty form / validation / L/S/X / disabled','Intro and registration form',['Header: Logo / Existing demo login','Intro: why join / demo storage note','Fields: Name / Email / Role / Entry level','Validation: duplicate email / required fields','CTA: Create account / Login demo']),
('S01','student','pages/student-dashboard.html','Student dashboard','R','SV1','SV3','Nhìn tiến độ và chọn bài luyện tiếp','quizResults, progressLogs, cardReviews, assignments','L/E/X; active/completed; AI optional states','Metrics + charts + assignments',['Heading: student greeting / level','Metrics: Learned words / Quiz average / Minutes / Streak','Weekly vocabulary chart / Recent quiz scores','Skill profile / Assignment deadlines','Optional AI: ten-minute plan / review actions']),
('S02','student','pages/student-flashcard.html','Student flashcard','R/U','SV1','SV2','Lật thẻ, nghe và lưu mức ghi nhớ','vocabSets, flashcards, cardReviews','L/E/X/S; new/review/remembered; disabled; archive hidden','Filters + study card + context',['Filters: Word / Set / Review queue','Study card: word / IPA / part of speech / flip','Back: Vietnamese meaning / EN-VI examples','Controls: pronunciation / Again Hard Good Easy','Due date / Previous Next / Optional context panel']),
('S03','student','pages/student-listening.html','Student listening','C/R','SV1','SV2','Nghe, điền từ, đối chiếu transcript','listeningLessons, progressLogs, personalWords','L/E/X/S; pending/completed; audio fallback','Lesson list + player + exercise',['Filters: Lesson / Level','Lesson list: title / level / word count','Player: play / pause / speed / replay','Exercise: Gap or Dictation / Check / Hint','Transcript: show hide / sentence replay / word lookup']),
('S04','student','pages/student-quiz.html','Student quiz','C/R','SV1','SV2','Chọn đáp án, xem giải thích và lưu điểm','quizzes, quizResults, progressLogs','L/E/X/S; unanswered/in progress/completed; disabled','Quiz catalogue + question workspace',['Filters: Quiz title / Level','Quiz cards: skill / question count / Start','Reading passage or linked listening when relevant','Questions: 4 options / per-option explanations','Progress / Submit / Score summary / Retry']),
('S05','student','pages/student-submission.html','Student submission','C/R/U','SV1','SV2','Nộp bài, cập nhật khi cho phép, xem feedback','assignments, submissions, drafts','L/E/X/S; draft/pending/late/graded/locked','Assignment list + draft and feedback',['Filters: Title / Skill','Assignment: instructions / keywords / deadline','Editor: writing or speaking script / word count','Mock audio: metadata / timer / player note','Save draft / Submit / Published score and feedback']),
('T01','teacher','pages/teacher-dashboard.html','Teacher dashboard','R','SV2','SV3','Theo dõi lớp, tìm SV cần hỗ trợ','users, assignments, submissions, results, logs','L/E/X; missing/late/pending/completed','Class metrics + table + skill panel',['Metrics: Students / Completion / Average / Needs support','Filters: Student / Missing Late Weak / Skill','Class table: completion / scores / missing work','Student detail: skill bars / Open grading','Activity chart / Explanation of early warning rules']),
('T02','teacher','pages/teacher-vocab-manage.html','Teacher vocabulary','C/R/U/D','SV2','SV1','Quản lý chủ đề, bộ từ, thẻ từ','topics, vocabSets, flashcards','L/E/X/S; active/archived; delete blocked; disabled','Tabs + table + editor dialog',['Tabs: Topics / Vocabulary sets / Flashcards','Search / Level / Status / Add','Table: vocabulary details / ownership / actions','Editor: word / meaning / IPA / type / example','Live preview / Optional AI / Save or Cancel']),
('T03','teacher','pages/teacher-content-build.html','Teacher content builder','C/R/U/D','SV2','SV1','Dựng bài nghe và quiz theo cấp độ','listeningLessons, quizzes','L/E/X/S; draft/active/archived; delete blocked','Catalogue + authoring dialog + live preview',['Tabs: Listening / Quiz','Search / Level / Publication status / Create','Listening editor: script / blanks / answers','Quiz editor: 4 options / answer / explanations','Live preview / Optional AI draft review / Save']),
('T04','teacher','pages/teacher-assignment.html','Teacher assignments','C/R/U','SV2','SV1','Giao bài theo kỹ năng, hạn và người nhận','assignments, users, submissions','L/E/X/S; active/archived; missing/late/completed','Assignment cards + student status table',['Search / Skill / Missing or Late / New assignment','Editor: skill / level / requirements / due date','Keywords / target words / attached material','Student selection / Allow late / Save','Per-student submission state / Open grading']),
('T05','teacher','pages/teacher-grading.html','Teacher grading','R/U','SV2','SV1','Đọc/nghe mô phỏng, chấm và công bố','submissions, assignments, users','L/E/X/S; pending/graded/late; stale conflict','Submission list + reader + grading form',['Filters: Student / Status / Skill','Submission list: assignment / date / pending or graded','Reader or mock audio from script','Optional AI-2: evidence / suggested score / review','Official score / feedback / Publish']),
('A01','admin','pages/admin-dashboard.html','Admin dashboard','R','SV3','SV2','Theo dõi quy mô và hoạt động hệ thống','users, materials, results, submissions, logs','L/E/X; active/disabled/archived','Metrics + material table + activity',['Metrics: Users / Materials / Quizzes / Submissions','Activity chart / date range note','Material counts by entity and status','User roles distribution','Links: User management / Learning config']),
('A02','admin','pages/admin-user-management.html','Admin users','C/R/U/D (soft)','SV3','SV2','Quản lý tài khoản, vai trò và trạng thái','users','L/E/X/S; active/disabled/archived; self-lock blocked','Filters + user table + editor/confirm dialog',['Search: Name or Email / Role / Level / Status','User table: name / email / role / level / status','Create or Edit form with validation','Disable or Reactivate / Archive confirmation','Protect current admin and preserve learner history']),
('A03','admin','pages/admin-config.html','Admin configuration','C/R/U','SV3','SV2','Quản lý chủ đề và mô tả danh mục','topics, config','L/E/X/S; active/archived where applicable','Config tabs + table + editor',['Tabs: Topics / Levels and practice types','Search / Level / Add item','Table: code / category / description / status','Editor: code / description / category','Explain fixed engine codes / Save or Cancel'])
]
screens=[]
for i,row in enumerate(ROWS):
 id,role,path,title,crud,owner,reviewer,goal,data,states,layout,blocks=row
 screens.append(dict(id=id,role=role,path=path,title=title,crud=crud,owner=owner,ownerName=PEOPLE[owner],reviewer=reviewer,goal=goal,data=data,states=states,layout=layout,blocks=blocks,taskId=f'LF-M1-{i+8:02}',frameDesktop=f'{id}-{title.replace(" ","-")}/Desktop/Default',frameMobile=f'{id}-{title.replace(" ","-")}/Mobile/Default'))
(ROOT/'design/screen-manifest.json').write_text(json.dumps(dict(group='AI Gánh Còng Lưng',className='CSE122-67TTNT02',screens=screens),ensure_ascii=False,indent=2)+'\n')
head='''# Kiểm kê màn hình — Mốc 1

Lớp CSE122-67TTNT02 · Nhóm AI Gánh Còng Lưng. Căn cứ S1 mục 8 và S2 (source-register.md). Có đúng **16 màn hình cốt lõi**: Khách 3, Sinh viên 5, Giảng viên 5, Admin 3. Common UI không cộng vào số 16.

SV1 = NGUYỄN HOÀ ĐÔNG; SV2 = PHAM XUAN PHU; SV3 = NGUYEN ANH DUONG. “Owner” là người chịu trách nhiệm và giải thích phần đó; mã nguồn đang có không chứng minh người đó đã tự viết.

## Bảng nghiệp vụ và quyền sở hữu

C = tạo, R = đọc, U = cập nhật, D = xóa; D (soft) = lưu trữ/vô hiệu hóa, giữ lịch sử. L = Loading, E = Empty, S = Success, X = Error. Các trạng thái chờ/hoàn thành/lưu trữ chỉ áp dụng nơi có nghiệp vụ tương ứng; không ép thêm nút lưu trữ ở trang đăng ký.

| Mã | Vai trò / màn hình | Tệp | Mục tiêu | CRUD | Dữ liệu | Trạng thái chính | Owner / review | Task |
|---|---|---|---|---|---|---|---|---|
'''
lines=[]
for s in screens:lines.append(f"| {s['id']} | {s['role']} / {s['title']} | `{s['path']}` | {s['goal']} | {s['crud']} | {s['data']} | {s['states']} | {s['owner']} / {s['reviewer']} | {s['taskId']} |")
lines+=['\n## Kiểm kê frame và bằng chứng\n','Đã xác nhận các tệp HTML tồn tại cục bộ. Các ô còn lại chỉ đánh dấu khi có frame/link và người review thật; SVG hỗ trợ dựng wireframe không được nhận là file Figma đã hoàn tất.\n','| Mã | Tệp cục bộ | Desktop frame | Mobile frame | States | Prototype | Review | OBS khi đến mốc |','|---|---|---|---|---|---|---|---|']
for s in screens:lines.append(f"| {s['id']} | {'[x]' if (ROOT/s['path']).is_file() else '[ ]'} | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |")
lines+=['''
Tên frame chuẩn: `<screen-id>-<English-name>/Desktop/Default` và `/Mobile/Default`. State frame thay Default bằng Loading/Empty/Error/Pending/Completed/Archived khi phù hợp. Chi tiết bố cục xem ../design/wireframe-spec.md; dữ liệu máy đọc ở ../design/screen-manifest.json.

## Màn hình/thành phần dùng chung

| Mã | Tên | Vị trí / loại | Nội dung và trạng thái | Owner / review | Task | Trạng thái thiết kế |
|---|---|---|---|---|---|---|
| C01 | App shell & mobile navigation | Component/composed frame | Sidebar, topbar, active item, drawer mở/đóng, focus, logout | SV3 / SV1 | LF-M1-06 | Có spec; chưa có frame online |
| C02 | Demo login | Modal/state trên trang chủ | Chọn tài khoản đúng vai trò; chưa có tài khoản hoạt động; không dùng mật khẩu thật | SV1 / SV2 | LF-M1-07 | Có spec; chưa có frame online |
| C03 | Route/role guard | Shared view trong main.js | Chưa có phiên, sai vai trò, tài khoản bị khóa; CTA đăng nhập/quay về | SV3 / SV2 | LF-M1-07 | Có spec; chưa có frame online |
| C04 | Not found | Shared view dự kiến, không phải core thứ 17 | URL không tồn tại, quay về trang chủ hoặc dashboard; không hiển thị thông tin nội bộ | SV3 / SV1 | LF-M1-07 | Cần dựng; chưa có 404.html riêng |
| C05 | Editor & confirmation dialog | Component | Thêm/sửa, required/invalid, Saving, hủy; xác nhận xóa/lưu trữ/reset | SV2 / SV3 | LF-M1-06 | Có spec; chưa có frame online |
| C06 | Feedback & retry | Component | Toast thành công, lỗi cạnh trường, lỗi mạng có Retry/giữ nháp | SV3 / SV1 | LF-M1-06 | Có spec; chưa có frame online |
| C07 | Account controls | Topbar component | Tên, vai trò, level, dark/light và đăng xuất; không thêm trang profile ngoài phạm vi | SV3 / SV2 | LF-M1-06 | Có spec; chưa có frame online |
| C08 | State gallery | Design-only page | Bộ mẫu Loading/Empty/Success/Error/Pending/Rejected/Completed/Archived/Disabled | SV3 / SV1 | LF-M1-24 | Cần dựng variants và frame minh họa |
| C09 | AI review panel | Component tùy chọn | Input/Validation/Processing/Result/Explanation/Accept/Edit/Reject/Retry/Manual | SV2 / SV1 | LF-M1-06 | Có spec; chưa có frame online |

Nếu giảng viên duyệt một shared view thành giao diện độc lập, bổ sung vào danh sách OBS theo quy định; không mặc định rằng chỉ cần đúng 16 video bất kể số màn được duyệt.

## Checklist áp dụng cho mỗi màn hình

- [ ] Có mục tiêu, vai trò, đường dẫn, dữ liệu và quyền rõ ràng.
- [ ] Có Desktop/Mobile từ wireframe đến mockup; label và tên layer có nghĩa.
- [ ] Có search/filter/form validation đúng nghiệp vụ, không chỉ nút trang trí.
- [ ] Có Loading/Empty/Error; Success/Pending/Completed/Archived/Disabled khi phù hợp.
- [ ] Có liên kết đi/đến và hành động quay lại; không có dead end.
- [ ] Dùng token/component chung; đủ tương phản và kích thước đọc, bàn phím/focus.
- [ ] Có task, owner, reviewer, link frame và bằng chứng review.
- [ ] Có nhánh/commit/PR phù hợp khi đưa vào kho và nhật ký AI/tự sửa.
- [ ] Có kế hoạch OBS, thao tác sửa và khả năng tự làm lại theo đề.
''']
lines += ['\n## Màn mở rộng ngoài 16 core\n', '| Mã | Màn / vị trí | Owner / review đề xuất | Trạng thái |', '|---|---|---|---|', '| V01 | pages/student-video.html; học video/transcript/tra từ/bài tập/tiến độ | SV1 / SV2 | Có code và 3 video mẫu; chưa có frame/review online |', '| V02 | Tab Video trong teacher-content-build.html, không phải trang mới | SV2 / SV3 | Có editor/preview/CRUD; cần review UI thủ công |', '\nChi tiết và giới hạn: [video-learning.md](video-learning.md), [video-verification.md](video-verification.md). Không cộng V01/V02 để thay bất kỳ màn core nào.']
(ROOT/'docs/screen-list.md').write_text(head+'\n'.join(lines)+'\n')
BASE=[
(1,'Chốt nguồn, P1–P4 và O1–O7','SV1','SV2','D0','Chờ duyệt','docs/project-proposal.md; docs/source-register.md','Đối chiếu đề; phân biệt yêu cầu Mốc 1 và phần AI tùy chọn; nhóm xác nhận phạm vi.',''),
(2,'Chuẩn hóa cấu trúc repo và README','SV1','SV3','D0','Chờ duyệt','README.md; .gitignore; .github/','Có cây thư mục, cách chạy, quy ước Git/commit và không đưa thông tin nhạy cảm vào repo.','LF-M1-01'),
(3,'Xác nhận phân công chính và trách nhiệm chéo','SV1','SV2','D0','Chờ duyệt','docs/team-assignment.md','Cả ba có màn hình chính, reviewer và nhiệm vụ HTML/CSS/JS/Git/giải thích.','LF-M1-01'),
(4,'Chốt inventory 16 core và common UI','SV3','SV1','D0','Chờ duyệt','docs/screen-list.md; design/screen-manifest.json','Đúng 3/5/5/3, đủ CRUD/state/owner/task, common không cộng vào 16.','LF-M1-01; LF-M1-03'),
(5,'Dựng foundations và grid Desktop/Mobile','SV3','SV1','D1','Cần làm','design/component-spec.md','Có màu/type/spacing, 1440px và 390px, tên token/layer thống nhất; link frame foundations thật.','LF-M1-04'),
(6,'Dựng thư viện components và variants','SV3','SV2','D1','Cần làm','design/component-spec.md; C01/C05/C06/C07/C09','Button/input/select/card/table/dialog/badge/player/AI panel đủ states, dùng instance trong mockup.','LF-M1-05'),
(7,'Dựng sitemap, auth/guard và common views','SV2','SV3','D1','Cần làm','design/prototype-flows.md; C02/C03/C04','Có role entry, quay lại và fallback; guard/404 không dẫn vào vai trò sai.','LF-M1-04; LF-M1-06'),
]
tasks=[]
def add(row):
 num,title,owner,reviewer,due,status,files,dod,deps=row
 # Han noi bo theo brief 06/12/2026; khong khang dinh da dang len LMS.
 day = 2 if num <= 4 else 3 if num <= 7 or num in (27,28,31,32) else 4 if num <= 23 else 5 if num <= 26 else 6
 due = f'2026-12-{day:02}'
 tasks.append(dict(id=f'LF-M1-{num:02}',title=title,owner=owner,ownerName=PEOPLE[owner],reviewer=reviewer,due=due,status=status,files=files,dod=dod,dependsOn=deps,branch=f'feature/lf-m1-{num:02}-'+('screen-'+screens[num-8]['id'].lower() if 8<=num<=23 else ['scope','repo','team','inventory','foundations','components','common-flows'][num-1] if num<=7 else 'milestone-work')))
for row in BASE:add(row)
for i,s in enumerate(screens):add((i+8,f"Wireframe + mockup {s['id']} {s['title']}",s['owner'],s['reviewer'],'D2' if s['role']=='guest' else 'D3','Cần làm',s['path']+'; design/wireframes/'+s['id'].lower()+'-*',f"Có frame {s['id']} Desktop/Mobile, nội dung thật, states phù hợp, navigation vào/ra, dùng components và review bởi {s['reviewer']}; gắn link frame online.",'LF-M1-06; LF-M1-07'))
EXTRA=[
(24,'Dựng state gallery cho từng nghiệp vụ','SV3','SV1','D4','Cần làm','design/component-spec.md; design/wireframe-spec.md','Có Loading/Empty/Success/Error/Pending/Rejected/Completed/Archived/Disabled; copy và CTA phục hồi hợp lý.','; '.join(f'LF-M1-{i:02}' for i in range(8,24))),
(25,'Nối prototype 5 luồng xuyên vai trò','SV2','SV1','D4','Cần làm','design/prototype-flows.md','Khách; từ vựng/nghe; quiz/tiến độ; giao–nộp–chấm; admin mở đúng frame; reset và quay lại hoạt động.','LF-M1-24'),
(26,'Review Desktop/Mobile và accessibility','SV3','SV1','D5','Cần làm','design/wireframe-spec.md; design/component-spec.md','Review đủ 16 màn, 390px không mất nội dung, label/focus/tương phản, bảng cuộn riêng; có danh sách lỗi và sửa.','LF-M1-25'),
(27,'Chốt data contract và trạng thái liên vai trò','SV2','SV3','D1','Chờ duyệt','assets/data/db.json; docs/architecture.md; docs/curriculum-guide.md','Nêu quan hệ assignment/submission/result/review, tách SRS, xác nhận nháp/chờ chấm/đã chấm/lưu trữ.','LF-M1-01'),
(28,'Cập nhật AI usage và kế hoạch tự làm lại','SV1','SV2','D1','Chờ duyệt','docs/ai-usage-report.md; docs/mentor-guide.md','Đúng công cụ/phần AI/phần SV; không nhận phần chưa tự sửa; mỗi người có bài tập sửa tại chỗ.','LF-M1-01'),
(29,'Review chéo và chốt minh chứng Mốc 1','SV3','SV2','D5','Cần làm','docs/milestone-1-checklist.md','Đối chiếu file/task/frame/PR; lỗi chặn đã sửa; link truy cập được bằng tài khoản được duyệt.','LF-M1-26; LF-M1-27; LF-M1-28; LF-M1-31; LF-M1-32'),
(30,'Hoàn thiện báo cáo tiến độ Mốc 1','SV1','SV3','D6','Cần làm','docs/milestone-1-report.md','6 dòng đúng tình trạng, gắn link minh chứng, cả nhóm xác nhận trước khi nộp LMS.','LF-M1-29'),
(31,'Tạo/liên kết GitHub và cấu hình review','SV1','SV3','D1','Cần làm','docs/git-workflow.md; README.md','Xác nhận chủ repo/quyền, GitHub URL thật, main/dev, thành viên đúng, PR thử có review; ghi điều kiện nếu gói tài khoản không hỗ trợ bảo vệ nhánh.','LF-M1-02'),
(32,'Nhập thẻ và deadline thật lên bảng LMS','SV1','SV2','D1','Cần làm','docs/lms-task-cards.csv; docs/lms-task-cards.md','Chuyển thẻ với owner, hạn thật, trạng thái; ảnh/link board, không ghi đã đăng trước khi thao tác thật.','LF-M1-03; LF-M1-04')]
for row in EXTRA:add(row)
(ROOT/'docs/milestone-1-tasks.json').write_text(json.dumps(tasks,ensure_ascii=False,indent=2)+'\n')
with (ROOT/'docs/lms-task-cards.csv').open('w',encoding='utf-8-sig',newline='') as f:
 writer=csv.DictWriter(f,fieldnames=list(tasks[0]));writer.writeheader();writer.writerows(tasks)
text='''# Thẻ công việc đề xuất để nhập lên LMS

Lớp CSE122-67TTNT02 · Nhóm AI Gánh Còng Lưng. Đây là nội dung để nhóm nhập, chưa đăng lên LMS. CSV không bảo đảm LMS hỗ trợ import; nếu không có chức năng import thì copy từng thẻ. JSON dùng để đối chiếu mã/owner/phụ thuộc.

## Cột và quy tắc trạng thái

TỒN ĐỌNG → CẦN LÀM → ĐANG LÀM → CHỜ DUYỆT → HOÀN THÀNH. Nếu LMS chỉ có trạng thái sẵn, dùng trạng thái tương đương và ghi trong mô tả. “Chờ duyệt” nghĩa là tài liệu/spec nháp đã có; chỉ Hoàn thành sau reviewer xác nhận DoD. SVG cục bộ chưa hoàn thành task mockup trên Figma.

Hạn Mốc 1 theo brief người dùng: **06/12/2026**, múi giờ Asia/Ho_Chi_Minh; chưa đối chiếu thông báo LMS và giờ đóng bài. Các hạn ISO trong bảng là **kế hoạch nội bộ đề xuất 02–06/12/2026**, thay lịch D0–D6 trước đây; chưa phải các hạn đã nhập lên LMS. Xem milestone-1-closeout-plan.md. SV1 = NGUYỄN HOÀ ĐÔNG; SV2 = PHAM XUAN PHU; SV3 = NGUYEN ANH DUONG.

Mỗi thẻ cần: mã + tên, owner, reviewer, phạm vi/tệp/màn hình, deadline, phụ thuộc, nhánh, DoD, link thiết kế/commit/PR/OBS và ghi chú AI. Không ghi phần chưa có bằng chứng thành hoàn thành.

## Danh sách nhanh

| Mã | Công việc | Owner / review | Hạn đề xuất | Trạng thái ban đầu |
|---|---|---|---|---|
'''
for t in tasks:text+=f"| {t['id']} | {t['title']} | {t['owner']} / {t['reviewer']} | {t['due']} | {t['status']} |\n"
text+='\n## Nội dung từng thẻ\n'
for t in tasks:text+=f"\n### {t['id']} — {t['title']}\n\n- Phụ trách: {t['ownerName']} ({t['owner']}); review: {PEOPLE[t['reviewer']]}.\n- Phạm vi: `{t['files']}`.\n- Hạn: {t['due']} (kế hoạch nội bộ, UTC+07:00; chưa xác nhận trên LMS); trạng thái: {t['status']}.\n- Phụ thuộc: {t['dependsOn'] or 'Không'}.\n- Nhánh đề xuất: `{t['branch']}` (chưa khẳng định nhánh đã tạo).\n- Điều kiện hoàn thành: {t['dod']}\n- Minh chứng cần điền: link frame; link commit/PR; người/ngày review; OBS khi đến mốc.\n"
(ROOT/'docs/lms-task-cards.md').write_text(text)
print('Generated',len(screens),'screens and',len(tasks),'LMS task proposals')
