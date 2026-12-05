/* LinguaFlow — writing practice: guided prompt, live counter, feedback */
LF.views = LF.views || {};

LF.views.writing = (function () {
  const { esc, clamp } = LF.util;
  let state = null;

  function init() {
    const profile = LF.store.getProfile();
    state = { prompt: LF.data.writingFor(profile), phase: "edit", text: "", analysis: null, awarded: false, sample: false };
  }

  function headerHTML() {
    return `
      <div class="practice-top">
        <button class="btn-icon" data-exit aria-label="Quay lại lộ trình">${LF.icon("arrow-left")}</button>
        <div class="practice-title">
          <span class="eyebrow"><span class="dot"></span>Luyện viết · ${state.prompt.level}</span>
          <h2>${esc(state.prompt.title)}</h2>
        </div>
        <div class="practice-top-right">
          <span class="pill pill-primary">${LF.icon("bolt")} +${state.prompt.xp} XP</span>
          <button class="btn-icon" data-exit aria-label="Thoát bài học">${LF.icon("x")}</button>
        </div>
      </div>`;
  }

  function briefHTML() {
    const p = state.prompt;
    return `
      <aside class="brief-card card">
        <span class="pill pill-violet">${LF.icon("pen")} ${p.level}</span>
        <h2>${esc(p.title)}</h2>
        <p class="lede">${esc(p.brief)}</p>
        <div class="divider mt-16 mb-12"></div>
        <span class="tiny upper faint bold">Cần có trong bài</span>
        <ul class="checklist">
          ${p.checklist.map(c => `<li>${LF.icon("check")}<span>${esc(c)}</span></li>`).join("")}
        </ul>
        <div class="mt-16">
          <span class="tiny upper faint bold">Từ khoá nên dùng</span>
          <div class="keyword-chips">
            ${p.keywords.map(k => `<button class="chip" data-kw="${esc(k)}">${LF.icon("plus")}${esc(k)}</button>`).join("")}
          </div>
        </div>
        <div class="ob-tip mt-16">${LF.icon("lightbulb")}<span>Mục tiêu ${p.targetMin}–${p.targetMax} từ. Viết ngắn nhưng đủ ý tốt hơn viết dài lan man.</span></div>
      </aside>`;
  }

  function editorHTML() {
    const p = state.prompt;
    return `
      <div class="editor-card card">
        <div class="editor-head">
          <div>
            <h3 class="section-title">Bài viết của bạn</h3>
            <p class="section-sub">${LF.icon("info")} Góp ý là minh hoạ theo quy tắc, không phải điểm chính thức.</p>
          </div>
          <span class="pill pill-ghost" id="wcBadge">0 từ</span>
        </div>
        <textarea class="textarea" id="writeArea" placeholder="Bắt đầu viết tại đây…" aria-label="Bài viết của bạn">${esc(state.text)}</textarea>
        <div class="editor-meta">
          <div class="progress sm"><span id="wcBar" style="width:0%"></span></div>
          <span id="wcCount">0 / ${p.targetMin}–${p.targetMax} từ</span>
        </div>
        <div class="editor-actions">
          <button class="btn btn-primary" data-review>${LF.icon("sparkles")} Nhận góp ý</button>
          <button class="btn btn-ghost" data-clear>${LF.icon("trash")} Xoá</button>
          <button class="btn btn-ghost" data-sample-toggle>${LF.icon("book")} ${state.sample ? "Ẩn bài mẫu" : "Xem bài mẫu"}</button>
          <span class="tiny muted">${LF.icon("lock")} Bài viết chỉ lưu trong phiên này</span>
        </div>
        ${feedbackHTML()}
        <div class="sample-box ${state.sample ? "show" : ""}" id="sampleBox">
          <b>Bài mẫu tham khảo</b>
          <div class="mt-8">${esc(p.sample)}</div>
        </div>
      </div>`;
  }

  function feedbackHTML() {
    const a = state.analysis;
    if (!a) return "";
    const p = state.prompt;
    return `
      <div class="feedback-panel">
        <div class="feedback-score">
          ${LF.ui.ring(a.score, { size: 84, stroke: 8, label: a.score + "%", sub: "hài lòng" })}
          <div>
            <b class="small">${a.band}</b>
            <p class="tiny muted mt-4">Dựa trên độ dài, cấu trúc, lời chào/kết và từ khoá. Hãy đọc từng góp ý như một biên tập viên nhỏ.</p>
          </div>
          <span class="pill pill-sun ml-auto">+${p.xp} XP đã cộng</span>
        </div>
        <div class="feedback-items">
          ${a.checks.map(c => `
            <div class="feedback-item">
              <span class="${c.ok ? "ok-ico" : "no-ico"}">${LF.icon(c.ok ? "check" : "x")}</span>
              <span><b>${c.title}.</b> ${esc(c.advice)}</span>
            </div>`).join("")}
        </div>
        <div class="flex wrap gap-6 mt-12">
          ${p.keywords.map(k => a.used.includes(k)
            ? `<span class="used-kw">${LF.icon("check")}${esc(k)}</span>`
            : `<span class="miss-kw">${esc(k)}</span>`).join("")}
        </div>
        <div class="flex wrap gap-8 mt-16">
          <button class="btn btn-soft btn-sm" data-sample-toggle>${LF.icon("book")} ${state.sample ? "Ẩn bài mẫu" : "So với bài mẫu"}</button>
          <button class="btn btn-ghost btn-sm" data-rewrite>${LF.icon("rotate")} Viết lại</button>
          <a class="btn btn-ghost btn-sm" href="#/speak">${LF.icon("mic")} Nói về chủ đề này</a>
        </div>
      </div>`;
  }

  function countWords(text) {
    return text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  }

  function analyze(text) {
    const p = state.prompt;
    const count = countWords(text);
    const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(Boolean).length;
    const lower = text.toLowerCase();
    const hasGreeting = /^(dear|hi|hello|kính|chào)/i.test(text.trim());
    const hasClosing = /(regards|thanks|thank you|best wishes|sincerely|trân trọng|cảm ơn)\s*[,!.]?\s*$/i.test(text.trim()) || /(regards|sincerely|trân trọng)/i.test(lower);
    const used = p.keywords.filter(k => new RegExp("\\b" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(text));
    const inRange = count >= p.targetMin && count <= p.targetMax;

    const checks = [
      {
        ok: inRange,
        title: `Độ dài ${count} từ`,
        advice: inRange ? "Nằm trong khoảng mục tiêu — tốt."
          : count < p.targetMin ? `Cần thêm khoảng ${p.targetMin - count} từ. Hãy thêm một câu giải thích hoặc ví dụ cụ thể.`
            : `Dài hơn mục tiêu ${count - p.targetMax} từ. Thử gộp các câu trùng ý.`
      },
      {
        ok: hasGreeting,
        title: "Lời chào mở đầu",
        advice: hasGreeting ? "Mở đầu lịch sự, đúng ngữ cảnh." : "Nên bắt đầu bằng “Dear …” hoặc “Hi …” để mở đầu tự nhiên."
      },
      {
        ok: hasClosing,
        title: "Kết thúc lịch sự",
        advice: hasClosing ? "Có câu kết và lời cảm ơn." : "Thêm một câu kết như “Thank you for your help. Kind regards,”."
      },
      {
        ok: used.length >= 2,
        title: `Từ khoá đã dùng ${used.length}/${p.keywords.length}`,
        advice: used.length >= 2 ? "Bạn đã đưa được từ khoá vào đúng chỗ." : "Thử dùng thêm ít nhất 2 từ khoá trong danh sách bên trái."
      },
      {
        ok: sentences >= 3,
        title: `${sentences} câu`,
        advice: sentences >= 3 ? "Câu văn tách bạch, dễ đọc." : "Chia thành ít nhất 3 câu để người đọc theo dõi dễ hơn."
      }
    ];
    const okCount = checks.filter(c => c.ok).length;
    const score = clamp(38 + okCount * 10 + Math.min(used.length, 3) * 4, 30, 96);
    const band = score >= 82 ? "Bài viết rõ ràng và đúng mục đích."
      : score >= 62 ? "Nền tảng tốt — còn vài chỗ cần chỉnh."
        : "Hãy bổ sung cấu trúc và từ khoá rồi thử lại.";
    return { count, sentences, used, checks, score, band };
  }

  function currentText(root) {
    const area = root.querySelector("#writeArea");
    return area ? area.value : state.text;
  }

  function updateCounter(root) {
    const text = currentText(root);
    state.text = text;
    const count = countWords(text);
    const p = state.prompt;
    const pct = clamp((count / p.targetMax) * 100, 0, 100);
    const bar = root.querySelector("#wcBar");
    const label = root.querySelector("#wcCount");
    const badge = root.querySelector("#wcBadge");
    if (bar) bar.style.width = pct + "%";
    if (label) label.textContent = `${count} / ${p.targetMin}–${p.targetMax} từ`;
    if (badge) badge.textContent = `${count} từ`;
  }

  function draw(root) {
    root.innerHTML = `
      <div class="practice">
        ${headerHTML()}
        <div class="writing-layout">
          ${briefHTML()}
          ${editorHTML()}
        </div>
      </div>`;
    updateCounter(root);
  }

  function render() {
    init();
    return `<div class="practice-wrap"></div>`;
  }

  function mount(root) {
    draw(root);

    root.addEventListener("input", (e) => {
      if (e.target && e.target.id === "writeArea") updateCounter(root);
    });

    root.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-exit]")) { LF.router.nav("path"); return; }
      const kw = t.closest("[data-kw]");
      if (kw) {
        const area = root.querySelector("#writeArea");
        if (!area) return;
        const word = kw.dataset.kw;
        const pos = area.selectionStart != null ? area.selectionStart : area.value.length;
        const before = area.value.slice(0, pos);
        const after = area.value.slice(pos);
        const glue = before && !/\s$/.test(before) ? " " : "";
        area.value = before + glue + word + after;
        area.focus();
        area.setSelectionRange((before + glue + word).length, (before + glue + word).length);
        updateCounter(root);
        LF.ui.sfx("tap");
        return;
      }
      if (t.closest("[data-clear]")) {
        if (!currentText(root).trim()) { LF.ui.toast("Bài viết đang trống.", { icon: "info" }); return; }
        LF.ui.modal({
          title: "Xoá toàn bộ bài viết?",
          subtitle: "Hành động này không thể hoàn tác.",
          actions: [
            { label: "Giữ lại", class: "btn-ghost" },
            {
              label: "Xoá", class: "btn-danger",
              onClick: () => {
                state.text = "";
                state.analysis = null;
                draw(root);
                LF.ui.toast("Đã xoá bài viết.", { icon: "trash" });
              }
            }
          ]
        });
        return;
      }
      if (t.closest("[data-sample-toggle]")) {
        state.sample = !state.sample;
        const box = root.querySelector("#sampleBox");
        if (box) box.classList.toggle("show", state.sample);
        root.querySelectorAll("[data-sample-toggle]").forEach(b => {
          if (b.classList.contains("btn-sm")) b.innerHTML = `${LF.icon("book")} ${state.sample ? "Ẩn bài mẫu" : "So với bài mẫu"}`;
          else b.innerHTML = `${LF.icon("book")} ${state.sample ? "Ẩn bài mẫu" : "Xem bài mẫu"}`;
        });
        if (state.sample && box) box.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if (t.closest("[data-review]")) {
        const text = currentText(root);
        if (countWords(text) < 10) { LF.ui.toast("Hãy viết ít nhất 10 từ trước khi nhận góp ý.", { icon: "info" }); return; }
        state.text = text;
        state.analysis = analyze(text);
        state.phase = "feedback";
        if (!state.awarded) {
          state.awarded = true;
          LF.store.finishActivity("write", state.prompt.xp, 5);
          if (LF.shell) LF.shell.refresh();
          LF.ui.sfx("reward");
          setTimeout(() => LF.ui.confetti(70), 120);
          LF.ui.toast(`Đã nhận góp ý · +${state.prompt.xp} XP`, { type: "reward", icon: "pen" });
        } else {
          LF.ui.sfx("tap");
        }
        draw(root);
        const panel = root.querySelector(".feedback-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      if (t.closest("[data-rewrite]")) {
        state.analysis = null;
        state.phase = "edit";
        draw(root);
        const area = root.querySelector("#writeArea");
        if (area) { area.focus(); area.setSelectionRange(area.value.length, area.value.length); }
        return;
      }
    });
  }

  function unmount() {}

  return { render, mount, unmount };
})();