# 03 · Handoff Figma cho LinguaFlow

> **Bối cảnh bàn giao:** bản demo được xây trực tiếp bằng HTML/CSS/JS, không có file `.fig` đóng gói. Tài liệu này là **bản thay thế Figma**: token đã chuẩn hoá (Tokens Studio), inventory frame/component, thông số prototype và checklist QA – đủ để một designer dựng lại file Figma khớp 1:1 với mã nguồn trong khoảng 1–2 giờ.

Liên quan: [02 · Hệ thống thiết kế](02-he-thong-thiet-ke.md) · [Token JSON](../design/linguaflow.tokens.json) · [Theme JSON](../design/linguaflow.themes.json)

---

## 1. Import token vào Figma

### 1.1. Tokens Studio (khuyến nghị)

1. Cài plugin **Tokens Studio for Figma** (Community).
2. Trong plugin → **Tools → Import** → chọn `design/linguaflow.tokens.json`. Chọn preset **W3C DTCG**.
3. Import tiếp `design/linguaflow.themes.json` (mục **Themes → Import**).
4. Kiểm tra `$metadata.tokenSetOrder = [global, adults, kids, teens, pro, adultsDark, kidsDark, teensLight, proDark]`. Set `global` để **source**, mỗi theme bật một set tuổi; 4 theme bề mặt bật thêm set `*Dark`/`*Light`.
5. Apply theme **Adults** → **Create variables**. Lặp lại cho Kids / Teens / Pro và 4 biến thể bề mặt.
6. Trong Figma: **Local variables → Collections**. Gộp 4 theme tuổi thành collection **Theme** (4 modes) và 4 biến thể bề mặt thành collection **Surface** (Light/Dark) hoặc một collection 8 modes nếu muốn đổi một lần. Bề mặt chỉ override màu/bóng/nền, không override radius/font.

> Lưu ý: các token `"$type": "other"` (gradient, shadow, background-pattern) là chuỗi thô – Tokens Studio có thể bỏ qua khi tạo variable. Tạo thủ công **Effect styles** (shadow) và **paint styles** (gradient) theo bảng mục 1.3.

### 1.2. Bảng map token → Figma

| Nhóm token | Figma |
| --- | --- |
| `color.*` (mỗi theme) | Variable collection **Theme**, 4 modes, nhóm `color/bg`, `color/ink`, `color/primary`… |
| `color.ok/live/box1–4*` | Nhóm variable `color/status` + `color/box`; bắt buộc có bộ Dark riêng |
| `color.*` trong `*Dark`/`*Light` | Collection **Surface** (Light/Dark) hoặc mode bổ sung; chỉ override giá trị |
| `radius.*` (mỗi theme) | Variable **radius/xl…xs** (number), hoặc ghi chú trong redline |
| `space.*`, `size.*` | Variables number `space/0…20`, `size/control…` (tuỳ chọn) |
| `font.*`, `fontSize.*`, `fontWeight.*`, `lineHeight.*`, `letterSpacing.*` | **Text styles** mục 1.4 |
| `shadow.*` | **Effect styles** `shadow/xs…lg`, `shadow/glow` |
| `gradient*` | **Paint styles** `gradient/primary`, `gradient/warm`, `gradient/ink`, `gradient/sky` |
| `background.pattern*` | Ghi chú CSS (không xuất ảnh); dựng bằng layer gradient/chấm/lưới nếu cần |

### 1.3. Effect & paint styles

| Style | Giá trị (Adults) | Ghi chú |
| --- | --- | --- |
| `shadow/xs` | `0 1 2 rgba(23,37,31,.05)` | Pill, input |
| `shadow/sm` | 2 lớp, blur 4/24 | Card mặc định |
| `shadow/md` | 2 lớp, blur 10/48 | Card hover, dropdown |
| `shadow/lg` | 2 lớp, blur 20/80 | Modal, bottom nav |
| `shadow/glow` | `0 18 50 -24 rgba(11,138,110,.5)` | CTA, brand mark |
| `gradient/primary` | `135° #0b8a6e → #3fbe9c` | Logo, avatar, progress |
| `gradient/warm` | `135° #e8674a → #e9b53d` | Huy hiệu, nhấn |
| `gradient/ink` | `150° #14322a → #1d4a3e` | Panel tối, hero |
| `gradient/sky` | `135° #e8f4ef → #fbf0d4` | Nền minh hoạ |

Kids/Teens/Pro thay màu theo bảng token mục 3 của tài liệu 02; cấu trúc style giữ nguyên.

### 1.4. Text styles

Đặt tên `Display/*`, `Heading/*`, `Body/*`, `Label/*`:

| Style | Font | Size / LH | Weight | Dùng |
| --- | --- | --- | --- | --- |
| `Display/Hero` | Display | 66 / 68 | 600 (Kids 800) | Hero landing |
| `Display/H1` | Display | 38 / 44 | 700 | Hero app, kết quả |
| `Heading/H2` | UI/Display | 28 / 34 | 700 | Tiêu đề khối lớn |
| `Heading/H3` | UI | 21 / 24 | 700 | Page title |
| `Heading/H4` | UI | 19 / 22 | 700 | Section title |
| `Body/Base` | UI | 15.5 / 24 | 400 | Nội dung |
| `Body/Lede` | UI | 17.5 / 29 | 400 | Đoạn mở đầu |
| `Body/Reading` | UI | 17.5 / 29 | 400 | Bài đọc (max 66ch) |
| `Body/Small` | UI | 13.5 / 20 | 400 | Phụ đề |
| `Label/Tiny` | UI | 11.5 / 16 | 600 | Nhãn, pill |
| `Label/Eyebrow` | UI | 12.5 / 15 | 700, +0.14em, UPPER | Eyebrow |
| `Label/Button` | UI | 14.5 / 20 | 650 | Nút |

> `font-display` phụ thuộc theme: Lora (Adults), Baloo 2 (Kids), Be Vietnam Pro (Teens/Pro). Tạo 4 bộ text style hoặc dùng variable font family.

### 1.5. Grid styles

| Frame | Grid |
| --- | --- |
| Desktop 1440 | 12 cột, margin 32, gutter 18, content max 1300 |
| Desktop 1120 | 12 cột, margin 22, gutter 16, sidebar 236 |
| Tablet 920 | 8 cột, margin 20, gutter 16, không sidebar |
| Mobile 390 | 4 cột, margin 16, gutter 12 |

---

## 2. Cấu trúc file & inventory frame

### 2.1. Pages

1. `00 · Cover` – tên dự án, phiên bản, link demo & repo.
2. `01 · Foundations` – màu 4 theme, type scale, spacing, radius, shadow, icon.
3. `02 · Components` – component set + variant.
4. `03 · Marketing` – landing, CTA, footer.
5. `04 · Onboarding` – 5 bước + demo entry.
6. `05 · Placement` – intro, quiz, result.
7. `06 · App` – dashboard, path, rewards, profile, planner.
8. `07 · Practice` – listen, speak, read, write, chat (mỗi màn 2–4 state).
9. `08 · Tools` – phát âm IPA, thẻ từ, luyện đề, ngữ pháp & sổ lỗi, từ điển, phòng tự học, gói học (mỗi màn 2–4 state).
10. `09 · Responsive` – mobile 390 cho toàn bộ màn chính + 504 cho công cụ.
11. `10 · Handoff` – redline, motion, QA.

### 2.2. Frame ↔ route ↔ kích thước

| Frame | Route | Desktop | Mobile | State cần dựng |
| --- | --- | --- | --- | --- |
| Landing | `#/` | 1440×900 | 390×844 | Hero, proof, cách học, lộ trình, testimonial, CTA |
| Onboarding | `#/onboard` | 1440×900 | 390×844 | 5 bước: Độ tuổi, Mục tiêu, Trình độ, Sở thích, Nhịp học |
| Placement intro | `#/placement` | 1440×900 | 390×844 | Intro, đang làm, kết quả |
| Dashboard | `#/dashboard` | 1440×900 | 390×844 | Có dữ liệu (kế hoạch hôm nay, bậc, tiến độ tính năng), mục tiêu xong, empty (tuỳ chọn) |
| Planner | `#/planner` | 1440×900 | 390×844 | Tuần 7 ngày, ngày có slot xong, banner "Lịch học được dời", modal dời lịch |
| Path | `#/path` | 1440×900 | 390×844 | Unit mở/khóa/xong, modal lesson, checkpoint, kết quả |
| Listening | `#/listen` | 1440×900 | 390×844 | Ready, playing, answered, result |
| Speaking | `#/speak` | 1440×900 | 390×844 | Ready, recording, scored, result |
| Reading | `#/read` | 1440×900 | 390×844 | Đọc + sổ tay, quiz, kết quả |
| Writing | `#/write` | 1440×900 | 390×844 | Soạn, feedback, bài mẫu |
| Conversation | `#/chat` | 1440×900 | 390×844 | Chọn kịch bản, chat, tổng kết |
| Rewards | `#/rewards` | 1440×900 | 390×844 | Nhiệm vụ ngày/tuần, đã nhận, huy hiệu |
| Profile | `#/profile` | 1440×900 | 390×844 | Hero, 7 nhóm cài đặt (thêm Giao diện), modal đổi tên/xoá |
| Pronunciation | `#/pron` | 1440×900 | 390×844 | Thư viện 8 nhóm âm, chi tiết âm, 3 tốc độ, ghi âm, đã xong |
| Flashcards | `#/flashcards` | 1440×900 | 390×844 | Bộ thẻ, chọn 5/10/20, mặt trước/sau, 4 chế độ, kết quả |
| Exams | `#/exams` | 1440×900 | 390×844 | Danh sách đề, đang làm (timer/qnav), nộp bài, kết quả band |
| Grammar | `#/grammar` | 1440×900 | 390×844 | Tab bài học/quiz, sổ lỗi, phiên ôn spaced repetition |
| Dictionary | `#/dictionary` | 1440×900 | 390×844 | Tìm kiếm, lọc chủ đề, kết quả rỗng, đã lưu |
| Focus | `#/focus` | 1440×900 | 390×844 | Pomodoro chạy/dừng, ambient, phòng chung, modal mã mời/QR |
| Pricing | `#/pricing` | 1440×900 | 390×844 | Tháng/năm, 3 gói, gói hiện tại, FAQ |

Mỗi theme (Adults/Kids/Teens/Pro) nên có một frame dashboard + một frame practice đại diện để đối chiếu. Thêm một cặp frame **Dashboard Light / Dark** để kiểm bề mặt. Dùng **variable mode** thay vì duplicate toàn bộ.

### 2.3. Icon & minh hoạ

- Icon: inline SVG, grid 24, stroke 2, `stroke-linecap: round`, `stroke-linejoin: round`, `fill: none`, màu theo `currentColor`. Khi export đặt tên `icon/<name>-24`.
- Logo mark: SVG trong `LF.logoMark` (khối gradient + nét trắng), export `logo/linguaflow-mark.svg`.
- Ảnh minh hoạ có sẵn trong `vibe_images/`: `lumi-mascot_*.png` (linh vật), `cafe-conversation_*.png` (hội thoại), `travel-city_*.png` (du lịch). Đặt fill mode `cover`, bo theo `--radius-lg`.

---

## 3. Component set & variant

| Component | Properties | Variants |
| --- | --- | --- |
| `Button` | Style, Size, State, Icon | primary/gradient/soft/outline/ghost/white/danger · lg/md/sm · default/hover/active/disabled · left/none |
| `IconButton` | State | default/hover |
| `Card` | Padding, Style | 22/28 · default/hover/glass/flat |
| `Pill` | Tone, Size | primary/accent/sun/violet/success/ghost · sm/md/lg |
| `Chip` | State | off/on (aria-pressed) |
| `Avatar` | Size, Tone | sm/md/lg/xl · primary/alt/mint/gold |
| `Progress` | Size, Tone | sm/xs/md · primary/warm/gold/soft |
| `Ring` | Percent (variant 25/50/75/100) | SVG stroke, track `--bg-soft` |
| `Input` | State, Size | default/focus/error · md/lg; Textarea, Select cùng bộ |
| `SelectCard` | State | off/on, có/không icon |
| `Switch` | State | off/on (46×27, knob 21) |
| `Segmented` | Items (2–4) | active index |
| `NavItem` | State, Badge | default/hover/active · none/tag |
| `StatPill` | Kind | streak/coin/xp/default |
| `Modal` | Size, Actions | sm/md · 1–2 nút, danger |
| `Toast` | Tone | success/error/reward |
| `LessonRow` | State | locked/current/done |
| `PathNode` | State | locked/current/done/checkpoint |
| `OptionCard` | State | default/selected/correct/wrong/disabled |
| `MessageBubble` | Role | user/coach; có audio, có gợi ý |
| `ScenarioCard` | State | default/selected |
| `PlanRow` | State, Kind | next/default · flash/lesson/pron/exam/listen |
| `FeatureProgress` | Tone, Value | 7 hàng, thanh xs, icon tile |
| `BacTrack` | Value | 0/8…8/8 pip, foot link |
| `QuickTile` | Tone | primary/warm/violet/sun |
| `NotificationRow` | State | unread/read, icon tone, thời gian |
| `LumiDock` + `LumiModal` | State | dock nổi, modal 3 gợi ý + 2 CTA |
| `Flashcard` | Side, Box | front/back · box1–4; nút biết/chưa biết |
| `DeckCard` | Box | số thẻ, due, dot hộp |
| `IpaCard` / `RateButton` | State | default/active/slow/normal/fast |
| `ExamTimer` | State | ok/warn/danger (<2 phút) |
| `QuestionNav` | State | current/answered/default |
| `GrammarPoint` | State | collapsed/open; formula + ví dụ |
| `MistakeRow` | Kind, Due | grammar/pron/vocab/exam · đến hạn/đã hẹn |
| `DictEntry` | State | chưa lưu/đã lưu |
| `RoomCard` | Tone, Live | primary/violet/warm · số người |
| `WeekDay` | State | selected/today/done |
| `SlotRow` | State | done/open/shifted |
| `PriceCard` | Plan, Billing | free/plus/pro · month/year, featured |
| `Toggle` (sound/motion/surface) | State | on/off |

Quy ước đặt tên layer: `Card / Header / Title`, `Button / Label`, `Icon / Left`. Auto-layout cho mọi component; spacing dùng biến `space/*`; text style gắn token, không override màu thủ công.

---

## 4. Prototype & interaction spec

### 4.1. Luồng chính

```
Landing ──Bắt đầu──▶ Onboarding (5 bước) ──Hoàn tất──▶ Placement intro
   │                                                        │
   └──Khám phá demo──▶ Dashboard ◀──Kết quả/Vào tổng quan───┘
                          │
        ┌─────────────────┼──────────────────┬─────────────┐
        ▼                 ▼                  ▼             ▼
      Path            Practice (5)        Rewards       Profile
        │                 │                  │             │
        └──checkpoint─────┘                  └──claim──────┘

Tools (từ Dashboard / nav):
  Flashcards ─┐
  Pron IPA  ──┤
  Exams ──────┼──▶ ghi XP + logTool + sổ lỗi sai ──▶ Grammar (ôn lại)
  Grammar ────┤
  Dictionary ─┘
  Focus room ────▶ +XP theo phút tập trung
  Planner ──────▶ "Lịch học được dời" (shiftPlan)
  Pricing ──────▶ đổi profile.plan (demo)
```

- Chưa có hồ sơ → mọi route nội bộ chuyển về `#/onboard`.
- Có hồ sơ nhưng chưa làm placement → chuyển `#/placement`.
- Practice là **focus mode**: ẩn topbar + bottom nav mobile, có nút quay lại.

### 4.2. Chuyển cảnh & phản hồi

| Tương tác | Spec |
| --- | --- |
| Đổi route | Fade+slide nhẹ 12px, 450ms `ease-out`; thanh tiến trình giữ trạng thái |
| Đổi theme | Nền/chữ transition 320ms; không remount trang |
| Hover card | Nâng 3px + shadow md, 240ms |
| Nhấn nút | Scale 0.975, 180ms |
| Mở modal | Backdrop fade, panel popIn 320ms; Escape/backdrop đóng |
| Toast | Trượt lên 16px, tự ẩn ~2.8s, xếp chồng tối đa 3 |
| Trả lời đúng | Viền xanh + check pop 260ms; đúng toàn bộ → confetti + SFX reward |
| Trả lời sai | Rung nhẹ 2px, viền accent, hiện đáp án đúng |
| Ghi âm | Mic pulse (`pulseRing` 1.6s), waveform giả lập, nút dừng đỏ |
| Nhận thưởng | Count-up XP/coin, confetti 46–120 hạt, toast reward |
| Progress | Width transition 700ms `ease-out`; ring vẽ stroke-dashoffset 900ms |
| Lật thẻ | `rotateY` 180° 520ms `ease-out`, mặt sau cùng chiều cao; nút biết/chưa biết đổi màu hộp |
| Đồng hồ luyện đề | Đổi sang warn ≤5 phút, danger ≤2 phút; hết giờ tự nộp và khóa đáp án |
| Dời lịch | Banner trượt vào, slot 20:00 → 21:00, toast "Lịch học được dời sang 21:00" |
| Đổi bề mặt | `data-surface` đổi tức thì, transition màu 320ms; không remount |

### 4.3. Motion tokens

`--ease` = `.22,1,.36,1`; `--ease-out` = `.16,1,.3,1`; durations 180/320/450/600ms. Figma: Smart Animate **Ease Out Back** cho pop, **Ease Out** cho view; thời lượng 300–450ms.

### 4.4. Âm thanh

SFX tổng hợp WebAudio: `tap` (click nhẹ), `correct` (2 nốt đi lên), `wrong` (1 nốt trầm), `reward` (arpeggio). Không có file audio; nếu dựng prototype Figma, dùng file ngắn hoặc bỏ qua – trạng thái hình ảnh phải đủ nghĩa khi tắt tiếng.

---

## 5. Redline & thông số then chốt

| Thành phần | Desktop | Mobile |
| --- | --- | --- |
| Sidebar | 268px, pad 22/16, nav item 43px | Ẩn ≤920, thay bottom nav |
| Topbar | 72px, pad 0 32 | 62px, pad 0 16 |
| View | max 1300, pad 30 32 64 | pad 20 16 104 (chừa bottom nav) |
| Bottom nav | – | cao ~64 + safe-area, inset 10px, blur 22 |
| Card | radius 24, pad 22 | radius giữ theme, pad 17 |
| Nút | 46px; lg 55; sm 37 | lg 52 |
| Input | 46px, radius 14, focus ring 4px | giữ nguyên |
| Modal | max 520, pad 26, radius 24 | pad 20, radius 24, full-width −32 |
| Bài đọc | max 66ch, 17.5/29 | 16.5/28 |
| Touch target | ≥44px | ≥44px (nav, nút chính) |

Khoảng cách dọc: title→sub 4px; section head→nội dung 15px; card trong grid 18px; nhóm section 24–32px. Icon trong nút 18px, icon-only 19px, nav 19px.

---

## 6. QA checklist trước khi bàn giao Figma

- [ ] 4 theme dùng đúng variable mode, không có layer hard-code màu.
- [ ] Có đủ cặp Light/Dark cho ít nhất Dashboard, Flashcards, Exams, Pricing; status/box tone đổi theo bề mặt.
- [ ] Text style khớp bảng 1.4; không override size/weight ngoài style.
- [ ] Mọi frame mobile 390/504 không tràn ngang; bottom nav không che CTA cuối.
- [ ] Trạng thái focus/hover/active/disabled có đủ cho Button, Input, Chip, SelectCard, Switch.
- [ ] Modal có backdrop + nút đóng + phiên bản 1 nút/2 nút.
- [ ] Kiểm tra tương phản chữ – nền ≥4.5:1 (trừ ngoại lệ CTA gradient đã ghi ở tài liệu 02), gồm `ok/live/box` trên cả nền sáng và tối.
- [ ] Icon-only có label trong spec; ảnh có alt text.
- [ ] Prototype đi hết: Landing → Onboarding → Placement → Dashboard → 1 practice → Rewards → Profile.
- [ ] Prototype công cụ: Flashcards (5 thẻ) → Exams (nộp bài) → Grammar (ôn lỗi) → Planner (dời lịch) → Pricing.
- [ ] Bản mobile có focus mode (ẩn nav) cho 5 màn practice; công cụ giữ topbar + bottom nav.
- [ ] Xuất PDF/PNG contact sheet cho từng page; đính kèm link demo.

---

## 7. Xuất bàn giao

| Mục | Định dạng |
| --- | --- |
| Token | JSON (đã có) |
| Component | Figma library publish nội bộ |
| Spec | PDF redline + trang Handoff |
| Prototype | Link Figma (view) |
| Ảnh cover | PNG 1600×900 |
| Demo chạy được | `index.html` + source |

Khi có file `.fig`, đặt tại `design/linguaflow.fig` và cập nhật mục 1 của tài liệu này.