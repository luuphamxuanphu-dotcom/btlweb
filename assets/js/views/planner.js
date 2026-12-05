/* LinguaFlow — planner: 7-day study schedule with shiftable evening block */
LF.views = LF.views || {};

LF.views.planner = (function () {
  const { esc } = LF.util;

  const kindMeta = {
    flash: { icon: "layers", tone: "violet", label: "Từ vựng" },
    pron: { icon: "volume", tone: "warm", label: "Phát âm" },
    lesson: { icon: "book", tone: "primary", label: "Bài học" },
    exam: { icon: "graduation", tone: "sun", label: "Luyện đề" },
    listen: { icon: "headphones", tone: "mint", label: "Nghe" },
    read: { icon: "book", tone: "violet", label: "Đọc" },
    write: { icon: "pen", tone: "sun", label: "Viết" },
    chat: { icon: "message", tone: "primary", label: "Hội thoại" }
  };

  const state = { dayIso: null };
  let rootEl = null;

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function days() {
    const profile = LF.store.getProfile() || {};
    return LF.data.studySchedule(profile, LF.store.getProgress());
  }

  function titleFor(day) {
    const d = new Date(day.iso + "T00:00:00");
    let wd;
    try { wd = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(d); }
    catch (e) { wd = day.label; }
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    return `${day.today ? "Hôm nay · " : ""}${capitalize(wd)}, ${dd}/${mm}`;
  }

  function slotHTML(slot) {
    const meta = kindMeta[slot.kind] || kindMeta.lesson;
    return `
      <div class="slot-row">
        <span class="slot-time">${esc(slot.time)}</span>
        <span class="slot-line"></span>
        <div class="slot-card ${slot.done ? "done" : ""}">
          <span class="icon-tile ${meta.tone}">${LF.icon(meta.icon)}</span>
          <div class="grow">
            <b>${esc(slot.title)}</b>
            <span>${slot.minutes} phút · ${meta.label}${slot.shifted ? " · đã dời" : ""}</span>
          </div>
          ${slot.done
            ? `<span class="pill pill-success pill-sm">${LF.icon("check")} Xong</span>`
            : `<button class="btn btn-soft btn-sm" data-slot-route="${esc(slot.route)}">Mở</button>`}
        </div>
      </div>`;
  }

  function body() {
    const list = days();
    const selected = list.find(d => d.iso === state.dayIso) || list[0];
    const today = list[0];
    const totalSlots = list.reduce((s, d) => s + d.slots.length, 0);
    const totalMinutes = list.reduce((s, d) => s + d.slots.reduce((m, slot) => m + slot.minutes, 0), 0);
    const doneToday = today.slots.filter(s => s.done).length;
    return `
      <div class="dash">
        <section class="card card-pad">
          <div class="section-head">
            <div>
              <h3 class="section-title">Lịch học 7 ngày</h3>
              <p class="section-sub">Khung giờ gợi ý theo nhịp bạn chọn — có thể dời khi bận đột xuất.</p>
            </div>
            <a class="btn btn-ghost btn-sm" href="#/profile">${LF.icon("settings")} Đổi nhịp</a>
          </div>
          <div class="flex gap-8 wrap mb-16">
            <span class="pill pill-ghost pill-sm">${LF.icon("calendar")} ${totalSlots} hoạt động tuần này</span>
            <span class="pill pill-ghost pill-sm">${LF.icon("clock")} ${totalMinutes} phút dự kiến</span>
            <span class="pill pill-primary pill-sm">${LF.icon("check")} ${doneToday}/${today.slots.length} hôm nay</span>
          </div>
          <div class="week-strip">
            ${list.map(d => `
              <button class="week-day-btn ${d.iso === selected.iso ? "on" : ""}" data-day="${d.iso}">
                <small>${esc(d.label)}</small>
                <b>${d.date}</b>
                <i class="${d.slots.length ? "" : "none"}"></i>
              </button>`).join("")}
          </div>
        </section>

        <section class="card card-pad">
          <div class="day-head">
            <div>
              <h3 class="section-title">${esc(titleFor(selected))}</h3>
              <p class="section-sub">${selected.slots.length} hoạt động · ${selected.slots.reduce((m, slot) => m + slot.minutes, 0)} phút</p>
            </div>
            ${selected.today ? `<span class="pill pill-sun pill-sm">${LF.icon("flame")} Giữ chuỗi ${LF.store.getProgress().streak} ngày</span>` : ""}
          </div>
          ${selected.shifted ? `<div class="shift-banner">${LF.icon("clock")}<span><b>Lịch học được dời:</b> buổi tối chuyển sang 21:00 để bạn không bị bỏ lỡ.</span></div>` : ""}
          <div class="slot-list">
            ${selected.slots.map(slotHTML).join("")}
          </div>
        </section>

        <section class="card card-pad">
          <div class="section-head">
            <div>
              <h3 class="section-title">Buổi tối linh hoạt</h3>
              <p class="section-sub">Bận đột xuất? Dời cả khối buổi tối thay vì bỏ cả ngày.</p>
            </div>
            ${today.shifted
              ? `<span class="pill pill-sun">${LF.icon("refresh")} Đã dời</span>`
              : `<span class="pill pill-ghost">${LF.icon("clock")} 20:00</span>`}
          </div>
          ${today.shifted
            ? `<div class="shift-banner">${LF.icon("info")}<span>Buổi học tối nay đã chuyển sang <b>21:00</b>. Chuỗi ngày học vẫn được giữ.</span></div>
               <button class="btn btn-ghost btn-sm mt-12" data-unshift>${LF.icon("rotate")} Hoàn tác về 20:00</button>`
            : `<p class="muted small">Nếu tối nay bận, hệ thống sẽ dời buổi học sang 21:00 và nhắc bạn đúng giờ mới.</p>
               <button class="btn btn-soft btn-sm mt-12" data-shift>${LF.icon("clock")} Dời buổi tối sang 21:00</button>`}
        </section>
      </div>`;
  }

  function paint() {
    if (rootEl) rootEl.innerHTML = body();
  }

  function render() {
    const list = days();
    if (!state.dayIso || !list.some(d => d.iso === state.dayIso)) state.dayIso = list[0].iso;
    return `<div class="planner-root">${body()}</div>`;
  }

  function mount(root) {
    rootEl = root;
    root.addEventListener("click", (e) => {
      const t = e.target;

      const day = t.closest("[data-day]");
      if (day) { state.dayIso = day.dataset.day; LF.ui.sfx("tap"); paint(); return; }

      const route = t.closest("[data-slot-route]");
      if (route) { LF.router.nav(route.dataset.slotRoute); return; }

      if (t.closest("[data-shift]")) {
        LF.store.shiftPlan(LF.util.todayKey());
        LF.ui.sfx("tap");
        LF.ui.toast("Lịch học được dời sang 21:00", { icon: "clock" });
        paint();
        return;
      }

      if (t.closest("[data-unshift]")) {
        LF.store.shiftPlan(null);
        LF.ui.sfx("tap");
        LF.ui.toast("Đã trả buổi tối về 20:00", { icon: "rotate" });
        paint();
      }
    });
  }

  return { render, mount };
})();
