# 02 · Hệ thống thiết kế LinguaFlow

> Tài liệu này mô tả design system đang chạy trong mã nguồn: kiến trúc token, typography, màu sắc – tương phản, spacing/layout, component, chuyển động và quy tắc cá nhân hóa. Mọi giá trị đều đối chiếu 1:1 với `assets/css/tokens.css` và `design/linguaflow.tokens.json`.

---

## 1. Kiến trúc token 3 lớp

```
design/linguaflow.tokens.json   ← nguồn sự thật (DTCG, import Tokens Studio)
        │
        ▼
assets/css/tokens.css           ← CSS custom properties toàn cục + 4 theme
        │
        ▼
components.css → screens.css → practice.css → app-screens.css → tools.css
        ← component chỉ đọc var(--*), không hard-code màu
```

- **Lớp global**: font, thang chữ, spacing, kích thước control, layout, breakpoint, motion – giống nhau ở cả 4 theme.
- **Lớp theme**: `html[data-theme="adults|kids|teens|pro"]` ghi đè màu, bo góc, đổ bóng, nền trang trí.
- **Lớp bề mặt**: `html[data-surface="light|dark"]` phủ thêm một lớp màu cho chế độ Sáng/Tối; mặc định mỗi theme giữ bề mặt gốc (Teens vốn tối, ba theme còn lại sáng).
- **Lớp component**: dùng ngữ nghĩa (`--card`, `--primary-soft`, `--primary-ink`…), không gọi mã màu trực tiếp.

Chuyển theme = đổi một attribute trên `<html>`; `LF.store.applyTheme()` đồng bộ `data-theme` với `profile.ageGroup`, `data-surface` với `profile.theme` (light/dark/system) và bật transition 320ms cho nền/chữ.

### File bàn giao

| File | Vai trò |
| --- | --- |
| [design/linguaflow.tokens.json](../design/linguaflow.tokens.json) | Token DTCG: set `global`, 4 set tuổi, 4 set bề mặt (`adultsDark`, `kidsDark`, `teensLight`, `proDark`). |
| [design/linguaflow.themes.json](../design/linguaflow.themes.json) | 8 theme Tokens Studio: 4 theme tuổi + 4 biến thể bề mặt; mỗi theme = `global` (source) + set tuổi + set bề mặt (enabled). |
| [assets/css/tokens.css](../assets/css/tokens.css) | Hiện thực CSS của token + reset + 4 theme + bề mặt sáng/tối + helper typography/layout. |
| [assets/css/components.css](../assets/css/components.css) | App shell + component nền tảng. |
| [assets/css/screens.css](../assets/css/screens.css) | Landing, onboarding, placement, chart dùng chung. |
| [assets/css/practice.css](../assets/css/practice.css) | 5 màn luyện tập. |
| [assets/css/app-screens.css](../assets/css/app-screens.css) | Dashboard, path, rewards, profile. |
| [assets/css/tools.css](../assets/css/tools.css) | Công cụ học: phát âm, thẻ từ, luyện đề, ngữ pháp, từ điển, phòng tự học, lịch học, gói học; dashboard bổ sung; responsive riêng. |

---

## 2. Typography

### Bộ chữ

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--font-ui` | `"Be Vietnam Pro", ui-sans-serif, system-ui, …` | Toàn bộ UI, nội dung bài học |
| `--font-display` | Adults: `"Lora", Georgia, serif` · Kids: `"Baloo 2"` · Teens/Pro: Be Vietnam Pro | Tiêu đề lớn, hero, onboarding |
| `--font-round` | `"Baloo 2", "Be Vietnam Pro", ui-rounded, sans-serif` | Theme Kids (thay display) |

Be Vietnam Pro hỗ trợ dấu tiếng Việt đầy đủ; Lora tạo cảm giác editorial cho người lớn; Baloo 2 tròn, thân thiện cho trẻ.

### Thang chữ

| Vai trò | Size | Weight | Line-height | Ghi chú |
| --- | --- | --- | --- | --- |
| Hero landing | `clamp(40px, 5vw, 66px)` | 600–800 | 1.04 | Adults 600, Kids 800 |
| Hero dashboard | `clamp(26px, 3vw, 38px)` | 700 | 1.15 | |
| Page title | 21px | 700 | 1.15 | Topbar, letter-spacing −0.025em |
| Section title | 19px | 700 | 1.15 | |
| Body | 15.5px | 400 | 1.55 | Mobile giữ 15.5px |
| Lede | 17.5px | 400 | 1.65 | Đoạn mở đầu |
| Small | 13.5px | 400–600 | 1.5 | Phụ đề, metadata |
| Tiny | 11.5px | 500–700 | 1.45 | Nhãn, ghi chú |
| Eyebrow | 12.5px | 700 | 1.2 | Uppercase, letter-spacing 0.14em |
| Reading | 17–18px | 400 | 1.65–1.75 | Bài đọc, bài viết |

Quy ước: tiêu đề `letter-spacing` từ −0.02em đến −0.035em; eyebrow +0.14em; nhãn uppercase +0.1em. Không dùng quá 3 cỡ chữ trong một card.

---

## 3. Màu sắc & theme

### Token màu ngữ nghĩa

| Nhóm | Token | Ý nghĩa |
| --- | --- | --- |
| Nền | `--bg`, `--bg-elev`, `--bg-soft`, `--bg-sink`, `--card` | Nền trang, bề mặt nổi, vùng chìm, card |
| Chữ | `--ink`, `--ink-2`, `--muted`, `--faint` | Chữ chính → phụ → ghi chú → trang trí |
| Đường | `--line`, `--line-strong`, `--card-border` | Viền thường / nhấn |
| Thương hiệu | `--primary`, `--primary-2`, `--primary-deep`, `--primary-soft`, `--on-primary` | Fill, gradient, nền nhạt, chữ trên fill |
| Ngữ nghĩa phụ | `--accent` (san hô), `--sun` (vàng), `--violet` (tím) + `*-soft` | Trạng thái, huy hiệu, biểu đồ |
| **Chữ trên nền nhạt** | `--primary-ink`, `--accent-ink`, `--sun-ink`, `--violet-ink` | Bắt buộc dùng khi đặt chữ/icon trên `*-soft` để đạt tương phản |
| Tương tác | `--focus`, `--nav-active`, `--overlay` | Focus ring, mục nav active, lớp phủ modal |
| Trạng thái | `--ok`, `--ok-soft`, `--ok-ink`, `--live`, `--live-soft`, `--live-ink` | Đúng/sai, đang trực tuyến, cảnh báo; thay cho màu success/error rời rạc |
| Hộp Leitner | `--box1..4`, `--box1-soft..`, `--box1-ink..` | Vàng → ngọc → xanh lá → tím; dot, viền thẻ, nhãn hộp |

**Quy tắc vàng:** `--primary`/`--accent`/`--sun`/`--violet`/`--ok`/`--live`/`--box*` là **màu fill**; bản `*-ink` là **màu chữ**. Không đặt chữ lên `*-soft` bằng màu fill gốc (trước đây gây fail 2.7–3.9:1, đã sửa).

### Bề mặt sáng / tối

`profile.theme` nhận `light | dark | system`; Hồ sơ có segmented "Giao diện". `LF.store.setTheme()` lưu lựa chọn, `applyTheme()` suy ra bề mặt thực tế (`system` theo `prefers-color-scheme`) và ghi `html[data-surface]`.

- **Light** là giao diện gốc của Adults/Kids/Pro; Teens có thêm bề mặt sáng tím nhạt cho ban ngày.
- **Dark** phủ nền, chữ, viền, `*-soft/ink`, bóng, overlay và nền trang trí; status + box tone có bộ giá trị riêng để giữ tương phản.
- Token JSON có 4 set bề mặt tương ứng; khi dựng Figma tạo thêm mode **Surface** (Light/Dark) trong cùng collection hoặc collection thứ hai.

### Bảng màu 4 theme

| Token | Adults (mặc định) | Kids | Teens | Pro |
| --- | --- | --- | --- | --- |
| `--bg` | `#f7f4ee` kem | `#fff7ec` kem ấm | `#090e1c` navy đen | `#f2f5f8` xám lạnh |
| `--card` | `#fffdf9` | `#ffffff` | `#121a2f` | `#ffffff` |
| `--ink` | `#17251f` | `#2a1b45` | `#eef2ff` | `#0f1e2e` |
| `--muted` | `#5f6f65` | `#7a6a8f` | `#93a0c2` | `#5d6e81` |
| `--primary` | `#0b8a6e` ngọc | `#6d5bf6` tím | `#8b7cff` tím sáng | `#1d4e89` navy |
| `--primary-soft` | `#ddf3ec` | `#ece8ff` | `rgba(139,124,255,.16)` | `#e3ecf7` |
| `--primary-ink` | `#076a54` | `#4f3fd6` | `#b9aeff` | `#143a67` |
| `--on-primary` | `#ffffff` | `#ffffff` | `#0b1020` | `#ffffff` |
| `--accent` | `#e8674a` | `#ff6f61` | `#ff8a6b` | `#d68a2c` |
| `--sun` | `#e9b53d` | `#ffb020` | `#ffd166` | `#c99a2e` |
| `--violet` | `#6d63d8` | `#a45cf0` | `#c4b5ff` | `#5b6fb8` |
| Display font | Lora | Baloo 2 | Be Vietnam Pro | Be Vietnam Pro |
| `--radius-lg` | 24px | 30px | 24px | 16px |
| `--shadow-lg` | mềm, xanh nhẹ | mềm, tím | đen sâu | mềm, xanh navy |
| Nền trang trí | 2 quầng radial | quầng + chấm bi | quầng + lưới | quầng + kẻ ngang |

### Tương phản đã kiểm (WCAG 2.2)

Đo bằng công thức relative luminance, so với ngưỡng AA 4.5:1 cho chữ thường:

| Cặp | Adults | Kids | Teens | Pro |
| --- | --- | --- | --- | --- |
| `ink` / `bg` | 14.48 | 14.74 | 17.21 | 15.41 |
| `muted` / `bg` | **4.85** | **4.61** | 7.38 | **4.78** |
| `primary-ink` / `primary-soft` | 5.66 | 5.82 | 7.91 | 9.62 |
| `accent-ink` / `accent-soft` | 5.26 | 5.33 | 6.56 | 5.80 |
| `sun-ink` / `sun-soft` | 5.54 | 5.57 | 9.77 | 5.54 |
| `violet-ink` / `violet-soft` | 5.07 | 5.50 | 7.93 | 5.71 |
| `on-primary` / `primary` | 4.31* | 4.69 | 5.79 | 8.39 |

\* Ngoại lệ đã biết: chữ trắng trên nút primary phẳng của Adults đạt 4.31:1 (sát ngưỡng 4.5). Các gradient thương hiệu (`--grad-primary`, `--grad-warm`) dùng cho logo/avatar/progress – không dùng làm nền chữ dài. Khi cần tuyệt đối AA, dùng `--primary-deep` (6.57:1 với trắng) cho nút CTA. Ghi nhận minh bạch thay vì đánh đổi nhận diện thương hiệu.

Các cặp chữ – nền nội dung (tiêu đề, đoạn văn, nhãn, pill, chip, nav) đều đạt AA sau khi thêm bộ token `*-ink` và chỉnh `--muted`.

---

## 4. Spacing, layout & breakpoint

### Thang spacing (4px base)

`4 · 6 · 8 · 10 · 12 · 16 · 18 · 20 · 22 · 24 · 28 · 32 · 40 · 56 · 80`

Dùng gap/grid thay margin rời; card cách nhau 18px; section cách 24–32px; nội dung card pad 22px (lớn 28px, mobile 17px).

### Layout

| Token | Giá trị | Ghi chú |
| --- | --- | --- |
| `--sidebar-w` | 268px (≤1120px: 236px) | Sidebar cố định desktop |
| `--topbar-h` | 72px (mobile 62px) | Sticky, blur nền |
| Content max | 1300px | `.view`, padding 30/32/64 |
| Bottom nav | ≤920px | Glass, cao ~64px + safe-area |
| Card radius | 24px (Kids 30, Pro 16) | Theo theme |
| Control height | 46px; large 55px; small 37px | Nút, input |

### Breakpoint & hành vi

| Mốc | Thay đổi chính |
| --- | --- |
| ≥1180px | Grid 4 cột đầy đủ, sidebar 268px |
| ≤1120px | Sidebar 236px, view pad 24/22 |
| ≤1024px | Grid 3→2 cột ở một số block, dashboard co |
| ≤920px | **Ẩn sidebar**, hiện bottom nav + logo mobile; topbar 62px; grid 4→2; focus-mode ẩn nav |
| ≤760px | Hero/landing xếp dọc, ảnh minh hoạ thu gọn |
| ≤640px | Toàn bộ grid về 1 cột; card pad 17px; modal 20px; nút lg 52px |
| ≤420px | Stat pill gọn, giảm chữ phụ |
| ≤380px | Ẩn tên thương hiệu mobile, pill sát hơn |

Đã QA không tràn ngang tại 390 / 504 / 920 / 1024 / 1440px trên 12 màn gốc; 8 màn công cụ mới kiểm ở 504px và rà breakpoint CSS 1180 / 1020 / 760 / 640 / 400.

---

## 5. Bo góc, đổ bóng, nền

- **Bo góc theo theme**: Adults 32/24/18/12/9 · Kids 40/30/24/16/12 · Teens 30/24/18/13/10 · Pro 20/16/13/9/7. Đây là tín hiệu "tuổi" mạnh nhất sau màu và font.
- **Đổ bóng**: 4 cấp `xs → sm → md → lg` + `--glow` màu thương hiệu cho CTA/brand mark. Teens dùng bóng đen sâu; Kids bóng mềm pha tím.
- **Nền trang trí** (`--bg-pattern` + `--bg-pattern-size`) đặt trên `body::before`, `pointer-events:none`, z-index 0: quầng radial, chấm bi (Kids), lưới 56px (Teens), kẻ ngang 64px (Pro).

---

## 6. Motion

| Token | Giá trị | Dùng |
| --- | --- | --- |
| `--dur` | 0.32s | Chuyển theme, màu nền |
| view | 0.45s `--ease-out` | `.view-enter` (viewIn) |
| `--ease` | `cubic-bezier(.22,1,.36,1)` | Hover, chuyển trạng thái |
| `--ease-out` | `cubic-bezier(.16,1,.3,1)` | Vào trang, progress |

Keyframes: `viewIn`, `fadeIn`, `popIn`, `toastIn/Out`, `shimmer`, `typing`, `floatY`, `pulseRing`, `pop`. Hiệu ứng đặc thù: confetti canvas khi nhận thưởng, count-up số XP, ring/radar vẽ bằng SVG, mic pulse khi ghi âm.

**Giảm chuyển động**: tôn trọng `prefers-reduced-motion` và công tắc "Chuyển động" trong Hồ sơ (`html[data-motion="off"]`) – vô hiệu animation/transition, giữ nguyên trạng thái cuối.

---

## 7. Component inventory

| Nhóm | Class | Biến thể / trạng thái |
| --- | --- | --- |
| App shell | `.app`, `.sidebar`, `.main-wrap`, `.topbar`, `.view`, `.bottom-nav` | Sticky topbar, sidebar blur, focus-mode |
| Nav | `.nav-item`, `.nav-group-label`, `.bottom-nav a` | hover, `.active` (`--nav-active`) |
| Brand | `.brand`, `.brand-mark`, `.brand-mobile` | Logo gradient, sub-label |
| Nút | `.btn` | `btn-primary`, `btn-gradient`, `btn-soft`, `btn-outline`, `btn-ghost`, `btn-white`, `btn-danger`, `btn-warm`; size `lg/sm`, `block`, `icon` |
| Card | `.card` | `card-pad`, `card-pad-lg`, `card-flat`, `card-hover`, `card-glass` |
| Pill/Chip | `.pill`, `.chip` | `primary/accent/sun/violet/success/ghost`, `sm/lg`; chip `aria-pressed` |
| Avatar | `.avatar` | `sm/lg/xl`, `alt`, `mint`, `gold`, `ring` |
| Tiến độ | `.progress` | `sm/xs`, `warm`, `gold`, `soft`; SVG `.ring`, `.radar` |
| Form | `.field`, `.label`, `.input`, `.textarea`, `.select`, `.input-wrap` | focus ring 4px `--primary-soft`; `.input-lg` |
| Chọn | `.select-card`, `.icon-tile`, `.switch`, `.segmented` | `aria-pressed`/`aria-checked`, icon tile `warm/sun/violet/solid` |
| Phản hồi | `.toasts`, `.toast`, `.modal`, `.modal-backdrop` | toast `success/error`, modal Escape/backdrop, action stack |
| Section | `.section-head`, `.section-title`, `.section-sub`, `.divider`, `.kbd`, `.dot-live` | |
| Grid | `.grid` + `g2/g3/g4/g-auto` | Tự co theo breakpoint |
| Kế hoạch ngày | `.plan-list`, `.plan-row`, `.plan-kind`, `.plan-chip`, `.plan-meta`, `.plan-start` | Hàng đầu `.next` nổi bật; nút Bắt đầu/Mở |
| Bậc & tiến độ | `.bac-card`, `.bac-track i.on`, `.feature-row`, `.feature-ico`, `.quick-tile` | 8 pip bậc, thanh % từng tính năng |
| Thẻ từ | `.deck-card`, `.fc-stage`, `.fc-face`, `.fc-word`, `.box-dot.b1–b4`, `.fc-rate` | Lật 3D, 4 hộp Leitner, phiên 5/10/20 thẻ |
| Phát âm | `.ipa-card`, `.sound-main`, `.mouth-card`, `.rate-btn.r1–r3`, `.confuse-card` | 3 tốc độ, mic, so sánh âm dễ lẫn |
| Luyện đề | `.exam-bar`, `.exam-timer`, `.exam-stage`, `.qnav-grid`, `.exam-review` | Đồng hồ đổi màu, điều hướng câu, auto-submit |
| Ngữ pháp & lỗi | `.gram-point.open`, `.gram-head`, `.gram-formula`, `.gram-ex-row`, `.mistake-row`, `.mistake-due` | Accordion, quiz, sổ lỗi spaced repetition |
| Từ điển | `.dict-search`, `.dict-entry`, `.dict-ipa`, `.dict-results`, `.dict-empty` | Tra cứu, lọc chủ đề, lưu thẻ |
| Tập trung | `.timer-card`, `.timer-display`, `.room-card`, `.room-live`, `.qr-sim` | Pomodoro 15/25/50, phòng chung, mã mời |
| Lịch học | `.week-strip`, `.week-day-btn.on`, `.slot-row`, `.shift-banner` | 7 ngày, dời buổi tối, đánh dấu xong |
| Gói học | `.price-card.featured`, `.price-amount`, `.price-list li.off`, `.faq-row` | Billing tháng/năm, bảng quyền lợi |
| Shell mở rộng | `.notif-panel`, `.notif-row`, `.lumi-dock`, `.surface-toggle` | Chuông + đọc tất cả, trợ lý Lumi, đổi nền |
| Tiện ích | `.flex/.col/.wrap/.grow/.gap-*/.mt-*/.mb-*`, `.muted/.faint/.small/.tiny/.bold`, `.sr-only`, `.skip-link` | |

Nguyên tắc component: một class gốc + modifier; trạng thái biểu diễn bằng ARIA (`aria-pressed`, `aria-checked`, `aria-current`) để CSS và screen reader cùng hiểu; mọi nút có `:focus-visible` 3px.

---

## 8. Quy tắc cá nhân hóa

| Đầu vào hồ sơ | Tác động giao diện | Tác động nội dung |
| --- | --- | --- |
| `ageGroup` = kids/teens/adults/pro | Đổi theme: font display, màu, bo góc, mật độ, nền | Giọng điệu Lumi, độ dài bài, gợi ý |
| `level` (A1–C2) | Nhãn trình độ, lộ trình 5 unit | Độ khó bài đọc/nghe, câu hỏi placement/checkpoint |
| `goal` (daily/travel/career/exam) | Nhãn mục tiêu ở dashboard | `topicFor()` chọn chủ đề; `writingFor()` chọn đề viết; `scenarioFor()` chọn hội thoại |
| `interests` (1–5 onboarding, 1–4 ở Hồ sơ) | Chip sở thích | Ưu tiên chủ đề bài đọc/nghe |
| `minutes` (10–60) | Vòng mục tiêu ngày | `goalXpFor()`: 10→20, 20→40, 30→60, 45→90, 60→120 XP/ngày |
| `style` (visual/audio/reading/kinesthetic) | Gợi ý định dạng | Thứ tự hoạt động gợi ý |
| `theme` (light/dark/system) | Bề mặt sáng/tối, không đổi theme tuổi | Không đổi nội dung |

Theme chuyển ngay khi đổi độ tuổi trong Hồ sơ; XP mục tiêu cập nhật tức thì; lộ trình và nội dung đổi theo mục tiêu/sở thích. Dashboard lấy `todayPlan()` (5 hoạt động theo lộ trình + thẻ đến hạn + thời gian), `featureProgress()` (7 tính năng) và `studySchedule()` (7 ngày, 2–3 slot/ngày). Chi tiết luồng: xem `docs/04-chuc-nang-tuong-tac.md`.

---

## 9. Accessibility

- **Skip link** "Bỏ qua điều hướng" hiện khi focus, trỏ tới `<main id="view" class="view">`.
- **Focus-visible**: outline 3px `--focus`, offset 2px, bo 8px – áp dụng toàn cục.
- **Keyboard**: modal đóng bằng Escape và backdrop; nút/ô chọn là `<button>` thật; form có label; không bắt buộc chuột.
- **ARIA**: `role="switch"` + `aria-checked`; `aria-pressed` cho lựa chọn; `aria-current="page"` cho nav; `aria-live` cho toast; icon-only button có `aria-label`; `aria-hidden` cho icon trang trí.
- **Chữ – nền**: bảng tương phản mục 3; `*-ink` cho mọi foreground trên nền nhạt.
- **Chuyển động**: tôn trọng `prefers-reduced-motion`; công tắc giảm chuyển động trong Hồ sơ.
- **Ngôn ngữ**: `lang="vi"`; nội dung tiếng Anh trong bài học dùng ngữ cảnh rõ ràng.
- **Touch target**: nút nhỏ nhất 37px (btn-sm), nav mobile 44px+; vùng chạm card lớn.

---

## 10. Cách mở rộng

1. Thêm theme tuổi: tạo set token trong `linguaflow.tokens.json`, thêm block `html[data-theme="…"]` (+ bề mặt dark/light) trong `tokens.css`, thêm entry trong `linguaflow.themes.json`, thêm lựa chọn độ tuổi trong `LF.data.ageGroups`.
2. Thêm bề mặt: tạo set `*Dark`/`*Light` cùng bộ key `color/shadow/background`, thêm block `html[data-theme][data-surface]` và theme tương ứng.
3. Chỉnh màu: sửa token, không sửa component; chạy lại bảng tương phản trước khi merge, kiểm cả bề mặt tối.
4. Thêm component: đặt trong `components.css` (nền tảng) hoặc `tools.css` (công cụ học), dùng token ngữ nghĩa, bổ sung trạng thái ARIA và responsive ≤640px.
5. Thêm màn hình: file `assets/js/views/*.js` theo lifecycle `{ render, mount, unmount }`; CSS vào đúng file nhóm; route khai báo trong `core.js` (kèm `nav`, `focus`, `title`, `sub`).

---

## Liên kết

- [01 · Nghiên cứu UI/UX](01-nghien-cuu-ui-ux.md)
- [03 · Handoff Figma](03-figma-handoff.md)
- [04 · Chức năng tương tác](04-chuc-nang-tuong-tac.md)
- [Token JSON](../design/linguaflow.tokens.json) · [Theme JSON](../design/linguaflow.themes.json)