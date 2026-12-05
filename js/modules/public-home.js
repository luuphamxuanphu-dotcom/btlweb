import { esc, href } from "../ui.js";

const levels = [
  ["A2", "Xây nền tảng", "Giao tiếp trong lớp và cuộc sống hằng ngày."],
  ["B1", "Tự tin cộng tác", "Làm việc nhóm và chuẩn bị thực tập."],
  ["B2", "Phát triển ý tưởng", "Thảo luận, trình bày và đọc có chọn lọc."],
  ["C1", "Diễn đạt chuyên sâu", "Rèn ngôn ngữ học thuật ở nhịp độ cao hơn."],
];

const features = [
  ["▤", "Từ vựng", "Lật thẻ, nghe phát âm và ôn từ cần nhớ."],
  ["♫", "Luyện nghe", "Nghe từng câu, điền từ và đối chiếu transcript."],
  ["✓", "Quiz", "Nhận đáp án cùng giải thích ngay sau khi làm."],
  ["▷", "Học qua video", "Xem bài do giảng viên công bố và luyện theo câu."],
];

// Chỉ hiển thị học liệu đang dùng. Bản nháp của giảng viên không xuất hiện ở trang khách.
export function getHomeLessons(db, level) {
  const visible = (rows) => (Array.isArray(rows) ? rows : [])
    .filter((row) => row.level === level && ["active", "published"].includes(row.status));
  return [
    ["Bộ từ vựng", visible(db?.vocabSets)[0]],
    ["Bài nghe", visible(db?.listeningLessons)[0]],
    ["Quiz", visible(db?.quizzes)[0]],
  ];
}

export function mountPublicHome(host, { db }) {
  let currentLevel = "A2";
  host.innerHTML = `<div class="lf-home">
    <section class="hero lf-home-hero" aria-labelledby="home-title">
      <div><span class="eyebrow">YOUR ENGLISH, YOUR JOURNEY</span>
        <h1 id="home-title">Một chút mỗi ngày.<br><em>Tự tin hơn mỗi bước.</em></h1>
        <p>Học tiếng Anh qua từ vựng, bài nghe, quiz và video. Sinh viên theo dõi tiến độ; giảng viên giao bài và phản hồi trên cùng một hệ thống.</p>
        <div class="row"><a class="btn primary" href="${href("register")}">Bắt đầu học</a><a class="btn" href="${href("visitor-preview")}">Học thử miễn phí</a></div>
        <p class="small">Lộ trình A2–C1 · Học liệu mẫu · Tiến độ theo tài khoản</p>
      </div>
      <div class="hero-art" aria-label="Minh họa flashcard">
        <div class="floating-tag one">✦ Small steps, big progress</div>
        <div class="hero-card"><span class="badge">WORD OF THE DAY</span><h2>collaborate</h2><p>/kəˈlæb.ə.reɪt/</p><hr class="divider"><strong>Cùng nhau tạo nên điều tốt hơn.</strong><p class="small">verb · hợp tác</p></div>
        <div class="floating-tag two">✓ Một từ mới. Một bước tiến.</div>
      </div>
    </section>
    <section class="lf-home-section" aria-labelledby="home-levels"><span class="eyebrow">MADE FOR YOUR LEVEL</span><h2 id="home-levels">Bắt đầu từ trình độ của bạn</h2>
      <p>Chọn cấp độ để xem học liệu mẫu đang có.</p>
      <div class="lf-home-levels" role="group" aria-label="Chọn cấp độ">${levels.map(([level, title, description]) => `<button type="button" class="lf-home-level" data-level="${level}" aria-pressed="false"><span class="badge">${level}</span><strong>${title}</strong><small>${description}</small></button>`).join("")}</div>
      <div class="lf-home-lessons" aria-live="polite"></div>
    </section>
    <section class="lf-home-section" aria-labelledby="home-features"><span class="eyebrow">LEARN BY DOING</span><h2 id="home-features">Bốn cách luyện tập trực quan</h2>
      <div class="lf-home-features">${features.map(([icon, title, description]) => `<article class="card"><span class="lf-home-feature-icon" aria-hidden="true">${icon}</span><h3>${title}</h3><p>${description}</p></article>`).join("")}</div>
    </section>
    <section class="lf-home-section lf-home-steps" aria-labelledby="home-steps"><span class="eyebrow">HOW IT WORKS</span><h2 id="home-steps">Học theo từng bước</h2>
      <ol><li><strong>Chọn cấp độ</strong><span>Bắt đầu bằng học liệu phù hợp.</span></li><li><strong>Luyện mỗi ngày</strong><span>Học từ, nghe, làm quiz và xem video.</span></li><li><strong>Nhận phản hồi</strong><span>Xem giải thích và góp ý của giảng viên.</span></li></ol>
    </section>
    <section class="lf-home-section" aria-labelledby="home-faq"><span class="eyebrow">FAQ</span><h2 id="home-faq">Câu hỏi thường gặp</h2>
      <div class="lf-home-faq"><details><summary>Tôi có thể học thử trước khi đăng ký không?</summary><p>Có. Trang học thử có flashcard và quiz mẫu; kết quả học thử không được lưu.</p></details>
      <details><summary>Tiến độ của tôi được lưu ở đâu?</summary><p>Trong nguyên mẫu này, tiến độ nằm trong LocalStorage của trình duyệt bạn đang dùng.</p></details>
      <details><summary>Giảng viên có thể giao và chấm bài không?</summary><p>Có. Tài khoản giảng viên demo tạo học liệu, giao bài và phản hồi; sinh viên thấy kết quả sau khi tải dữ liệu mới.</p></details></div>
    </section>
    <section class="lf-home-cta" aria-labelledby="home-cta"><div><span class="eyebrow">START SMALL, GROW STEADY</span><h2 id="home-cta">Sẵn sàng bắt đầu?</h2><p>Thử một bài học hoặc tạo tài khoản để lưu hành trình của bạn.</p></div><div class="row"><a class="btn" href="${href("visitor-preview")}">Xem bài mẫu</a><a class="btn primary" href="${href("register")}">Tạo tài khoản</a></div></section>
  </div>`;

  const levelButtons = [...host.querySelectorAll("[data-level]")];
  const lessonHost = host.querySelector(".lf-home-lessons");
  function showLevel(level) {
    currentLevel = level;
    levelButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.level === level)));
    const lessons = getHomeLessons(db, level).filter(([, lesson]) => lesson);
    lessonHost.innerHTML = lessons.length
      ? `<div class="lf-home-lesson-grid">${lessons.map(([kind, lesson]) => `<article class="card"><span class="badge">${kind}</span><h3>${esc(lesson.title)}</h3><a href="${href("visitor-preview")}?level=${encodeURIComponent(currentLevel)}">Thử cấp độ ${currentLevel} →</a></article>`).join("")}</div>`
      : `<div class="card lf-home-empty"><strong>Chưa có học liệu mẫu cấp ${currentLevel}</strong><p>Bạn có thể thử cấp độ khác hoặc quay lại sau khi giảng viên công bố bài mới.</p><a href="${href("visitor-preview")}">Xem học thử</a></div>`;
  }
  levelButtons.forEach((button) => { button.onclick = () => showLevel(button.dataset.level); });
  showLevel(currentLevel);
}
