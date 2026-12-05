/* LinguaFlow — profile: identity, personalization, settings */
LF.views = LF.views || {};

LF.views.profile = (function () {
  const { esc, fmt, levelFromXp } = LF.util;

  const ageTone = { kids: "violet", teens: "warm", adults: "", pro: "sun" };

  function joinedLabel(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "Hôm nay";
    return new Intl.DateTimeFormat("vi-VN", { month: "long", year: "numeric" }).format(d);
  }

  function heroHTML(profile, p) {
    const age = LF.data.ageGroups.find(a => a.id === profile.ageGroup) || LF.data.ageGroups[2];
    const goal = LF.data.goals.find(g => g.id === profile.goal) || LF.data.goals[0];
    const level = profile.level || "B1";
    const info = LF.data.levelInfo[level] || LF.data.levelInfo.B1;
    const styleLabel = (LF.data.styles.find(s => s.id === profile.style) || {}).label || "Hình ảnh";
    return `
      <section class="profile-hero card">
        <div class="profile-avatar-wrap">
          <span class="avatar xl ${p.owned.includes("frame") ? "ring" : ""}">${esc(LF.util.initials(profile.name))}</span>
          <span class="pill pill-primary pill-sm profile-level">${level}</span>
        </div>
        <div class="profile-id">
          <span class="eyebrow"><span class="dot"></span>Hồ sơ người học</span>
          <h2>${esc(profile.name)}</h2>
          <div class="profile-chips">
            <span class="pill pill-ghost">${LF.icon(age.icon)} ${esc(age.name)} · ${esc(age.range)}</span>
            <span class="pill pill-ghost">${LF.icon("target")} ${esc(goal.label)}</span>
            <span class="pill pill-ghost">${LF.icon(styleLabel === "Âm thanh" ? "headphones" : "eye")} Học bằng ${esc(styleLabel.toLowerCase())}</span>
          </div>
          <p class="muted small mt-8">${LF.icon("info")} ${esc(info.note)} · Tham gia ${esc(joinedLabel(p.joined))}.</p>
        </div>
        <div class="profile-stats">
          <div><b>${fmt(p.xp)}</b><span>XP tích luỹ</span></div>
          <div><b>${p.streak}</b><span>ngày chuỗi</span></div>
          <div><b>${fmt(p.stats.words)}</b><span>từ vựng</span></div>
        </div>
        <div class="profile-hero-actions">
          <button class="btn btn-outline btn-sm" data-edit-name>${LF.icon("edit")} Đổi tên</button>
          <a class="btn btn-ghost btn-sm" href="#/placement">${LF.icon("rotate")} Kiểm tra lại trình độ</a>
        </div>
      </section>`;
  }

  function ageHTML(profile) {
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Giao diện theo độ tuổi</h3>
            <p class="section-sub">Màu sắc, bo góc và nhịp chữ thay đổi ngay khi bạn chọn.</p>
          </div>
          <span class="pill pill-ghost pill-sm">${LF.icon("palette")} Cá nhân hóa</span>
        </div>
        <div class="profile-age-grid">
          ${LF.data.ageGroups.map(a => `
            <button class="select-card" aria-pressed="${profile.ageGroup === a.id}" data-age="${a.id}">
              <span class="icon-tile ${ageTone[a.id]}">${LF.icon(a.icon)}</span>
              <span class="grow">
                <span class="sc-title">${esc(a.name)}</span>
                <span class="sc-sub">${esc(a.range)} · ${esc(a.highlights[0])}</span>
              </span>
              <span class="check">${LF.icon("check")}</span>
            </button>`).join("")}
        </div>
      </section>`;
  }

  function goalHTML(profile) {
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Mục tiêu học</h3>
            <p class="section-sub">Lumi dùng mục tiêu để chọn chủ đề và tình huống.</p>
          </div>
        </div>
        <div class="profile-goal-grid">
          ${LF.data.goals.map(g => `
            <button class="select-card" aria-pressed="${profile.goal === g.id}" data-goal="${g.id}">
              <span class="icon-tile ${g.id === "career" ? "sun" : g.id === "exam" ? "violet" : "warm"}">${LF.icon(g.icon)}</span>
              <span class="grow">
                <span class="sc-title">${esc(g.label)}</span>
                <span class="sc-sub">${esc(g.desc)}</span>
              </span>
              <span class="check">${LF.icon("check")}</span>
            </button>`).join("")}
        </div>
      </section>`;
  }

  function interestsHTML(profile) {
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Sở thích nội dung</h3>
            <p class="section-sub">Chọn ít nhất 1, tối đa 4 — bài đọc và hội thoại sẽ xoay quanh các chủ đề này.</p>
          </div>
          <span class="pill pill-ghost pill-sm" id="interestCount">${(profile.interests || []).length}/4</span>
        </div>
        <div class="profile-interest-grid">
          ${LF.data.interests.map(it => `
            <button class="chip" aria-pressed="${(profile.interests || []).includes(it.id)}" data-interest="${it.id}">
              ${LF.icon(it.icon)} ${esc(it.label)}
            </button>`).join("")}
        </div>
      </section>`;
  }

  function minutesHTML(profile) {
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Thời lượng mỗi ngày</h3>
            <p class="section-sub">Mục tiêu XP hôm nay được tính lại theo lựa chọn của bạn.</p>
          </div>
          <span class="pill pill-sun pill-sm">${LF.icon("bolt")} ${LF.store.getProgress().dailyGoal} XP/ngày</span>
        </div>
        <div class="ob-min-grid">
          ${LF.data.minuteOptions.map(o => `
            <button class="select-card min-card" aria-pressed="${Number(profile.minutes) === o.id}" data-min="${o.id}">
              <span class="sc-title">${o.label}</span>
              <span class="sc-sub">${o.desc}</span>
              <span class="check">${LF.icon("check")}</span>
            </button>`).join("")}
        </div>
      </section>`;
  }

  function styleHTML(profile) {
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Cách học phù hợp</h3>
            <p class="section-sub">Gợi ý nhỏ xuất hiện trong lộ trình và các bài luyện.</p>
          </div>
        </div>
        <div class="profile-style-grid">
          ${LF.data.styles.map(s => `
            <button class="select-card" aria-pressed="${profile.style === s.id}" data-style="${s.id}">
              <span class="icon-tile ${s.id === "audio" ? "sun" : s.id === "reading" ? "violet" : s.id === "kinesthetic" ? "warm" : ""}">${LF.icon(s.icon)}</span>
              <span class="grow">
                <span class="sc-title">${esc(s.label)}</span>
                <span class="sc-sub">${esc(s.desc)}</span>
              </span>
              <span class="check">${LF.icon("check")}</span>
            </button>`).join("")}
        </div>
        <div class="ob-tip mt-16">${LF.icon("lightbulb")}<span>${esc(LF.data.styleTips[profile.style] || LF.data.styleTips.visual)}</span></div>
      </section>`;
  }

  function appearanceHTML(profile) {
    const cur = profile.theme || "system";
    const opts = [
      { id: "light", label: "Sáng", icon: "sun" },
      { id: "dark", label: "Tối", icon: "moon" },
      { id: "system", label: "Theo hệ thống", icon: "settings" }
    ];
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Giao diện</h3>
            <p class="section-sub">Chọn nền sáng, tối hoặc theo cài đặt thiết bị.</p>
          </div>
        </div>
        <div class="segmented appearance-seg" role="group" aria-label="Giao diện">
          ${opts.map(o => `
            <button class="${cur === o.id ? "active" : ""}" aria-pressed="${cur === o.id}" data-appearance="${o.id}">
              ${LF.icon(o.icon)} ${o.label}
            </button>`).join("")}
        </div>
        <p class="tiny muted mt-12">Giao diện tối dùng bảng màu dịu hơn để học buổi đêm. Tuỳ chọn “Theo hệ thống” sẽ tự đổi khi thiết bị chuyển chế độ.</p>
      </section>`;
  }

  function settingsHTML(profile, p) {
    const level = profile.level || "B1";
    const info = LF.data.levelInfo[level] || LF.data.levelInfo.B1;
    return `
      <section class="card card-pad">
        <div class="section-head">
          <div>
            <h3 class="section-title">Cài đặt học tập</h3>
            <p class="section-sub">Điều chỉnh trải nghiệm theo môi trường của bạn.</p>
          </div>
        </div>
        <div class="setting-list">
          <div class="setting-row">
            <span class="icon-tile">${LF.icon("volume")}</span>
            <div class="grow"><b>Hiệu ứng âm thanh</b><span>Âm báo khi trả lời đúng, nhận thưởng.</span></div>
            <button class="switch" role="switch" aria-checked="${p.sound !== false}" aria-label="Hiệu ứng âm thanh" data-toggle="sound"></button>
          </div>
          <div class="setting-row">
            <span class="icon-tile violet">${LF.icon("sparkles")}</span>
            <div class="grow"><b>Chuyển động & hiệu ứng</b><span>Tắt để giảm chuyển động, phù hợp khi cần tập trung.</span></div>
            <button class="switch" role="switch" aria-checked="${p.motion !== false}" aria-label="Chuyển động" data-toggle="motion"></button>
          </div>
          <div class="setting-row">
            <span class="icon-tile sun">${LF.icon("target")}</span>
            <div class="grow"><b>Trình độ hiện tại: ${level} · ${esc(info.label)}</b><span>${esc(info.note)}</span></div>
            <a class="btn btn-outline btn-sm" href="#/placement">${LF.icon("rotate")} Kiểm tra lại</a>
          </div>
          <div class="setting-row">
            <span class="icon-tile warm">${LF.icon("bolt")}</span>
            <div class="grow"><b>Cấp ${levelFromXp(p.xp)} · ${fmt(p.xp)} XP</b><span>${400 - (p.xp % 400)} XP nữa để lên cấp tiếp theo.</span></div>
            <span class="pill pill-primary pill-sm">${LF.icon("award")} ${fmt(p.xp)} XP</span>
          </div>
        </div>
      </section>`;
  }

  function dangerHTML() {
    return `
      <section class="card card-pad profile-danger">
        <div class="section-head">
          <div>
            <h3 class="section-title">Dữ liệu demo</h3>
            <p class="section-sub">Hồ sơ, XP và phần thưởng được lưu trong trình duyệt của bạn.</p>
          </div>
        </div>
        <div class="setting-row">
          <span class="icon-tile warm">${LF.icon("trash")}</span>
          <div class="grow"><b>Đặt lại toàn bộ</b><span>Xoá hồ sơ và tiến độ, quay về trang giới thiệu.</span></div>
          <button class="btn btn-danger btn-sm" data-reset>${LF.icon("rotate")} Đặt lại</button>
        </div>
      </section>`;
  }

  function render({ profile, progress }) {
    return `
      <div class="profile">
        ${heroHTML(profile, progress)}
        <div class="profile-grid">
          <div class="profile-col">
            ${ageHTML(profile)}
            ${goalHTML(profile)}
            ${interestsHTML(profile)}
          </div>
          <div class="profile-col">
            ${minutesHTML(profile)}
            ${styleHTML(profile)}
            ${appearanceHTML(profile)}
            ${settingsHTML(profile, progress)}
            ${dangerHTML()}
          </div>
        </div>
        <p class="tiny faint text-center">LinguaFlow bản demo · Dữ liệu minh hoạ được lưu cục bộ, không gửi lên máy chủ.</p>
      </div>`;
  }

  function editName() {
    const profile = LF.store.getProfile();
    LF.ui.modal({
      eyebrow: "Hồ sơ",
      title: "Đổi tên hiển thị",
      body: `
        <div class="field">
          <label class="label" for="pfNameInput">Tên của bạn</label>
          <input class="input" id="pfNameInput" maxlength="24" value="${esc(profile.name)}" autocomplete="name">
          <span class="tiny muted">Từ 2 đến 24 ký tự. Tên hiển thị trên lộ trình và bảng xếp hạng.</span>
        </div>`,
      actions: [
        { label: "Huỷ", class: "btn-ghost" },
        {
          label: "Lưu tên", icon: "check", class: "btn-primary",
          onClick: () => {
            const input = document.getElementById("pfNameInput");
            const val = input ? input.value.trim() : "";
            if (val.length < 2) {
              LF.ui.toast("Tên cần ít nhất 2 ký tự.", { icon: "info" });
              return false;
            }
            LF.store.updateProfile({ name: val });
            LF.ui.toast("Đã cập nhật tên hiển thị.", { icon: "check" });
            setTimeout(() => LF.router.render(), 60);
            return true;
          }
        }
      ]
    });
    setTimeout(() => {
      const input = document.getElementById("pfNameInput");
      if (input) { input.focus(); input.select(); }
    }, 60);
  }

  function mount(root) {
    root.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-edit-name]")) { LF.ui.sfx("tap"); editName(); return; }

      const age = t.closest("[data-age]");
      if (age) {
        if (age.getAttribute("aria-pressed") === "true") return;
        LF.store.updateProfile({ ageGroup: age.dataset.age });
        LF.ui.sfx("tap");
        LF.ui.toast("Đã đổi giao diện theo độ tuổi.", { icon: "palette" });
        LF.router.render();
        return;
      }

      const goal = t.closest("[data-goal]");
      if (goal) {
        if (goal.getAttribute("aria-pressed") === "true") return;
        LF.store.updateProfile({ goal: goal.dataset.goal });
        LF.ui.sfx("tap");
        LF.ui.toast("Lumi sẽ điều chỉnh chủ đề theo mục tiêu mới.", { icon: "target" });
        LF.router.render();
        return;
      }

      const interest = t.closest("[data-interest]");
      if (interest) {
        const profile = LF.store.getProfile();
        const id = interest.dataset.interest;
        const list = (profile.interests || []).slice();
        const idx = list.indexOf(id);
        if (idx >= 0) {
          if (list.length <= 1) { LF.ui.toast("Hãy giữ ít nhất một sở thích.", { icon: "info" }); return; }
          list.splice(idx, 1);
        } else {
          if (list.length >= 4) { LF.ui.toast("Chọn tối đa 4 sở thích để nội dung đủ tập trung.", { icon: "info" }); return; }
          list.push(id);
        }
        LF.store.updateProfile({ interests: list });
        LF.ui.sfx("tap");
        LF.router.render();
        return;
      }

      const min = t.closest("[data-min]");
      if (min) {
        if (min.getAttribute("aria-pressed") === "true") return;
        LF.store.updateProfile({ minutes: Number(min.dataset.min) });
        LF.ui.sfx("tap");
        LF.ui.toast(`Mục tiêu mới: ${LF.store.getProgress().dailyGoal} XP/ngày.`, { icon: "bolt" });
        LF.router.render();
        return;
      }

      const style = t.closest("[data-style]");
      if (style) {
        if (style.getAttribute("aria-pressed") === "true") return;
        LF.store.updateProfile({ style: style.dataset.style });
        LF.ui.sfx("tap");
        LF.ui.toast("Đã cập nhật phong cách học.", { icon: "sparkles" });
        LF.router.render();
        return;
      }

      const appearance = t.closest("[data-appearance]");
      if (appearance) {
        if (appearance.getAttribute("aria-pressed") === "true") return;
        LF.store.setTheme(appearance.dataset.appearance);
        LF.ui.sfx("tap");
        LF.ui.toast("Đã đổi giao diện.", { icon: "palette" });
        LF.router.render();
        return;
      }

      const toggle = t.closest("[data-toggle]");
      if (toggle) {
        const key = toggle.dataset.toggle;
        LF.store.toggleSetting(key);
        const p = LF.store.getProgress();
        toggle.setAttribute("aria-checked", String(p[key] !== false));
        LF.ui.sfx("tap");
        LF.ui.toast(key === "sound" ? (p.sound ? "Đã bật hiệu ứng âm thanh." : "Đã tắt hiệu ứng âm thanh.") : (p.motion ? "Đã bật chuyển động." : "Đã giảm chuyển động."), { icon: "settings" });
        return;
      }

      if (t.closest("[data-reset]")) {
        LF.ui.modal({
          eyebrow: "Đặt lại dữ liệu",
          title: "Xoá toàn bộ hồ sơ demo?",
          subtitle: "XP, chuỗi ngày, huy hiệu và bài đã học sẽ mất. Bạn sẽ quay về trang giới thiệu.",
          body: `<div class="ob-tip">${LF.icon("alert")}<span>Hành động này không thể hoàn tác. Dữ liệu chỉ nằm trong trình duyệt này.</span></div>`,
          actions: [
            { label: "Giữ nguyên", class: "btn-ghost" },
            {
              label: "Xoá và bắt đầu lại", icon: "trash", class: "btn-danger",
              onClick: () => {
                LF.store.resetAll();
                LF.ui.toast("Đã đặt lại dữ liệu demo.", { icon: "rotate" });
                setTimeout(() => { location.hash = "#/"; LF.router.render(); }, 120);
              }
            }
          ]
        });
      }
    });
  }

  return { render, mount };
})();