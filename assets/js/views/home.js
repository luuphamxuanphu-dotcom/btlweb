/* LinguaFlow — welcome / landing */
LF.views = LF.views || {};

LF.views.home = {
  render() {
    const profile = LF.store.getProfile();
    const hasProfile = !!profile;
    const ages = LF.data.ageGroups;

    const previews = {
      kids: `<div class="age-mock mock-kids">
        <div class="mock-row"><span class="mock-dot">L</span><span class="mock-pill">Unit 1 · Pets</span></div>
        <div class="mock-big">otter</div>
        <div class="mock-sub">con rái cá</div>
        <div class="mock-options"><span class="on">otter</span><span>eagle</span></div>
        <div class="mock-bar"><i style="width:62%"></i></div>
      </div>`,
      teens: `<div class="age-mock mock-teens">
        <div class="mock-row"><span class="mock-pill">STREAK</span><span class="mock-xp">+120 XP</span></div>
        <div class="mock-streak"><b>12</b><span>ngày liên tiếp</span></div>
        <div class="mock-weeks"><i style="height:40%"></i><i style="height:70%"></i><i style="height:52%"></i><i class="on" style="height:92%"></i><i style="height:60%"></i><i style="height:78%"></i><i style="height:35%"></i></div>
      </div>`,
      adults: `<div class="age-mock mock-adults">
        <span class="mock-pill">Đọc · B1</span>
        <div class="mock-serif">A table is a classroom</div>
        <div class="mock-line"></div><div class="mock-line short"></div>
        <div class="mock-vocab">flavour <span>hương vị</span></div>
      </div>`,
      pro: `<div class="age-mock mock-pro">
        <div class="mock-row"><span class="mock-pill">MEETING</span><span class="mock-check">Done</span></div>
        <div class="mock-pro-row"><span>Email khách hàng</span><b>92%</b></div>
        <div class="mock-pro-row"><span>Thuyết trình</span><b>78%</b></div>
        <div class="mock-bar"><i style="width:84%"></i></div>
      </div>`
    };

    const ageCards = ages.map(a => `
      <article class="age-card" data-age="${a.id}">
        ${previews[a.id] || ""}
        <div class="age-body">
          <div class="flex items-center justify-between">
            <h3>${a.name}</h3>
            <span class="pill pill-sm">${a.range}</span>
          </div>
          <p>${a.desc}</p>
          <button class="link age-try" data-age-try="${a.id}">Thử phong cách này ${LF.icon("arrow-right")}</button>
        </div>
      </article>`).join("");

    const features = [
      { icon: "target", tone: "primary", title: "Kiểm tra đầu vào 3 phút", desc: "10 câu hỏi nghe, đọc, ngữ pháp và từ vựng. Kết quả CEFR kèm biểu đồ kỹ năng." },
      { icon: "map", tone: "warm", title: "Lộ trình thích ứng", desc: "Các unit mở dần theo tiến độ, có điểm dừng ôn tập và thử thách cấp độ." },
      { icon: "headphones", tone: "violet", title: "Bốn kỹ năng, một nhịp", desc: "Nghe – nói – đọc – viết được thiết kế như những buổi luyện ngắn, có phản hồi ngay." },
      { icon: "message", tone: "primary", title: "Gia sư hội thoại AI", desc: "Nhập vai tình huống thật, gợi ý câu nói, dịch nghĩa và sửa lỗi tinh tế." },
      { icon: "gift", tone: "sun", title: "Kỷ luật nhẹ nhàng", desc: "Chuỗi ngày, nhiệm vụ vừa sức và phần thưởng giúp bạn quay lại mỗi ngày." },
      { icon: "chart", tone: "violet", title: "Tiến bộ nhìn thấy được", desc: "Mục tiêu ngày, tuần và báo cáo kỹ năng — không chỉ là cảm giác “đã học”." }
    ].map(f => `
      <div class="feature-card card card-hover">
        <span class="icon-tile ${f.tone}">${LF.icon(f.icon)}</span>
        <h3>${f.title}</h3>
        <p>${f.desc}</p>
      </div>`).join("");

    const steps = [
      { n: "01", title: "Chọn cách bạn học", desc: "Độ tuổi, mục tiêu, sở thích và quỹ thời gian mỗi ngày." },
      { n: "02", title: "Đo trình độ hiện tại", desc: "Bài kiểm tra ngắn cho biết điểm mạnh, điểm cần ưu tiên." },
      { n: "03", title: "Học theo lộ trình riêng", desc: "Mỗi ngày một nhiệm vụ vừa sức, có AI đồng hành." }
    ].map(s => `
      <div class="step-card">
        <span class="step-n">${s.n}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </div>`).join("");

    return `
      <div class="landing">
        <header class="landing-nav">
          <a class="brand" href="#/">
            <span class="brand-mark">${LF.logoMark()}</span>
            <span>LinguaFlow<small>LEARN AT YOUR FLOW</small></span>
          </a>
          <nav class="landing-links" aria-label="Giới thiệu">
            <a href="#cach-hoc">Cách học</a>
            <a href="#phong-cach">Phong cách</a>
            <a href="#ky-nang">Kỹ năng</a>
          </nav>
          <div class="flex items-center gap-8">
            <button class="btn btn-ghost btn-sm desktop-only" id="demoTop">${hasProfile ? "Vào học" : "Xem demo"}</button>
            <a class="btn btn-primary btn-sm" href="${hasProfile ? "#/dashboard" : "#/onboard"}">${hasProfile ? "Tiếp tục học" : "Bắt đầu"}</a>
          </div>
        </header>

        <section class="hero">
          <div class="hero-copy">
            <span class="eyebrow"><span class="dot"></span>Gia sư tiếng Anh cá nhân hóa</span>
            <h1 class="display">Mỗi người một nhịp học.<br><span class="text-gradient">Một lộ trình riêng.</span></h1>
            <p class="lede">LinguaFlow lắng nghe mục tiêu, sở thích và quỹ thời gian của bạn, rồi thiết kế hành trình nghe – nói – đọc – viết cùng gia sư AI. Không bài học thừa. Không áp lực vô ích.</p>
            <div class="hero-cta">
              <button class="btn btn-primary btn-lg" id="heroStart">${hasProfile ? "Xem tổng quan hôm nay" : "Bắt đầu 3 phút"}</button>
              <button class="btn btn-outline btn-lg" id="heroDemo">${LF.icon("play")} ${hasProfile ? "Chạy lại cá nhân hóa" : "Xem bản demo"}</button>
            </div>
            <div class="hero-proof">
              <div class="proof-avatars">
                <span class="avatar sm gold">TH</span>
                <span class="avatar sm mint">BL</span>
                <span class="avatar sm alt">ND</span>
                <span class="avatar sm">QH</span>
              </div>
              <div>
                <div class="stars">${LF.icon("star")}${LF.icon("star")}${LF.icon("star")}${LF.icon("star")}${LF.icon("star")}</div>
                <p class="small muted"><b class="ink">12.000+</b> người học đang giữ nhịp mỗi ngày</p>
              </div>
            </div>
          </div>

          <div class="hero-visual" aria-hidden="true">
            <div class="hero-glow"></div>
            <div class="hero-img-wrap">
              <img src="assets/img/lumi.png" alt="Lumi — bạn đồng hành học tiếng Anh" class="hero-mascot">
            </div>
            <div class="float-card float-streak">
              <span class="float-ico warm">${LF.icon("flame")}</span>
              <div><b>12 ngày</b><span>chuỗi học liên tiếp</span></div>
            </div>
            <div class="float-card float-chat">
              <div class="chat-line"><span class="avatar sm gold">M</span><div class="bubble">Could I get a flat white to go, please?</div></div>
              <div class="chat-line right"><div class="bubble ai">Sure! Anything to eat?</div></div>
            </div>
            <div class="float-card float-goal">
              ${LF.ui.ring(75, { size: 58, stroke: 8, label: "75%" })}
              <div><b>Mục tiêu hôm nay</b><span>30 / 40 XP</span></div>
            </div>
            <div class="float-card float-score">
              <span class="float-ico violet">${LF.icon("mic")}</span>
              <div><b>Phát âm 86/100</b><span>“to go” đã chuẩn hơn</span></div>
            </div>
          </div>
        </section>

        <section class="landing-section" id="phong-cach">
          <div class="landing-head">
            <div>
              <span class="eyebrow"><span class="dot"></span>Cá nhân hóa thực sự</span>
              <h2 class="display">Một sản phẩm, bốn phong cách học.</h2>
            </div>
            <p class="landing-head-note">Màu sắc, kiểu chữ, mật độ thông tin và cách động viên đều thay đổi theo độ tuổi — nhưng giữ nguyên một hệ thống trải nghiệm.</p>
          </div>
          <div class="age-grid">${ageCards}</div>
        </section>

        <section class="landing-section" id="cach-hoc">
          <div class="steps-wrap">
            <div class="landing-head">
              <div>
                <span class="eyebrow"><span class="dot"></span>Bắt đầu nhẹ nhàng</span>
                <h2 class="display">Ba bước để có lộ trình của riêng bạn.</h2>
              </div>
              <button class="btn btn-soft" id="stepsStart">Bắt đầu ngay ${LF.icon("arrow-right")}</button>
            </div>
            <div class="steps-grid">${steps}</div>
          </div>
        </section>

        <section class="landing-section" id="ky-nang">
          <div class="landing-head">
            <div>
              <span class="eyebrow"><span class="dot"></span>Trọn vẹn kỹ năng</span>
              <h2 class="display">Mọi thứ bạn cần, trong một nhịp học.</h2>
            </div>
            <p class="landing-head-note">Không phải một kho bài tập. Đây là một hệ thống có phản hồi, đo lường và động lực.</p>
          </div>
          <div class="feature-grid">${features}</div>
        </section>

        <section class="cta-band">
          <div>
            <span class="eyebrow light"><span class="dot"></span>Sẵn sàng?</span>
            <h2 class="display">Tìm nhịp học của bạn ngay hôm nay.</h2>
            <p>Ba phút kiểm tra đầu vào. Một lộ trình được thiết kế riêng. Mỗi ngày chỉ cần 15 phút.</p>
          </div>
          <div class="cta-band-actions">
            <button class="btn btn-white btn-lg" id="bandStart">Tạo lộ trình của tôi ${LF.icon("arrow-right")}</button>
            <button class="btn btn-on-dark btn-lg" id="bandDemo">${LF.icon("play")} Chạy demo</button>
          </div>
          <img src="assets/img/lumi.png" alt="" class="cta-mascot">
        </section>

        <footer class="landing-foot">
          <a class="brand" href="#/">
            <span class="brand-mark">${LF.logoMark()}</span>
            <span>LinguaFlow<small>LEARN AT YOUR FLOW</small></span>
          </a>
          <p class="small muted">Bản demo UI/UX · Dữ liệu học tập được lưu cục bộ trên trình duyệt của bạn.</p>
          <div class="foot-tags">
            <span class="pill pill-sm">${LF.icon("shield")} Không quảng cáo</span>
            <span class="pill pill-sm">${LF.icon("globe")} VI / EN</span>
            <span class="pill pill-sm">${LF.icon("book")} CEFR A1–C2</span>
          </div>
        </footer>
      </div>`;
  },

  mount(root) {
    const hasProfile = !!LF.store.getProfile();

    const goStart = (age) => {
      if (age) LF.presetAge = age;
      else LF.presetAge = null;
      LF.router.nav("onboard");
    };

    const goDemo = () => {
      if (hasProfile) { LF.router.nav("dashboard"); return; }
      LF.store.createProfile({
        name: "Minh Anh", ageGroup: "adults", goal: "daily", level: "B1",
        selfLevel: "B1", interests: ["travel", "food"], minutes: 20, style: "visual"
      });
      LF.store.updateProfile({ placementDone: true });
      LF.ui.sfx("reward");
      LF.ui.toast("Đã tạo hồ sơ demo cho Minh Anh", { type: "success", icon: "sparkles" });
      LF.router.nav("dashboard");
    };

    const startBtn = root.querySelector("#heroStart");
    if (startBtn) startBtn.addEventListener("click", () => hasProfile ? LF.router.nav("dashboard") : goStart());
    const demoBtn = root.querySelector("#heroDemo");
    if (demoBtn) demoBtn.addEventListener("click", () => hasProfile ? goStart() : goDemo());
    const demoTop = root.querySelector("#demoTop");
    if (demoTop) demoTop.addEventListener("click", goDemo);
    const stepsStart = root.querySelector("#stepsStart");
    if (stepsStart) stepsStart.addEventListener("click", () => goStart());
    const bandStart = root.querySelector("#bandStart");
    if (bandStart) bandStart.addEventListener("click", () => goStart());
    const bandDemo = root.querySelector("#bandDemo");
    if (bandDemo) bandDemo.addEventListener("click", goDemo);

    root.querySelectorAll("[data-age-try]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        goStart(btn.getAttribute("data-age-try"));
      });
    });
    root.querySelectorAll(".age-card").forEach(card => {
      card.addEventListener("click", () => goStart(card.getAttribute("data-age")));
    });
  }
};