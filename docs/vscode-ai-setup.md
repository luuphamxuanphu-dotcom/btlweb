# Su dung AI trong VS Code — LinguaFlow

## Tien ich chinh thuc

| Dich vu | Extension ID | Tai lieu |
| --- | --- | --- |
| OpenAI Codex | `openai.chatgpt` | https://developers.openai.com/codex/ide/ |
| Claude Code | `anthropic.claude-code` | https://code.claude.com/docs/en/vs-code |
| Google Antigravity | `google.google-antigravity` | https://antigravity.google/docs/ide/extensions/vscode/ |

Day la cac tro ly lap trinh ket noi dich vu AI; khong phai ba mo hinh duoc tai ve chay ngoai tuyen. Model, han muc va chi phi phu thuoc tai khoan/goi dich vu.

## Dang nhap

1. Mo Extensions (`Cmd+Shift+X`), tim dung Extension ID o bang tren. Neu vua cai, dung `Developer: Reload Window` trong Command Palette (`Cmd+Shift+P`).
2. Mo bieu tuong Codex, chon dang nhap bang tai khoan ChatGPT hoac phuong thuc duoc tien ich cung cap.
3. Mo Claude Code, lam theo huong dan dang nhap Anthropic. Quyen su dung phu thuoc tai khoan Claude/Console.
4. Mo Antigravity, dang nhap Google co quyen su dung Antigravity. Lan dau tien ich co the can cai backend `agy` theo huong dan cua Google.
5. Hoan tat xac thuc trong trinh duyet va quay lai VS Code. Khong dan mat khau, token hay API key vao chat, ma nguon hoac file du lieu mau.

## Cach giao viec cho du an

Chi de mot tro ly sua cung mot nhom file tai mot thoi diem. Bat dau bang yeu cau doc va phan tich, sau do giao thay doi cu the. Xem diff truoc khi giu thay doi; khong bat tu dong chap nhan tat ca lenh.

Prompt mau:

> Doc README.md, package.json va cac module lien quan. Hay giai thich luong giao bai -> nop bai -> cham bai cua LinguaFlow, chi ra file so huu tung buoc. Chua sua file. Tra loi bang tieng Viet.

Prompt trien khai:

> Sua [tinh nang cu the] trong LinguaFlow. Giu JavaScript ES6 thuan, dung lop Mock API hien co de doc/ghi du lieu, giu cac trang thai loading/empty/error/success. Ten file va bien dung tieng Anh hoac tieng Viet khong dau. Them comment cho logic kho. Kiem tra bang cac lenh trong package.json, bao cao file da sua va gioi han con lai. Khong tu commit hay push.

## May khac

Mo thu muc du an, xem muc Recommended trong Extensions va cai ba tien ich duoc khai bao tai `.vscode/extensions.json`. Moi thanh vien dang nhap bang tai khoan rieng.
