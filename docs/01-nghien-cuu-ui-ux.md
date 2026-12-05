# 01 · Nghiên cứu UI/UX các nền tảng học tiếng Anh

> Phạm vi: khảo sát sản phẩm quốc tế và Việt Nam, rút ra mẫu thiết kế (pattern) đã áp dụng cho LinguaFlow.
> Thời điểm khảo sát: 29/11/2026. Nguồn tham chiếu là website/help center công khai của từng sản phẩm (liệt kê ở cuối tài liệu).

---

## 1. Mục tiêu và phương pháp

**Câu hỏi nghiên cứu**

1. Những nền tảng học tiếng Anh thành công đang tổ chức **hành trình học** (onboarding → kiểm tra đầu vào → lộ trình → luyện tập → động lực) như thế nào?
2. Điều gì tạo cảm giác **tiến bộ rõ ràng** mà không gây áp lực?
3. Cùng một hệ thống có thể phục vụ **nhiều độ tuổi, trình độ, sở thích** mà vẫn giữ nhất quán thương hiệu không?
4. Các mẫu tương tác nào phù hợp để **tái hiện bằng HTML/CSS/JS thuần**, không phụ thuộc framework?

**Phương pháp**

- **Heuristic review** theo 10 nguyên tắc Nielsen: khả năng nhìn thấy trạng thái, khớp giữa hệ thống và thế giới thực, kiểm soát và tự do, nhất quán, ngăn lỗi, nhận biết thay vì ghi nhớ, linh hoạt, thiết kế tối giản, thông báo lỗi, trợ giúp.
- **Competitive benchmark**: 17 sản phẩm (11 quốc tế, 6 Việt Nam), đánh giá theo 6 nhóm: onboarding, lộ trình, phản hồi kỹ năng, động lực, cá nhân hóa, khả năng truy cập.
- **Pattern extraction**: mỗi quan sát phải trả lời được “áp dụng vào màn hình nào của LinguaFlow?”. Pattern không phục vụ mục tiêu bị loại bỏ.
- **Kiểm chứng**: các quyết định thiết kế được đối chiếu với WCAG 2.2, khung CEFR và lý thuyết động lực học (Self-Determination Theory, Fogg Behavior Model).
- Giới hạn: không có quyền truy cập dữ liệu nội bộ/analytics của các nền tảng; đánh giá dựa trên sản phẩm công khai, tài liệu trợ giúp và quan sát luồng sử dụng.

---

## 2. Bảng benchmark tổng hợp

| # | Nền tảng | Loại | Điểm mạnh UI/UX nổi bật | Điều không nên sao chép | Bài học cho LinguaFlow |
|---|----------|------|--------------------------|--------------------------|-------------------------|
| 1 | **Duolingo** | Quốc tế | Lộ trình dạng “path” một trục, tiến độ nhìn thấy từng bước; chuỗi ngày (streak), XP, league; bài học 3–5 phút; phản hồi đúng/sai tức thì kèm giải thích; nhân vật mascot tạo quan hệ | Hearts gây gián đoạn, áp lực league và thông báo thúc giục dễ thành “dark pattern” | Mô hình **một trục lộ trình + node hiện tại**, nhưng bỏ hearts; gamification nhẹ, không phạt |
| 2 | **Babbel** | Quốc tế | Cấu trúc khóa học theo tình huống thực; ôn tập lặp lại có chủ đích; nhận diện giọng nói; giao diện trưởng thành, ít nhiễu | Nội dung dày, ít “khoảnh khắc thắng” cho người mới | Bài học ngắn theo tình huống; ưu tiên **một mục tiêu mỗi phiên** |
| 3 | **Busuu** | Quốc tế | Kiểm tra đầu vào → study plan; cộng đồng sửa bài viết/nói; nội dung CEFR rõ ràng | Phụ thuộc cộng đồng, phản hồi không đồng nhất | Placement test + lộ trình CEFR; thay cộng đồng bằng **góp ý theo quy tắc minh bạch** |
| 4 | **Memrise** | Quốc tế | Video người bản xứ, học theo cụm thực; lặp lại ngắt quãng; AI chat luyện hội thoại | Khối lượng video lớn, khó cá nhân hóa sâu | Video/âm thanh ngắn + **cụm từ thực dụng**; nhấn mạnh nghe–nhại |
| 5 | **ELSA Speak** | Quốc tế | Chấm phát âm theo âm vị, phản hồi trực quan; lộ trình theo mục tiêu; bài luyện ngắn | Điểm số chi tiết dễ gây quá tải nhận thức | Thanh điểm + **word diff** đơn giản; gợi ý 1–2 âm cần sửa mỗi lần |
| 6 | **Cake** | Quốc tế | Clip hội thoại ngắn, shadowing, quiz; nhịp học nhanh, trẻ trung | Nội dung giải trí có thể lấn át mục tiêu học | Kịch bản hội thoại ngắn, **một lượt nói – một phản hồi** |
| 7 | **LingQ** | Quốc tế | Đọc hiểu với từ đã biết được tô màu, tra từ tại chỗ, đếm số từ biết | UI dày đặc với người mới | Từ mới gạch chấm, popover nghĩa + phát âm, **sổ tay trong bài đọc** |
| 8 | **Preply** | Quốc tế | Marketplace gia sư, lịch học rõ, đánh giá minh bạch | Không phải sản phẩm tự học; UI nặng luồng đặt lịch | Không sao chép marketplace; chỉ học cách **trình bày lựa chọn có so sánh** |
| 9 | **Cambly** | Quốc tế | Kết nối gia sư theo nhu cầu, phiên ngắn | Phụ thuộc người thật, chi phí cao | Định hướng “AI companion” thay cho gia sư 24/7 trong demo |
| 10 | **British Council LearnEnglish** | Quốc tế | Nội dung theo kỹ năng + CEFR; grammar/vocabulary reference đáng tin | Điều hướng phân mảnh, giao diện thiên tài liệu | Cấu trúc **4 kỹ năng độc lập** nhưng dùng chung shell |
| 11 | **Rosetta Stone** | Quốc tế | Immersion, luyện phát âm TruAccent, bài học nhất quán | Ít giải thích ngữ pháp cho người lớn | Ưu tiên ngữ cảnh; vẫn giữ **giải thích ngắn bằng tiếng Việt** |
| 12 | **Monkey Junior** | Việt Nam | Hình ảnh lớn, âm thanh rõ, trò chơi ngắn; báo cáo phụ huynh; nhân vật đồng hành | Màu sắc/hiệu ứng có thể quá tải | Theme kids: chữ tròn, nút lớn, **một hành động chính mỗi màn** |
| 13 | **Babilala** | Việt Nam | Gamification cho trẻ 3–8, nhân vật, phần thưởng trực quan | Nội dung học thuật mỏng ở cấp cao | Sticker/huy hiệu trực quan; giữ **mục tiêu học rõ** |
| 14 | **Elight** | Việt Nam | Video bài giảng, lộ trình giao tiếp/IELTS, CTA rõ | Landing nhiều CTA, luồng học phân tán | Landing một thông điệp; tách **học thử** và **vào học** |
| 15 | **IELTS Fighter** | Việt Nam | Lộ trình ôn thi, mock test, tài liệu theo band | Thiên luyện thi, ít cá nhân hóa sở thích | Giữ “path + checkpoint”; cá nhân hóa **chủ đề**, không chỉ band điểm |
| 16 | **Tiếng Anh 123** | Việt Nam | Phủ 4 kỹ năng + ngữ pháp/từ vựng; kho bài lớn | Giao diện cũ, mật độ thông tin cao | Ưu tiên **hệ thống điều hướng mới** và phân cấp thị giác |
| 17 | **IOE (Violympic)** | Việt Nam | Gắn với trường học/thi đua, quen thuộc học sinh | Áp lực xếp hạng, UI thiên bài thi | Bảng xếp hạng **“thân thiện”**, không hiển thị khoảng cách gây tự ti |

---

## 3. Phân tích sâu các mẫu quan trọng

### 3.1 Onboarding: hỏi ít, nhưng hỏi đúng

| Nền tảng | Cách làm | Hệ quả UX |
|----------|----------|-----------|
| Duolingo | Hỏi mục tiêu, thời gian mỗi ngày, trình độ tự đánh giá; cho phép bỏ qua | Vào học nhanh, cá nhân hóa vừa đủ |
| Busuu | Placement test ngắn + study plan | Người học thấy lộ trình “dành cho mình” |
| ELSA | Chọn mục tiêu nghề nghiệp/du lịch, kiểm tra phát âm | Nội dung sát nhu cầu |

**Áp dụng LinguaFlow:** 5 bước (tên + độ tuổi → mục tiêu → trình độ → sở thích → nhịp học/phong cách), mỗi bước một quyết định, có thanh tiến độ, cho phép “Chưa rõ trình độ”, và nút **“Xem nhanh với hồ sơ demo”** để người đánh giá sản phẩm vào thẳng dashboard.

### 3.2 Placement test: giảm lo âu, tăng niềm tin

- Busuu/ELSA dùng bài test ngắn, kết quả giải thích được.
- Người học sợ “bị chấm điểm” ở lần đầu; cần **quyền bỏ qua**, **đồng hồ có thể rời đi**, **kết quả kèm lời khuyên**.

**Áp dụng LinguaFlow:** 10 câu (nghe, ngữ pháp, từ vựng, đọc), 12 phút, điều hướng câu, nghe lại không giới hạn, nút “Bỏ qua bài test”, kết quả CEFR + radar 4 kỹ năng + 5 unit gợi ý. Không hiển thị “điểm số đáng sợ”; dùng ngôn ngữ “trình độ hiện tại”.

### 3.3 Lộ trình: một trục, nhiều trạng thái

- Duolingo: path dọc, node đã xong/đang học/khóa; mở khóa tuần tự.
- Babbel: cây khóa học theo tình huống.
- IELTS Fighter: lộ trình theo band.

**Áp dụng LinguaFlow:** 5 unit × 13 bài, mỗi hàng là một node; trạng thái **done / current / locked**; nhấn node mở modal tóm tắt (thời lượng, XP, kỹ năng) trước khi vào bài; checkpoint cuối khóa mở huy hiệu. Bổ sung **tuần học** và vòng tiến độ để trả lời “tuần này tôi đang ở đâu?”.

### 3.4 Phản hồi kỹ năng: cụ thể, ngắn, có bước tiếp theo

| Kỹ năng | Mẫu tham khảo | Cách LinguaFlow thể hiện |
|---------|----------------|--------------------------|
| Nghe | Duolingo/Babbel: nghe lại, chọn đáp án, giải thích | MCQ + dictation, nút nghe lại, gợi ý, giải thích đáp án, danh sách kết quả từng bước |
| Nói | ELSA: điểm phát âm, âm vị | Điểm 0–100, word diff (từ khớp/từ thiếu), 3 mức gợi ý, nghe mẫu |
| Đọc | LingQ: tra từ tại chỗ | Từ gạch chấm → popover nghĩa + IPA + phát âm; sổ tay từ đã chạm |
| Viết | Busuu: checklist + sửa bài | Đếm từ trực tiếp, checklist, phân tích theo quy tắc (độ dài, cấu trúc, chào/kết, từ khóa), bài mẫu |
| Hội thoại | Duolingo Max Roleplay, Memrise AI | Kịch bản theo node, gợi ý chất lượng tốt/ổn, gõ tự do so khớp, coach note, điểm phản xạ |

### 3.5 Động lực: “gamification nhẹ” thay vì áp lực

Các nền tảng lớn dùng chuỗi ngày, XP, league, huy hiệu, cửa hàng. Tác dụng tích cực: tạo **phần thưởng biến thiên**, cảm giác năng lực. Tác dụng tiêu cực khi lạm dụng: lo âu mất chuỗi, so sánh xã hội, học đối phó.

**LinguaFlow chọn các nguyên tắc:**

1. **Streak có thể bảo vệ** bằng vật phẩm (Băng bảo vệ chuỗi) thay vì trừng phạt.
2. **Bảng xếp hạng thân thiện**: chỉ hiển thị XP và chuỗi, không có “khu vực nguy hiểm”.
3. **Nhiệm vụ ngày không giới hạn thời gian**, có thể nhận bất cứ lúc nào trong ngày.
4. **Thử thách tuần** dựa trên số ngày có hoạt động, có nút nhận thưởng rõ ràng.
5. **Mục tiêu ngày điều chỉnh được** theo nhịp học (10–60 phút) và hiển thị mềm (“Còn 18 XP để chạm mục tiêu”).
6. Không dùng thông báo đe dọa mất chuỗi, không khóa bài học vì hết “tim”.

### 3.6 Cá nhân hóa: cùng nội dung, khác cách kể

| Chiều cá nhân hóa | Dữ liệu đầu vào | Tác động giao diện | Tác động nội dung |
|-------------------|-----------------|--------------------|-------------------|
| Độ tuổi | `ageGroup` | Theme màu, font, bo góc, mật độ, hiệu ứng | Giọng điệu, độ dài câu, loại phần thưởng |
| Mục tiêu | `goal` | Nhấn mạnh kỹ năng/CTA phù hợp | Chủ đề bài đọc, kịch bản hội thoại, đề viết |
| Trình độ | `level` (CEFR) | Hiển thị cấp, thanh tiến độ | Độ khó bài, tên lộ trình, gợi ý |
| Sở thích | `interests[]` | Thẻ chủ đề trong hồ sơ | Chọn bài đọc/nghe/hội thoại theo topic |
| Nhịp học | `minutes` | Mục tiêu XP/ngày, thời lượng bài | Số hoạt động gợi ý mỗi ngày |
| Phong cách | `style` | Biểu tượng, gợi ý trong onboarding | Câu tip học tập (VARK) |

### 3.7 Khả năng truy cập và thiết bị

- **Mobile-first**: bottom navigation 5 mục, vùng chạm lớn, thao tác một tay.
- **Desktop**: sidebar 268px, topbar 72px, nội dung nhiều cột.
- **Giảm chuyển động**: tôn trọng `prefers-reduced-motion` + công tắc trong Hồ sơ.
- **Bàn phím**: skip link, focus ring 3px, dialog đóng bằng Escape.
- **Màu sắc**: body text tương phản cao; các cặp màu nhỏ (pill, icon) dùng token `*-ink` đã kiểm tra WCAG AA.

---

## 4. Ma trận cá nhân hóa theo độ tuổi

| Thành tố | Nhi đồng (6–10) | Thiếu niên (11–17) | Người lớn (18+) | Chuyên nghiệp |
|----------|------------------|--------------------|------------------|----------------|
| Cảm hứng | Vui, khám phá, được khen | Năng lượng, thử thách, bản sắc | Tĩnh tại, tiến bộ bền vững | Hiệu quả, chuyên môn |
| Màu chủ đạo | Tím–xanh sáng | Tím–mint trên nền tối | Xanh ngọc–kem | Xanh navy–trắng |
| Kiểu chữ | Baloo 2 tròn | Be Vietnam Pro đậm | Lora + Be Vietnam Pro | Be Vietnam Pro, mật độ cao |
| Bo góc | 24–40px | 13–30px | 12–32px | 7–20px |
| Hiệu ứng | Nhiều, ngắn, rõ | Sống động, gradient | Nhẹ, chậm | Tối giản |
| Nội dung | Câu ngắn, hình ảnh, âm thanh | Chủ đề xã hội, game, phim | Du lịch, đời sống, công việc | Email, họp, thuyết trình |
| Phần thưởng | Sticker, huy hiệu | XP, chuỗi, bảng xếp hạng | Huy hiệu, xu, tiến độ | Số liệu, chứng nhận nội bộ |
| Điều hướng | Ít mục, nút lớn | Bottom nav + badge | Sidebar + tìm kiếm nhanh | Sidebar gọn, phím tắt |

---

## 5. Khoảng trống cạnh tranh và định vị

**Điều các sản phẩm giỏi riêng lẻ làm tốt:** Duolingo (thói quen), ELSA (phát âm), LingQ (đọc), Busuu (CEFR + cộng đồng), Monkey Junior (trẻ em), Preply/Cambly (gia sư).

**Điều ít sản phẩm làm cùng lúc:**

1. Một hệ thống **4 cá tính giao diện** cho 4 nhóm tuổi nhưng cùng kiến trúc thông tin.
2. **Placement CEFR + lộ trình + 4 kỹ năng + hội thoại AI** trong một sản phẩm tự học.
3. **Gamification nhẹ, có thể tắt hiệu ứng**, không dùng hearts/áp lực thời gian.
4. **Nội dung xoay theo sở thích** ngay trong bản demo (bài đọc, kịch bản, đề viết).

**Định vị LinguaFlow:** “Học tiếng Anh theo nhịp riêng — một sản phẩm, bốn cá tính, tiến bộ nhìn thấy mỗi ngày.”

---

## 6. Nguyên tắc thiết kế rút ra

1. **Một hành động chính mỗi màn hình.** Dashboard có “Tiếp tục học”; bài luyện có một CTA tiến bước.
2. **Trạng thái luôn nhìn thấy.** XP, chuỗi, mục tiêu ngày, tiến độ bài, số câu đúng/sai.
3. **Phản hồi trong 1 giây.** Chọn đáp án đổi màu ngay; ghi âm hiển thị interim; chat có typing indicator.
4. **Không chặn người học.** Có “Bỏ qua”, “Đổi kịch bản”, “Nghe mẫu”, “Gõ câu thay vì nói”.
5. **Giải thích thay vì chỉ cho điểm.** Mọi bài đều có “vì sao” và gợi ý bước tiếp theo.
6. **Cá nhân hóa có thể đảo ngược.** Người học đổi tuổi/mục tiêu/sở thích bất cứ lúc nào trong Hồ sơ.
7. **Trang trí phục vụ nội dung.** Gradient, confetti, mascot chỉ xuất hiện ở khoảnh khắc thành tựu.
8. **Tôn trọng sự chú ý.** Không autoplay âm thanh, không rung, không thông báo giả.

---

## 7. Bảng truy vết: nghiên cứu → màn hình

| Pattern | Nguồn cảm hứng | Màn hình LinguaFlow | Tệp triển khai |
|---------|----------------|---------------------|----------------|
| Onboarding nhiều bước, tiến độ rõ | Duolingo, Busuu | `#/onboard` | `assets/js/views/onboarding.js` |
| Placement CEFR + radar | Busuu, ELSA | `#/placement` | `assets/js/views/placement.js` |
| Path một trục + node trạng thái | Duolingo | `#/path` | `assets/js/views/path.js`, `assets/css/app-screens.css` |
| Nghe MCQ + dictation | Babbel, Duolingo | `#/listen` | `assets/js/views/listening.js` |
| Chấm nói + word diff | ELSA | `#/speak` | `assets/js/views/speaking.js` |
| Đọc có gloss từ mới | LingQ | `#/read` | `assets/js/views/reading.js` |
| Viết có checklist + bài mẫu | Busuu | `#/write` | `assets/js/views/writing.js` |
| Roleplay hội thoại | Duolingo Max, Memrise | `#/chat` | `assets/js/views/conversation.js` |
| Streak/XP/nhiệm vụ/cửa hàng | Duolingo, Monkey Junior | `#/rewards` | `assets/js/views/rewards.js` |
| Theme theo độ tuổi | Monkey Junior, Babilala | Toàn app | `assets/css/tokens.css` |
| Bảng xếp hạng thân thiện | Duolingo (có điều chỉnh) | Dashboard, Rewards | `dashboard.js`, `rewards.js` |

---

## 8. Nguồn tham khảo

**Sản phẩm**

- Duolingo — https://www.duolingo.com · Blog nghiên cứu: https://blog.duolingo.com
- Babbel — https://www.babbel.com
- Busuu — https://www.busuu.com
- Memrise — https://www.memrise.com
- ELSA Speak — https://elsaspeak.com
- Cake (CakeResume) — https://www.cake.me/english
- LingQ — https://www.lingq.com
- Preply — https://preply.com
- Cambly — https://www.cambly.com
- British Council LearnEnglish — https://learnenglish.britishcouncil.org
- Rosetta Stone — https://www.rosettastone.com
- Monkey Junior — https://monkeyjunior.com
- Babilala — https://babilala.vn
- Elight — https://elight.edu.vn
- IELTS Fighter — https://ielts-fighter.com
- Tiếng Anh 123 — https://tienganh123.com
- IOE — https://ioe.vn

**Lý thuyết và tiêu chuẩn**

- Nielsen, J. (1994). *10 Usability Heuristics for User Interface Design*. NN/g — https://www.nngroup.com/articles/ten-usability-heuristics/
- Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation. *American Psychologist, 55*(1), 68–78 — https://doi.org/10.1037/0003-066X.55.1.68
- Fogg, B. J. (2009). *A behavior model for persuasive design*. Stanford Behavior Design Lab — https://behaviordesign.stanford.edu/resources/fogg-behavior-model
- Eyal, N. (2014). *Hooked: How to Build Habit-Forming Products*. Portfolio.
- W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.2* — https://www.w3.org/TR/WCAG22/
- Council of Europe. *Common European Framework of Reference for Languages (CEFR)* — https://www.coe.int/en/web/common-european-framework-reference-languages

> Ghi chú: tên tính năng của các sản phẩm có thể thay đổi theo thời gian; tài liệu này mô tả mẫu thiết kế quan sát được tại thời điểm khảo sát, không phải đặc tả API của bên thứ ba.