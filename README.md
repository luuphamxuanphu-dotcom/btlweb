# LinguaFlow

**Giao diện học tiếng Anh cá nhân hóa** — demo UI/UX tương tác, xây bằng HTML/CSS/JavaScript thuần, tối ưu cho desktop và mobile.

LinguaFlow cá nhân hóa lộ trình **nghe – nói – đọc – viết – hội thoại AI** theo độ tuổi, trình độ, mục tiêu và sở thích; kèm hệ thống nhiệm vụ, chuỗi ngày, huy hiệu và phần thưởng nhẹ nhàng.

> Đây là bản demo portfolio: dữ liệu lưu cục bộ trong trình duyệt, không có backend, không gửi dữ liệu lên máy chủ.

---

## Chạy nhanh

**Cách 1 — mở trực tiếp**

```
Mở index.html bằng Chrome / Edge / Firefox / Safari
```

**Cách 2 — static server** (khuyến nghị nếu muốn dùng micro nhận diện giọng nói thật)

```bash
# Python
python -m http.server 5173

# hoặc Node
npx serve .
```

Mở `http://localhost:5173`.

Không cần cài đặt, build hay bundler. Font Google Fonts cần internet; khi offline, giao diện tự fallback về font hệ thống.

---

## Xem demo trong 1 phút

1. Mở trang chủ → bấm **Khám phá bản demo** để vào ngay Dashboard với hồ sơ **Minh Anh** (Adults, B1).
2. Hoặc bấm một **thẻ độ tuổi** → đi qua 5 bước onboarding → làm placement → Dashboard.
3. Thử đổi tuổi trong **Hồ sơ** để thấy 4 theme: Adults · Kids · Teens · Pro.
4. Vào **Phần thưởng** → nhận thử thách tuần (đã đủ 5 ngày) → mua khung avatar.
5. Làm một bài **Nghe** hoặc **Hội thoại AI** để thấy vòng XP + confetti.

Kịch bản demo chi tiết: [docs/04 · mục 6](docs/04-chuc-nang-tuong-tac.md#6-kịch-bản-demo-đề-xuất-5-phút).

---

## Tính năng

- **Landing** giới thiệu dải số liệu, tình huống thật (quán cà phê, du lịch), 4 phong cách học theo độ tuổi, cách học, CTA; hiệu ứng hiện dần khi cuộn (tôn trọng giảm chuyển động).
- **Onboarding 5 bước**: độ tuổi, mục tiêu, trình độ, sở thích, nhịp học — validate từng bước, xem trước theme.
- **Placement**: 10 câu / 12 phút, timer, câu nghe có audio, kết quả theo 4 kỹ năng, xếp trình độ A1–C2.
- **Dashboard**: mục tiêu ngày, XP/cấp, chuỗi, từ vựng, độ chính xác, biểu đồ tuần, radar kỹ năng, nhiệm vụ, bảng xếp hạng, sổ tay từ.
- **Lộ trình**: 5 unit · 13 bài, trạng thái mở/khóa/xong, modal xem trước, checkpoint 3 câu.
- **Luyện nghe**: trắc nghiệm + chính tả, audio TTS, gợi ý, chấm tương đồng.
- **Luyện nói**: nghe mẫu, ghi âm (Web Speech hoặc mô phỏng), chấm theo từ, điểm trung bình.
- **Luyện đọc**: bài theo chủ đề, chạm từ lưu sổ tay, nghe từng đoạn, quiz 2 câu.
- **Luyện viết**: đếm từ, checklist, góp ý theo cấu trúc/từ khóa/độ dài, bài mẫu.
- **Hội thoại AI**: 3 kịch bản, chọn câu hoặc tự gõ, điểm phản xạ, tổng kết.
- **Phần thưởng**: nhiệm vụ ngày, thử thách tuần, 10 huy hiệu, cửa hàng, bảng xếp hạng.
- **Hồ sơ**: đổi tên, theme theo tuổi, mục tiêu, sở thích, số phút, phong cách, âm thanh/chuyển động, reset.
- **Accessibility**: skip link, focus-visible, ARIA, giảm chuyển động, tương phản chữ nền đạt AA (trừ ngoại lệ đã ghi).

---

## Cấu trúc

```
.
├── index.html
├── assets/
│   ├── css/
│   │   ├── tokens.css        # token + 4 theme + reset
│   │   ├── components.css    # shell, button, card, input, modal…
│   │   ├── screens.css       # landing, onboarding, placement
│   │   ├── app-screens.css   # dashboard, path, rewards, profile
│   │   └── practice.css      # listen, speak, read, write, chat
│   └── js/
│       ├── icons.js          # bộ icon SVG 24px
│       ├── data.js           # nội dung, luật cá nhân hóa, seed
│       ├── core.js           # store, router, ui, speech, Sfx, charts
│       └── views/            # 12 view theo lifecycle render/mount
├── design/
│   ├── linguaflow.tokens.json  # token DTCG cho Tokens Studio
│   └── linguaflow.themes.json  # 4 theme Tokens Studio
├── docs/
│   ├── 01-nghien-cuu-ui-ux.md
│   ├── 02-he-thong-thiet-ke.md
│   ├── 03-figma-handoff.md
│   └── 04-chuc-nang-tuong-tac.md
└── vibe_images/              # ảnh minh hoạ (linh vật, cà phê, du lịch)
```

---

## Route

| Route | Màn hình |
| --- | --- |
| `#/` | Landing |
| `#/onboard` | Onboarding 5 bước |
| `#/placement` | Kiểm tra đầu vào |
| `#/dashboard` | Tổng quan |
| `#/path` | Lộ trình |
| `#/listen` | Luyện nghe |
| `#/speak` | Luyện nói |
| `#/read` | Luyện đọc |
| `#/write` | Luyện viết |
| `#/chat` | Hội thoại AI |
| `#/rewards` | Phần thưởng |
| `#/profile` | Hồ sơ |

Guard: chưa có hồ sơ → `#/onboard`; chưa làm placement → `#/placement`.

---

## Theme & token

| Theme | Đối tượng | Nhận diện |
| --- | --- | --- |
| `adults` (mặc định) | 18+ | Kem + xanh ngọc, Lora, bo góc vừa, thoáng |
| `kids` | 6–10 | Kem ấm + tím/xanh, Baloo 2, bo góc lớn, nút to |
| `teens` | 11–17 | Nền tối, gradient tím–mint, viền phát sáng |
| `pro` | Đi làm | Navy trên trắng xám, bo góc nhỏ, mật độ dày |

Token nguồn: [design/linguaflow.tokens.json](design/linguaflow.tokens.json) · Theme: [design/linguaflow.themes.json](design/linguaflow.themes.json) · Tài liệu: [docs/02](docs/02-he-thong-thiet-ke.md).

---

## Dữ liệu demo

- Lưu ở `localStorage` khoá `linguaflow.v1`.
- Hồ sơ mẫu: Minh Anh — 1320 XP, 240 xu, chuỗi 12 ngày, 4 bài lộ trình đã xong.
- Reset: **Hồ sơ → Đặt lại**, hoặc chạy trong Console:

```js
localStorage.removeItem("linguaflow.v1"); location.reload();
```

---

## Tài liệu bàn giao

| Tài liệu | Nội dung |
| --- | --- |
| [01 · Nghiên cứu UI/UX](docs/01-nghien-cuu-ui-ux.md) | Benchmark 17 sản phẩm trong/ngoài nước, pattern, nguyên tắc thiết kế |
| [02 · Hệ thống thiết kế](docs/02-he-thong-thiet-ke.md) | Token, typography, màu & tương phản, layout, component, motion, a11y |
| [03 · Handoff Figma](docs/03-figma-handoff.md) | Import Tokens Studio, variable modes, inventory frame/component, prototype, QA |
| [04 · Chức năng tương tác](docs/04-chuc-nang-tuong-tac.md) | Từng màn hình, hệ thống dùng chung, schema, kịch bản demo, responsive, hạn chế |

Figma: bản demo không kèm file `.fig`; `design/*.json` + tài liệu 03 là bản thay thế để dựng lại 1:1.

---

## Đã kiểm thử

- Responsive 390 / 504 / 920 / 1024 / 1440px trên 12 màn — không tràn ngang.
- Desktop: sidebar 268px; mobile ≤920px: bottom nav + focus mode cho practice.
- Tương phản chữ–nền nội dung ≥4.5:1 sau khi thêm token `*-ink`; ngoại lệ CTA gradient/avatar đã ghi rõ.
- Bàn phím: skip link, focus-visible, Escape đóng modal.

Chi tiết: [docs/04 · mục 7–9](docs/04-chuc-nang-tuong-tac.md#7-kiểm-thử-responsive).

---

## Hạn chế đã biết

- Không backend/auth; dữ liệu chỉ trong trình duyệt.
- TTS phụ thuộc giọng cài trên máy; nhận diện giọng nói bị mô phỏng khi mở `file://`.
- Chấm viết/hội thoại bằng heuristic, không gọi LLM.
- Dữ liệu nền là seed cố định; XP có thể cày lại; `pathDone` tăng ở mọi hoạt động (chủ ý cho demo).
- Một số vật phẩm cửa hàng chỉ mang tính trưng bày.

Danh sách đầy đủ: [docs/04 · mục 9](docs/04-chuc-nang-tuong-tac.md#9-đơn-giản-hoá-đã-biết-demo-không-phải-production).

---

## Ghi nhận

- Font: Be Vietnam Pro, Lora, Baloo 2 (Google Fonts, SIL Open Font License).
- Icon: bộ SVG tự vẽ theo phong cách stroke 24px.
- Ảnh gốc trong `vibe_images/` (linh vật Lumi, quán cà phê, thành phố du lịch); bản đã nén dùng trên giao diện nằm ở `assets/img/` (JPEG, tổng ~410 KB).
- Nội dung tiếng Anh và tiếng Việt biên soạn cho bản demo, không trích từ giáo trình có bản quyền.

---

**LinguaFlow** · Learn at your flow.