# LinguaFlow — quy tac lam viec cho AI

## Boi canh

- CSE122-67TTNT02; BTL-07 — LinguaFlow, frontend ho tro day/hoc tieng Anh bac dai hoc.
- Nhom AI Ganh Cong Lung: NGUYỄN HOÀ ĐÔNG (nhom truong, SV1), PHAM XUAN PHU (SV2), NGUYEN ANH DUONG (SV3).
- Tra loi tieng Viet. Ten file, thu muc va bien dung tieng Anh hoac tieng Viet khong dau.

## Bat buoc moi yeu cau

1. Doc quy tac nay truoc khi lam. Doc file lien quan va giu nguyen cong viec hien co cua nhom.
2. Ghi moi prompt, ke ca sua nho, hoi code va prompt trung gian, vao `docs/prompts-log.md`. Moi muc co STT, thoi diem kem mui gio, moc/file lien quan, noi dung goc hoac y chinh duoc gan nhan ro, AI da lam gi, phan nhom can tu kiem chung/chinh sua. Khong tu che nguyen van hoac thoi diem lich su.
3. Dong bo tom tat vao `docs/ai-usage-report.md`. Cuoi phan hoi dan link muc log moi nhat; neu chua ghi duoc file, cung cap muc log de append va noi ro chua luu.
4. Chi ghi ket qua da thuc hien; tach de xuat, AI sinh, sinh vien tu sua va minh chung da kiem chung. Khong tao gia commit, PR, diem, video, phe duyet hoac cite.

## San pham va chat luong

- Nghiep vu day du uu tien hon so giao dien: 16 man cot loi (khach 3, sinh vien 5, giang vien 5, admin 3), man chung va cac trang thai loading, empty, success, error, disabled, pending, rejected, completed, archived phu hop nghiep vu.
- HTML ngu nghia, CSS responsive, JavaScript ES6 ro rang; giai thich ngan logic kho de sinh vien sua/lap lai trong 5–10 phut. Dung cau truc/API hien co, tranh code hop den.
- Mock API/LocalStorage voi 10 thuc the: users, topics, vocabSets, flashcards, listeningLessons, quizzes, quizResults, assignments, submissions, progressLogs.
- Lam noi bat flashcard lat/ghi nho, nghe/transcript, quiz giai thich ngay, dashboard tien do/streak. Kiem chung noi dung tieng Anh; danh dau du lieu demo.
- AI tuy chon: Input -> Validation -> Processing -> Result -> Explanation -> Accept/Edit/Reject -> Save; co xu ly thieu du lieu, khong chac chan, loi va cach lam thu cong. Khong tu luu/cong bo goi y chua duoc chap nhan.
- Kiem tra phu hop thay doi; bao cao ket qua that va gioi han. Khong tu nhan da test trinh duyet neu chua test.

## Git va minh chung

- main / dev / feature/...; PR feature -> dev truoc khi len main. Commit: feat:, fix:, style:, refactor:, docs:. Khong dung update/done/final/fix code.
- Khong tu commit/push/publish khi chua duoc giao. Quy uoc Git khong dong nghia repo da co nhanh/PR/remote.
- Moi man hinh 1 video OBS, ten SV1-01-...mp4 / SV2-... / SV3-...; co mat va giong noi, giai thich Figma va HTML/CSS/JS, sua nho tai cho va commit that.

## Moc theo brief nguoi dung (Asia/Ho_Chi_Minh)

- 06/12/2026 — Moc 1: chot de tai, README, proposal, team-assignment, screen-list, Figma/Canva link va bang viec.
- 20/12/2026 — Moc 2: HTML/CSS, design system, responsive; >=70% man; pages/, css/style.css, css/responsive.css; PR vao dev.
- 03/01/2027 — Moc 3: JS, Mock API, db.json, js/api.js, js/main.js, js/modules/; nghiep vu dau-cuoi.
- 15/01/2027 — Moc 4: OBS, AI report, README, kiem thu, merge main va demo cong khai.

Ngay/moc va quy tac tren do nguoi dung cung cap; doi chieu LMS/de bai goc truoc khi nop. Ky hieu cite:1/cite:2 trong chat chua phai trich dan co the truy cap.
