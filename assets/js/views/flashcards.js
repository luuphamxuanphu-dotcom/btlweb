/* LinguaFlow — flashcards: Leitner boxes, 4 study modes */
LF.views = LF.views || {};

LF.views.flashcards = (function () {
  const { esc } = LF.util;

  let state = null;
  let rootEl = null;

  const freshState = () => ({
    screen: "library",
    deck: null,
    mode: "flip",
    size: 10,
    queue: [],
    idx: 0,
    flipped: false,
    correct: 0,
    wrong: 0,
    answered: null,
    options: [],
    match: null,
    xp: 0
  });

  function p() { return LF.store.getProgress(); }

  function deckDue(deck) {
    const today = LF.util.todayKey();
    return deck.cards.filter(c => {
      const st = LF.data.cardState(p(), c.id);
      return !st || !st.due || st.due <= today;
    }).length;
  }

  function deckKnown(deck) {
    return deck.cards.filter(c => {
      const st = LF.data.cardState(p(), c.id);
      return st && (st.box || 1) >= 2;
    }).length;
  }

  function boxOf(cardId) {
    const st = LF.data.cardState(p(), cardId);
    return (st && st.box) || 1;
  }

  function rate(cardId, box) {
    const days = LF.data.boxMeta[box - 1].days;
    const d = new Date();
    d.setDate(d.getDate() + days);
    LF.store.updateCards({ [cardId]: { box, due: LF.util.dateKey(d) } });
  }

  function bumpBox(cardId) {
    return Math.min(4, boxOf(cardId) + 1);
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* -------------------------------- library ------------------------------- */
  function libraryHTML() {
    const decks = LF.data.decksFor(p());
    const allDue = LF.data.dueCount(p());
    const known = LF.data.allCards().filter(c => boxOf(c.id) >= 2).length;
    return `
      <div class="dash">
        <section class="card card-pad">
          <div class="section-head">
            <div>
              <h3 class="section-title">Thư viện thẻ của bạn</h3>
              <p class="section-sub">Mỗi lần trả lời đúng, thẻ tiến lên một hộp: vàng → ngọc → xanh lá → tím.</p>
            </div>
            <button class="btn btn-outline btn-sm" data-create-deck>${LF.icon("plus")} Tạo bộ thẻ</button>
          </div>
          <div class="flex gap-16 wrap items-center">
            <span class="pill pill-sun">${LF.icon("clock")} ${allDue} thẻ đến hạn</span>
            <span class="pill pill-primary">${LF.icon("check")} ${known} thẻ đã nhớ</span>
            <div class="study-legend">
              ${LF.data.boxMeta.map(b => `<span><i class="box-dot b${b.id}"></i>${b.label}</span>`).join("")}
            </div>
          </div>
        </section>

        <div class="deck-grid">
          ${decks.map(d => {
            const due = deckDue(d);
            return `
              <article class="deck-card">
                <div class="deck-top">
                  <span class="deck-ico ${d.tone}">${LF.icon(d.icon)}</span>
                  <div class="grow">
                    <h3>${esc(d.title)}</h3>
                    <span class="tiny muted">${esc(d.level)} · ${d.cards.length} thẻ</span>
                  </div>
                </div>
                <p>${esc(d.desc)}</p>
                <div class="deck-foot">
                  <span>${LF.icon("clock")} ${due} đến hạn</span>
                  <span>${deckKnown(d)} đã nhớ</span>
                  <button class="btn btn-primary btn-sm" data-deck="${d.id}" ${d.cards.length ? "" : "disabled"}>Học ngay</button>
                </div>
              </article>`;
          }).join("")}
        </div>

        ${allDue === 0 ? `<div class="ob-tip">${LF.icon("sparkles")}<span>Hôm nay không còn thẻ đến hạn. Bạn có thể học trước bộ mới hoặc nghỉ ngơi.</span></div>` : ""}
      </div>`;
  }

  /* -------------------------------- study -------------------------------- */
  function currentCard() {
    return state.queue[state.idx] || null;
  }

  function prepareCard() {
    state.flipped = false;
    state.answered = null;
    state.options = [];
    const card = currentCard();
    if (!card) return;
    if (state.mode === "quiz") {
      const pool = state.queue.filter(c => c.id !== card.id).map(c => c.vi);
      const distractors = shuffle(LF.data.allCards().map(c => c.vi).filter(v => v !== card.vi && !pool.includes(v))).slice(0, 3);
      state.options = shuffle([card.vi].concat(distractors.slice(0, 3)));
    }
    if (state.mode === "match") prepareMatch();
  }

  function prepareMatch() {
    const cards = state.queue.slice(state.idx, state.idx + 4);
    state.match = { cards, sel: null, done: [], errors: 0, complete: false };
  }

  function studyHeadHTML() {
    const card = currentCard();
    const box = card ? boxOf(card.id) : 1;
    const modeLabel = { flip: "Lật thẻ", quiz: "Trắc nghiệm", type: "Tự luận", match: "Ghép thẻ" }[state.mode];
    return `
      <div class="study-head">
        <span class="icon-tile">${LF.icon(state.deck.icon)}</span>
        <div>
          <b>${esc(state.deck.title)}</b>
          <span class="tiny muted">${modeLabel} · ${state.mode === "match" ? `nhóm ${Math.floor(state.idx / 4) + 1}` : `thẻ ${Math.min(state.idx + 1, state.queue.length)} / ${state.queue.length}`}</span>
        </div>
        <div class="study-legend">
          ${LF.data.boxMeta.map(b => `<span><i class="box-dot b${b.id}"></i>${b.rate || b.rating}</span>`).join("")}
        </div>
        <button class="btn btn-ghost btn-sm" data-exit-study>${LF.icon("x")} Thoát</button>
      </div>
      <div class="fc-progress">
        <div class="progress sm"><span style="width:${Math.round((state.idx / Math.max(1, state.queue.length)) * 100)}%"></span></div>
        <span class="tiny muted">${LF.icon("check")} ${state.correct} đúng · ${LF.icon("x")} ${state.wrong} sai</span>
      </div>`;
  }

  function boxTag(card) {
    const b = LF.data.boxMeta[Math.min(4, boxOf(card.id)) - 1];
    return `<span class="box-tag" style="background:${b.soft};color:${b.ink}">${b.label}</span>`;
  }

  function flipHTML(card) {
    return `
      <div class="flash-stage">
        <div class="fc-scene">
          <div class="fc-card ${state.flipped ? "flipped" : ""}" data-flip role="button" tabindex="0" aria-label="Lật thẻ ${esc(card.word)}">
            <div class="fc-face front">
              ${boxTag(card)}
              ${card.star ? `<span class="star-flag">${LF.icon("star")}</span>` : ""}
              <div class="fc-word">${esc(card.word)}</div>
              <div class="fc-ipa">${esc(card.ipa)}</div>
              <button class="btn btn-soft btn-sm fc-sound" data-say="${esc(card.word)}">${LF.icon("volume")} Nghe</button>
              <span class="fc-hint">${LF.icon("rotate")} Bấm thẻ để xem nghĩa</span>
            </div>
            <div class="fc-face back">
              ${boxTag(card)}
              <div class="fc-vi">${esc(card.vi)}</div>
              <div class="fc-def">${esc(card.def)}</div>
              <div class="fc-example">“${esc(card.example)}”</div>
              <span class="fc-hint">${LF.icon("rotate")} Bấm lại để quay về từ</span>
            </div>
          </div>
        </div>
      </div>
      ${state.flipped ? `
        <div class="rate-row">
          <button class="rate-btn r1" data-rate="1"><b>Chưa thuộc</b><small>về hộp vàng</small></button>
          <button class="rate-btn r2" data-rate="2"><b>Đã nhớ</b><small>lên hộp tiếp theo</small></button>
          <button class="rate-btn r3" data-rate="3"><b>Quá dễ</b><small>lên hộp tím</small></button>
        </div>` : ""}`;
  }

  function quizHTML(card) {
    const answered = state.answered;
    return `
      <div class="flash-stage" style="display:block">
        <div class="fc-scene" style="margin:0 auto">
          <div class="fc-face" style="position:static;min-height:0;align-items:stretch">
            ${boxTag(card)}
            <span class="tiny faint" style="align-self:center">Nghĩa của từ này là gì?</span>
            <div class="fc-word" style="align-self:center">${esc(card.word)}</div>
            <div class="fc-ipa" style="align-self:center">${esc(card.ipa)}</div>
            <div class="quiz-options">
              ${state.options.map((opt, i) => {
                let cls = "";
                if (answered) {
                  if (opt === card.vi) cls = "right";
                  else if (i === answered.choice) cls = "wrong";
                }
                return `<button class="quiz-opt ${cls}" data-quiz="${i}" ${answered ? "disabled" : ""}>
                  <span class="q-letter">${String.fromCharCode(65 + i)}</span>${esc(opt)}
                </button>`;
              }).join("")}
            </div>
            ${answered ? `<div class="fb ${answered.correct ? "ok" : "bad"}" style="margin-top:12px">${LF.icon(answered.correct ? "check" : "x")}<div><b>${answered.correct ? "Chính xác!" : "Chưa đúng"}</b>${esc(card.word)} = ${esc(card.vi)}. “${esc(card.example)}”</div></div>
              <button class="btn btn-primary mt-16" data-next style="align-self:center">${LF.icon("arrow-right")} ${state.idx + 1 >= state.queue.length ? "Xem kết quả" : "Thẻ tiếp theo"}</button>` : ""}
          </div>
        </div>
      </div>`;
  }

  function typeHTML(card) {
    const answered = state.answered;
    return `
      <div class="flash-stage" style="display:block">
        <div class="fc-scene" style="margin:0 auto">
          <div class="fc-face" style="position:static;min-height:0;align-items:stretch">
            ${boxTag(card)}
            <span class="tiny faint" style="align-self:center">Viết từ tiếng Anh cho nghĩa sau</span>
            <div class="fc-vi" style="align-self:center">${esc(card.vi)}</div>
            <div class="fc-def" style="align-self:center">${esc(card.def)}</div>
            <div class="type-answer">
              <input class="input" id="fcType" placeholder="Nhập từ…" autocomplete="off" spellcheck="false" ${answered ? "disabled" : ""} value="${answered ? esc(answered.typed) : ""}">
            </div>
            ${answered ? `
              <div class="fb ${answered.correct ? "ok" : "bad"}" style="margin-top:12px">${LF.icon(answered.correct ? "check" : "x")}<div><b>${answered.correct ? "Đúng rồi!" : "Đáp án đúng: " + esc(card.word)}</b>${esc(card.ipa)} · ${esc(card.vi)}</div></div>
              <button class="btn btn-primary mt-16" data-next style="align-self:center">${LF.icon("arrow-right")} ${state.idx + 1 >= state.queue.length ? "Xem kết quả" : "Thẻ tiếp theo"}</button>`
            : `<button class="btn btn-primary mt-16" data-type-submit style="align-self:center">${LF.icon("check")} Kiểm tra</button>`}
          </div>
        </div>
      </div>`;
  }

  function matchHTML() {
    const m = state.match;
    const words = m.cards;
    const defs = shuffle(m.cards);
    const btn = (item, isWord) => {
      const done = m.done.includes(item.id);
      const on = m.sel && m.sel.id === item.id && m.sel.type === (isWord ? "word" : "def");
      return `<button class="match-btn ${on ? "on" : ""} ${done ? "done" : ""}" data-${isWord ? "mw" : "md"}="${item.id}" ${done ? "disabled" : ""}>
        ${isWord ? `<b>${esc(item.word)}</b><span class="tiny muted">${esc(item.ipa)}</span>` : esc(item.vi)}
      </button>`;
    };
    return `
      <div class="study-head" style="margin-top:18px;box-shadow:none;background:var(--bg-elev)">
        <div class="grow">
          <b>Ghép từ với nghĩa</b>
          <span class="tiny muted">Chọn một từ rồi chọn nghĩa tương ứng. ${m.done.length}/${m.cards.length} cặp.</span>
        </div>
        <span class="pill pill-ghost pill-sm">${LF.icon("layers")} ${m.errors} lần nhầm</span>
      </div>
      <div class="match-grid" style="margin-top:14px">
        ${words.map(w => btn(w, true)).join("")}
        ${defs.map(d => btn(d, false)).join("")}
      </div>
      ${m.complete ? `<div class="flex center mt-20"><button class="btn btn-primary" data-match-next>${LF.icon("arrow-right")} ${state.idx + 4 >= state.queue.length ? "Xem kết quả" : "Nhóm tiếp theo"}</button></div>` : ""}`;
  }

  function studyHTML() {
    const card = currentCard();
    if (!card && state.mode !== "match") { finish(); }
    let stage = "";
    if (state.mode === "flip") stage = flipHTML(card);
    else if (state.mode === "quiz") stage = quizHTML(card);
    else if (state.mode === "type") stage = typeHTML(card);
    else stage = matchHTML();
    return `<div class="dash">${studyHeadHTML()}${stage}</div>`;
  }

  function doneHTML() {
    const total = state.queue.length;
    const pct = Math.round((state.correct / Math.max(1, total)) * 100);
    return `
      <div class="dash">
        <div class="result-card">
          ${LF.ui.ring(pct, { size: 132, stroke: 10, label: pct + "%", sub: "chính xác" })}
          <span class="eyebrow">Buổi ôn hoàn tất</span>
          <h2>${pct >= 80 ? "Trí nhớ đang rất tốt!" : pct >= 50 ? "Đà này ổn — ôn thêm một vòng nhé." : "Không sao, thẻ khó cần gặp lại."}</h2>
          <p class="muted">${esc(state.deck.title)} · ${state.mode === "flip" ? "Lật thẻ" : state.mode === "quiz" ? "Trắc nghiệm" : state.mode === "type" ? "Tự luận" : "Ghép thẻ"}</p>
          <div class="result-stats">
            <div><b>${state.correct}</b><span>đúng</span></div>
            <div><b>${state.wrong}</b><span>sai</span></div>
            <div><b>+${state.xp}</b><span>XP nhận được</span></div>
          </div>
          <div class="result-actions">
            <button class="btn btn-primary" data-study-again>${LF.icon("rotate")} Ôn lại bộ này</button>
            <button class="btn btn-ghost" data-back-library>${LF.icon("layers")} Thư viện thẻ</button>
            <a class="btn btn-ghost" href="#/dashboard">Về tổng quan</a>
          </div>
        </div>
        <div class="ob-tip">${LF.icon("lightbulb")}<span>Thẻ “Chưa thuộc” sẽ quay lại sau 1 ngày. Thẻ “Quá dễ” nghỉ 14 ngày — đúng nhịp ghi nhớ.</span></div>
      </div>`;
  }

  function body() {
    if (state.screen === "study") {
      if (state.mode === "match" && !state.match) prepareCard();
      if (state.mode !== "match" && !currentCard()) return doneHTML();
      return studyHTML();
    }
    if (state.screen === "done") return doneHTML();
    return libraryHTML();
  }

  function paint() {
    if (!rootEl) return;
    rootEl.innerHTML = body();
  }

  /* ------------------------------- session -------------------------------- */
  function startSession(deck, mode, size) {
    state.deck = deck;
    state.mode = mode;
    state.size = size;
    const today = LF.util.todayKey();
    const cards = deck.cards.slice().sort((a, b) => {
      const sa = LF.data.cardState(p(), a.id), sb = LF.data.cardState(p(), b.id);
      const da = !sa || !sa.due || sa.due <= today ? 0 : 1;
      const db = !sb || !sb.due || sb.due <= today ? 0 : 1;
      return da - db;
    });
    state.queue = cards.slice(0, Math.min(size, cards.length));
    state.idx = 0;
    state.correct = 0;
    state.wrong = 0;
    state.xp = 0;
    state.match = null;
    state.answered = null;
    state.flipped = false;
    state.screen = "study";
    prepareCard();
    LF.ui.sfx("tap");
    paint();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextCard() {
    state.idx += 1;
    if (state.idx >= state.queue.length) { finish(); return; }
    prepareCard();
    paint();
  }

  function finish() {
    const xp = 10 + state.correct * 2;
    state.xp = xp;
    LF.store.logTool("flash", xp, 5);
    state.screen = "done";
    LF.ui.sfx("reward");
    LF.ui.confetti(56);
    LF.ui.toast(`+${xp} XP — hoàn thành buổi ôn thẻ`, { type: "reward", icon: "layers" });
    paint();
  }

  function answerQuiz(i) {
    if (state.answered) return;
    const card = currentCard();
    const chosen = state.options[i];
    const ok = chosen === card.vi;
    state.answered = { choice: i, correct: ok, typed: "" };
    if (ok) { state.correct += 1; rate(card.id, bumpBox(card.id)); LF.ui.sfx("correct"); }
    else { state.wrong += 1; rate(card.id, 1); LF.ui.sfx("wrong"); }
    paint();
  }

  function answerType() {
    if (state.answered) return;
    const input = rootEl.querySelector("#fcType");
    const val = input ? input.value.trim() : "";
    if (!val) { LF.ui.toast("Hãy nhập từ trước khi kiểm tra.", { icon: "info" }); return; }
    const card = currentCard();
    const score = LF.util.similarity(val, card.word);
    const ok = score >= 80;
    state.answered = { choice: -1, correct: ok, typed: val };
    if (ok) { state.correct += 1; rate(card.id, bumpBox(card.id)); LF.ui.sfx("correct"); }
    else { state.wrong += 1; rate(card.id, 1); LF.ui.sfx("wrong"); }
    paint();
  }

  function rateFlip(r) {
    const card = currentCard();
    if (!card) return;
    const box = r === 1 ? 1 : r === 3 ? 4 : bumpBox(card.id);
    rate(card.id, box);
    if (r === 1) state.wrong += 1; else state.correct += 1;
    LF.ui.sfx(r === 1 ? "wrong" : "correct");
    nextCard();
  }

  function clickMatch(kind, id) {
    const m = state.match;
    if (!m || m.complete || m.done.includes(id)) return;
    if (!m.sel) { m.sel = { type: kind, id }; LF.ui.sfx("tap"); paint(); return; }
    if (m.sel.type === kind) { m.sel = { type: kind, id }; LF.ui.sfx("tap"); paint(); return; }
    if (m.sel.id === id) {
      m.done.push(id);
      m.sel = null;
      state.correct += 1;
      LF.ui.sfx("correct");
      if (m.done.length >= m.cards.length) { m.complete = true; }
    } else {
      m.sel = null;
      m.errors += 1;
      state.wrong += 1;
      LF.ui.sfx("wrong");
      LF.ui.toast("Chưa khớp — thử lại cặp này.", { icon: "x" });
    }
    paint();
  }

  /* -------------------------------- modals -------------------------------- */
  function openRoundModal(deck) {
    if (!deck.cards.length) return;
    LF.ui.sfx("tap");
    LF.ui.modal({
      eyebrow: "Thiết lập buổi ôn",
      title: deck.title,
      subtitle: "Chọn cách ôn và số thẻ cho vòng này.",
      body: `
        <div class="field">
          <label class="label" for="fcMode">Cách ôn</label>
          <select class="select" id="fcMode">
            <option value="flip">Lật thẻ — xem nghĩa rồi tự đánh giá</option>
            <option value="quiz">Trắc nghiệm — chọn nghĩa đúng</option>
            <option value="type">Tự luận — viết lại từ tiếng Anh</option>
            <option value="match">Ghép thẻ — nối từ với nghĩa</option>
          </select>
        </div>
        <div class="field mt-16">
          <label class="label" for="fcSize">Số thẻ</label>
          <select class="select" id="fcSize">
            <option value="5">5 thẻ — 3 phút</option>
            <option value="10" selected>10 thẻ — 6 phút</option>
            <option value="20">20 thẻ — 12 phút</option>
          </select>
          <span class="tiny muted">Thẻ đến hạn được xếp trước. Bạn có ${deckDue(deck)} thẻ đang chờ.</span>
        </div>`,
      actions: [
        { label: "Huỷ", class: "btn-ghost" },
        {
          label: "Bắt đầu", icon: "play", class: "btn-primary",
          onClick: () => {
            const modeEl = document.getElementById("fcMode");
            const sizeEl = document.getElementById("fcSize");
            startSession(deck, modeEl ? modeEl.value : "flip", Number(sizeEl ? sizeEl.value : 10));
          }
        }
      ]
    });
  }

  function openCreateDeck() {
    LF.ui.sfx("tap");
    const picks = LF.data.dictionary.slice(0, 6);
    LF.ui.modal({
      eyebrow: "Bộ thẻ mới",
      title: "Tạo bộ thẻ của bạn",
      subtitle: "Bản demo tạo nhanh một bộ 4 thẻ từ từ điển để bạn thử ngay.",
      body: `
        <div class="field">
          <label class="label" for="deckName">Tên bộ thẻ</label>
          <input class="input" id="deckName" maxlength="32" placeholder="Ví dụ: Từ cho buổi phỏng vấn">
        </div>
        <div class="field mt-16">
          <label class="label">Thẻ khởi tạo</label>
          <div class="flex gap-6 wrap">${picks.slice(0, 4).map(w => `<span class="pill pill-ghost pill-sm">${esc(w.word)}</span>`).join("")}</div>
        </div>`,
      actions: [
        { label: "Huỷ", class: "btn-ghost" },
        {
          label: "Tạo bộ thẻ", icon: "plus", class: "btn-primary",
          onClick: () => {
            const input = document.getElementById("deckName");
            const name = input ? input.value.trim() : "";
            if (name.length < 3) { LF.ui.toast("Tên bộ thẻ cần ít nhất 3 ký tự.", { icon: "info" }); return false; }
            const id = "custom_" + Date.now();
            const words = shuffle(LF.data.dictionary).slice(0, 4);
            LF.data.flashcardDecks.push({
              id, title: name, level: "Của bạn", icon: "star", tone: "sun",
              desc: "Bộ thẻ bạn vừa tạo trong bản demo.",
              cards: words.map((w, i) => ({
                id: id + "_" + i, word: w.word, ipa: w.ipa, vi: w.vi,
                def: w.def, example: w.example, star: true
              }))
            });
            LF.ui.toast("Đã tạo bộ thẻ mới.", { icon: "layers" });
            paint();
          }
        }
      ]
    });
  }

  /* -------------------------------- render -------------------------------- */
  function render() {
    state = freshState();
    return `<div class="flash-root">${body()}</div>`;
  }

  function mount(root) {
    rootEl = root;
    root.addEventListener("click", (e) => {
      const t = e.target;
      if (t.closest("[data-create-deck]")) { openCreateDeck(); return; }
      const deckBtn = t.closest("[data-deck]");
      if (deckBtn) {
        const deck = LF.data.decksFor(p()).find(d => d.id === deckBtn.dataset.deck);
        if (deck) openRoundModal(deck);
        return;
      }
      const say = t.closest("[data-say]");
      if (say) {
        LF.ui.sfx("tap");
        LF.speech.speak(say.dataset.say, { rate: 0.9 });
        return;
      }
      const flip = t.closest("[data-flip]");
      if (flip) {
        state.flipped = !state.flipped;
        LF.ui.sfx("tap");
        paint();
        return;
      }
      const r = t.closest("[data-rate]");
      if (r) { rateFlip(Number(r.dataset.rate)); return; }
      if (t.closest("[data-quiz]")) { answerQuiz(Number(t.closest("[data-quiz]").dataset.quiz)); return; }
      if (t.closest("[data-type-submit]")) { answerType(); return; }
      if (t.closest("[data-next]")) { nextCard(); return; }
      const mw = t.closest("[data-mw]");
      if (mw) { clickMatch("word", mw.dataset.mw); return; }
      const md = t.closest("[data-md]");
      if (md) { clickMatch("def", md.dataset.md); return; }
      if (t.closest("[data-match-next]")) {
        state.idx += 4;
        if (state.idx >= state.queue.length) { finish(); return; }
        prepareMatch();
        paint();
        return;
      }
      if (t.closest("[data-exit-study]")) {
        LF.ui.modal({
          eyebrow: "Thoát buổi ôn",
          title: "Dừng buổi ôn tại đây?",
          subtitle: "Các thẻ đã đánh giá vẫn được lưu tiến độ.",
          actions: [
            { label: "Ở lại", class: "btn-ghost" },
            { label: "Thoát", icon: "x", class: "btn-primary", onClick: () => { state.screen = "library"; paint(); } }
          ]
        });
        return;
      }
      if (t.closest("[data-back-library]")) { state.screen = "library"; paint(); return; }
      if (t.closest("[data-study-again]")) {
        if (state.deck) openRoundModal(state.deck);
        return;
      }
    });
    root.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target && e.target.id === "fcType") { e.preventDefault(); answerType(); }
      if ((e.key === " " || e.key === "Enter") && e.target && e.target.classList && e.target.classList.contains("fc-card")) {
        e.preventDefault();
        state.flipped = !state.flipped;
        paint();
      }
    });
    return {
      unmount() { LF.speech.stop(); }
    };
  }

  return { render, mount };
})();
