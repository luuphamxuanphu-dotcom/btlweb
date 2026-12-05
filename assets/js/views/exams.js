/* LinguaFlow — exams: IELTS / TOEIC / CEFR mini tests with timer & review */
LF.views = LF.views || {};

LF.views.exams = (function () {
  const { esc, fmt } = LF.util;

  let state = null;
  let timerId = null;
  let rootEl = null;

  const freshState = () => ({
    screen: "list",
    set: null,
    questions: [],
    idx: 0,
    answers: {},
    timeLeft: 0,
    submitted: false
  });

  function fmtTime(sec) {
    const s = Math.max(0, sec);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function flatten(set) {
    const out = [];
    set.parts.forEach(part => part.questions.forEach(q => out.push({
      prompt: q.prompt,
      options: q.options,
      answer: q.answer,
      explain: q.explain,
      passage: q.passage || part.passage || "",
      part: part.name
    })));
    return out;
  }

  function listHTML() {
    return `
      <div class="dash">
        <section class="card card-pad">
          <div class="section-head">
            <div>
              <h3 class="section-title">Phòng luyện đề</h3>
              <p class="section-sub">Đồng hồ chạy như thi thật, tự lưu từng câu, chấm điểm và giải thích sau khi nộp.</p>
            </div>
            <span class="pill pill-ghost pill-sm">${LF.icon("graduation")} ${LF.data.examSets.length} bộ đề</span>
          </div>
          <div class="flex gap-8 wrap">
            <span class="pill pill-primary">${LF.icon("check")} ${(LF.store.getProgress().stats.exam || 0)} lượt đã hoàn thành</span>
            <span class="pill pill-violet">${LF.icon("layers")} Điểm yếu ghi vào sổ lỗi</span>
          </div>
        </section>
        <div class="exam-grid">
          ${LF.data.examSets.map(set => `
            <article class="exam-card">
              <div class="exam-card-top">
                <span class="exam-tag ${set.tag === "TOEIC" ? "sun" : set.tag === "CEFR" ? "violet" : ""}">${esc(set.tag)}</span>
                <span class="tiny muted">${esc(set.level)}</span>
              </div>
              <h3>${esc(set.title)}</h3>
              <p>${esc(set.desc)}</p>
              <div class="exam-meta">
                <span>${LF.icon("clock")} ${set.minutes} phút</span>
                <span>${LF.icon("layers")} ${set.parts.reduce((s, part) => s + part.questions.length, 0)} câu</span>
                <span>${LF.icon("check")} Có giải thích</span>
              </div>
              <button class="btn btn-primary btn-sm" data-exam="${set.id}">${LF.icon("play")} Làm bài</button>
            </article>`).join("")}
        </div>
        <div class="ob-tip">${LF.icon("info")}<span>Bản demo chấm điểm ngay trên trình duyệt. Câu sai được ghi vào “Sổ lỗi sai” để ôn lại theo nhịp.</span></div>
      </div>`;
  }

  function sessionHTML() {
    const q = state.questions[state.idx];
    const total = state.questions.length;
    const answeredCount = Object.keys(state.answers).length;
    return `
      <div class="dash">
        <div class="study-head">
          <span class="icon-tile">${LF.icon(state.set.icon)}</span>
          <div>
            <b>${esc(state.set.title)}</b>
            <span class="tiny muted">${esc(state.set.tag)} · ${total} câu · tự động lưu</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-exam-exit>${LF.icon("x")} Thoát</button>
        </div>
        <div class="exam-layout">
          <section class="exam-stage">
            <div class="exam-bar">
              <span class="exam-part">${esc(q.part)}</span>
              <span class="exam-timer ${state.timeLeft > 60 ? "ok" : ""}" id="examTimer">${LF.icon("clock")} ${fmtTime(state.timeLeft)}</span>
              <span class="tiny muted" style="margin-left:auto">${answeredCount}/${total} đã trả lời</span>
            </div>
            <div class="progress sm"><span style="width:${Math.round((answeredCount / total) * 100)}%"></span></div>
            ${q.passage ? `<div class="exam-passage">${esc(q.passage)}</div>` : ""}
            <p class="exam-q">${esc(q.prompt)}</p>
            <div class="exam-options">
              ${q.options.map((opt, i) => `
                <button class="quiz-opt ${state.answers[state.idx] === i ? "on" : ""}" data-answer="${i}">
                  <span class="q-letter">${String.fromCharCode(65 + i)}</span>${esc(opt)}
                </button>`).join("")}
            </div>
            <div class="exam-foot">
              <button class="btn btn-ghost btn-sm" data-prev ${state.idx === 0 ? "disabled" : ""}>${LF.icon("arrow-left")} Câu trước</button>
              <span class="tiny muted">Câu ${state.idx + 1} / ${total}</span>
              ${state.idx < total - 1
                ? `<button class="btn btn-primary btn-sm" data-next-q>Câu tiếp ${LF.icon("arrow-right")}</button>`
                : `<button class="btn btn-primary btn-sm" data-submit>${LF.icon("check")} Nộp bài</button>`}
            </div>
          </section>
          <aside class="exam-side">
            <div class="qnav-card">
              <h4>${LF.icon("grid")} Bảng câu hỏi</h4>
              <div class="qnav-grid">
                ${state.questions.map((_, i) => `<button class="${i === state.idx ? "current" : ""} ${state.answers[i] !== undefined ? "answered" : ""}" data-goto="${i}">${i + 1}</button>`).join("")}
              </div>
              <p class="qnav-foot">Bấm số để chuyển câu. Bài tự nộp khi hết giờ.</p>
            </div>
            <div class="qnav-card">
              <h4>${LF.icon("info")} Quy ước</h4>
              <p class="qnav-foot" style="margin-top:0">Mỗi câu 1 điểm. Điểm sai sẽ được ghi vào sổ lỗi để ôn lại sau.</p>
            </div>
          </aside>
        </div>
      </div>`;
  }

  function outcome() {
    const total = state.questions.length;
    let correct = 0;
    state.questions.forEach((q, i) => { if (state.answers[i] === q.answer) correct += 1; });
    const pct = Math.round((correct / Math.max(1, total)) * 100);
    let big = pct + "%", label = "Tỉ lệ đúng", sub = "";
    if (state.set.tag === "IELTS") {
      const band = pct >= 90 ? "8.5" : pct >= 80 ? "7.5" : pct >= 70 ? "6.5" : pct >= 60 ? "6.0" : pct >= 50 ? "5.5" : "5.0";
      const lvl = pct >= 80 ? "B2" : pct >= 60 ? "B1" : "A2";
      big = band; label = "Band ước tính"; sub = "≈ " + lvl;
    } else if (state.set.tag === "TOEIC") {
      big = fmt(Math.round(300 + pct * 6.9)); label = "Điểm ước tính"; sub = "/ 990";
    } else {
      const lvl = pct >= 85 ? "B2" : pct >= 70 ? "B1" : pct >= 55 ? "A2" : "A1";
      big = lvl; label = "Trình độ ước tính"; sub = (LF.data.cefrIelts[lvl] || {}).note || "";
    }
    return { total, correct, pct, big, label, sub };
  }

  function resultHTML() {
    const r = state.submitted || outcome();
    const used = state.set.minutes * 60 - Math.max(0, state.timeLeft);
    const wrong = state.questions.map((q, i) => ({ q, i, ok: state.answers[i] === q.answer })).filter(x => !x.ok);
    return `
      <div class="dash">
        <section class="exam-result">
          ${LF.ui.ring(r.pct, { size: 122, stroke: 9, label: r.pct + "%", sub: "chính xác" })}
          <span class="eyebrow" style="margin-top:14px">Kết quả bài làm</span>
          <div class="band">${esc(String(r.big))}</div>
          <p class="tiny muted">${esc(r.label)} ${r.sub ? "· " + esc(r.sub) : ""}</p>
          <div class="result-stats">
            <div><b>${r.correct}/${r.total}</b><span>câu đúng</span></div>
            <div><b>${fmtTime(used)}</b><span>thời gian làm</span></div>
            <div><b>+${state.set.tag === "IELTS" ? 40 : 30}</b><span>XP nhận được</span></div>
          </div>
          <div class="result-actions">
            <button class="btn btn-primary" data-exam-retry>${LF.icon("rotate")} Làm lại</button>
            <button class="btn btn-ghost" data-exam-list>${LF.icon("arrow-left")} Danh sách đề</button>
            <a class="btn btn-ghost" href="#/grammar">${LF.icon("alert")} Sổ lỗi sai</a>
          </div>
        </section>
        ${wrong.length ? `
          <section class="card card-pad">
            <div class="section-head">
              <div>
                <h3 class="section-title">Câu cần xem lại</h3>
                <p class="section-sub">${wrong.length} câu đã được thêm vào sổ lỗi.</p>
              </div>
            </div>
            <div class="exam-review">
              ${wrong.map(x => `
                <div class="row bad">
                  <b>${LF.icon("x")} ${esc(x.q.prompt)}</b>
                  Đáp án đúng: <b>${esc(x.q.options[x.q.answer])}</b>
                  <br><span class="muted">${esc(x.q.explain)}</span>
                </div>`).join("")}
            </div>
          </section>` : ""}
      </div>`;
  }

  function body() {
    if (state.screen === "session") return sessionHTML();
    if (state.screen === "result") return resultHTML();
    return listHTML();
  }

  function paint() {
    if (!rootEl) return;
    rootEl.innerHTML = body();
  }

  function tick() {
    state.timeLeft -= 1;
    const el = document.getElementById("examTimer");
    if (el) {
      el.innerHTML = `${LF.icon("clock")} ${fmtTime(state.timeLeft)}`;
      el.classList.toggle("ok", state.timeLeft > 60);
    }
    if (state.timeLeft <= 0) submit(true);
  }

  function startTimer() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(tick, 1000);
  }

  function startExam(set) {
    state.set = set;
    state.questions = flatten(set);
    state.idx = 0;
    state.answers = {};
    state.timeLeft = set.minutes * 60;
    state.submitted = false;
    state.screen = "session";
    startTimer();
    LF.ui.sfx("tap");
    paint();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function submit(auto) {
    if (state.submitted) return;
    if (timerId) { clearInterval(timerId); timerId = null; }
    const r = outcome();
    state.questions.forEach((q, i) => {
      if (state.answers[i] !== q.answer) {
        LF.store.saveMistake({
          id: "exam-" + state.set.id + "-" + i,
          kind: "exam",
          prompt: q.prompt,
          fix: q.options[q.answer],
          note: q.explain,
          route: "exams"
        });
      }
    });
    const xp = state.set.tag === "IELTS" ? 40 : 30;
    LF.store.logTool("exam", xp, 8);
    state.submitted = r;
    state.screen = "result";
    LF.ui.sfx("reward");
    LF.ui.confetti(64);
    LF.ui.toast(`${auto ? "Hết giờ — đã tự nộp. " : ""}+${xp} XP · ${r.correct}/${r.total} câu đúng`, { type: "reward", icon: "graduation" });
    paint();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    state = freshState();
    return `<div class="exam-root">${body()}</div>`;
  }

  function mount(root) {
    rootEl = root;
    root.addEventListener("click", (e) => {
      const t = e.target;
      const start = t.closest("[data-exam]");
      if (start) {
        const set = LF.data.examSets.find(s => s.id === start.dataset.exam);
        if (set) startExam(set);
        return;
      }
      if (state.screen !== "session") {
        if (t.closest("[data-exam-retry]") && state.set) { startExam(state.set); return; }
        if (t.closest("[data-exam-list]")) { state.screen = "list"; paint(); return; }
        return;
      }
      const ans = t.closest("[data-answer]");
      if (ans) {
        state.answers[state.idx] = Number(ans.dataset.answer);
        LF.ui.sfx("tap");
        paint();
        return;
      }
      const goto = t.closest("[data-goto]");
      if (goto) { state.idx = Number(goto.dataset.goto); paint(); return; }
      if (t.closest("[data-prev]") && state.idx > 0) { state.idx -= 1; paint(); return; }
      if (t.closest("[data-next-q]") && state.idx < state.questions.length - 1) { state.idx += 1; paint(); return; }
      if (t.closest("[data-submit]")) {
        const unanswered = state.questions.length - Object.keys(state.answers).length;
        LF.ui.modal({
          eyebrow: "Nộp bài",
          title: unanswered ? `Còn ${unanswered} câu chưa trả lời` : "Nộp bài và chấm điểm?",
          subtitle: "Bạn sẽ thấy đáp án đúng và giải thích ngay sau khi nộp.",
          actions: [
            { label: "Làm tiếp", class: "btn-ghost" },
            { label: "Nộp bài", icon: "check", class: "btn-primary", onClick: () => submit(false) }
          ]
        });
        return;
      }
      if (t.closest("[data-exam-exit]")) {
        LF.ui.modal({
          eyebrow: "Thoát bài thi",
          title: "Thoát khi chưa nộp?",
          subtitle: "Bài làm hiện tại sẽ không được chấm.",
          actions: [
            { label: "Ở lại", class: "btn-ghost" },
            { label: "Thoát", icon: "x", class: "btn-danger", onClick: () => {
              if (timerId) { clearInterval(timerId); timerId = null; }
              state.screen = "list";
              paint();
            } }
          ]
        });
      }
    });
    return {
      unmount() {
        if (timerId) { clearInterval(timerId); timerId = null; }
      }
    };
  }

  return { render, mount };
})();
