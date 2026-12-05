/* LinguaFlow — dictionary: quick lookup, topics, save words to flashcards deck */
LF.views = LF.views || {};

LF.views.dictionary = (function () {
  const { esc } = LF.util;

  const state = { query: "", topic: "all" };
  let rootEl = null;

  const topics = [
    { id: "all", label: "Tất cả" },
    { id: "life", label: "Đời sống" },
    { id: "work", label: "Công việc" },
    { id: "travel", label: "Du lịch" },
    { id: "food", label: "Ẩm thực" },
    { id: "tech", label: "Công nghệ" },
    { id: "shopping", label: "Mua sắm" }
  ];

  function matches(entry) {
    if (state.topic !== "all" && entry.topic !== state.topic) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return entry.word.toLowerCase().includes(q) ||
      entry.vi.toLowerCase().includes(q) ||
      entry.def.toLowerCase().includes(q);
  }

  function entryHTML(entry) {
    const saved = (LF.store.getProgress().savedWords || []).includes(entry.word);
    return `
      <div class="dict-entry">
        <div class="dict-entry-top">
          <b>${esc(entry.word)}</b>
          <span class="dict-ipa">${esc(entry.ipa)}</span>
          <span class="dict-pos">${esc(entry.pos)}</span>
          <button class="btn-icon" style="margin-left:auto" data-say="${esc(entry.word)}" aria-label="Nghe phát âm ${esc(entry.word)}">${LF.icon("volume")}</button>
        </div>
        <p><b>${esc(entry.vi)}</b></p>
        <p>${esc(entry.def)}</p>
        <p class="ex">“${esc(entry.example)}”</p>
        <div class="actions">
          <span class="pill pill-ghost pill-sm">${esc((topics.find(x => x.id === entry.topic) || {}).label || entry.topic)}</span>
          <button class="btn btn-soft btn-sm" data-save-word="${esc(entry.word)}">
            ${saved ? LF.icon("check") + " Đã lưu" : LF.icon("plus") + " Lưu vào thẻ"}
          </button>
        </div>
      </div>`;
  }

  function listHTML() {
    const entries = LF.data.dictionary.filter(matches);
    if (!entries.length) {
      return `
        <div class="dict-empty">
          <span class="icon-tile">${LF.icon("search")}</span>
          <b>Không tìm thấy “${esc(state.query)}”</b>
          <p class="tiny muted">Thử một từ khác, hoặc bỏ bộ lọc chủ đề.</p>
        </div>`;
    }
    return `<div class="dict-results">${entries.map(entryHTML).join("")}</div>`;
  }

  function body() {
    const p = LF.store.getProgress();
    const recent = (p.dictRecent || []).map(w => LF.data.dictionary.find(d => d.word === w)).filter(Boolean);
    return `
      <div class="dash">
        <section class="card card-pad">
          <div class="section-head">
            <div>
              <h3 class="section-title">Từ điển cá nhân</h3>
              <p class="section-sub">Tra nghĩa, nghe phát âm và lưu từ vào bộ thẻ để ôn theo hộp Leitner.</p>
            </div>
            <span class="pill pill-violet">${LF.icon("layers")} ${(p.savedWords || []).length} từ đã lưu</span>
          </div>
          <div class="dict-search">
            <span class="field-ico">${LF.icon("search")}</span>
            <input class="input" id="dictSearch" type="search" placeholder="Nhập từ tiếng Anh hoặc nghĩa tiếng Việt…" value="${esc(state.query)}" aria-label="Tìm từ">
          </div>
          <div class="flex gap-8 wrap mt-16">
            ${topics.map(t => `<button class="chip" aria-pressed="${state.topic === t.id}" data-topic="${t.id}">${t.label}</button>`).join("")}
          </div>
          ${recent.length ? `
            <div class="dict-recent">
              <span class="tiny muted">Tìm gần đây</span>
              ${recent.map(r => `<button class="chip" data-recent="${esc(r.word)}">${LF.icon("clock")} ${esc(r.word)}</button>`).join("")}
            </div>` : ""}
        </section>
        <section class="card card-pad">
          <div id="dictList">${listHTML()}</div>
        </section>
      </div>`;
  }

  function paint() {
    if (rootEl) rootEl.innerHTML = body();
  }

  function refreshList() {
    const el = document.getElementById("dictList");
    if (el) el.innerHTML = listHTML();
  }

  function render() {
    return `<div class="dict-root">${body()}</div>`;
  }

  function mount(root) {
    rootEl = root;
    root.addEventListener("input", (e) => {
      if (e.target.id === "dictSearch") {
        state.query = e.target.value;
        refreshList();
      }
    });

    root.addEventListener("click", (e) => {
      const t = e.target;

      const say = t.closest("[data-say]");
      if (say) {
        LF.ui.sfx("tap");
        LF.speech.speak(say.dataset.say, { rate: 0.88 });
        return;
      }

      const save = t.closest("[data-save-word]");
      if (save) {
        const word = save.dataset.saveWord;
        if (LF.store.saveWord(word)) {
          LF.ui.sfx("reward");
          LF.ui.toast(`Đã lưu “${word}” vào bộ thẻ`, { type: "reward", icon: "layers" });
        } else {
          LF.ui.toast(`“${word}” đã có trong bộ thẻ`, { icon: "info" });
        }
        refreshList();
        const pill = root.querySelector(".section-head .pill-violet");
        if (pill) pill.innerHTML = `${LF.icon("layers")} ${(LF.store.getProgress().savedWords || []).length} từ đã lưu`;
        return;
      }

      const topic = t.closest("[data-topic]");
      if (topic) { state.topic = topic.dataset.topic; LF.ui.sfx("tap"); paint(); return; }

      const recent = t.closest("[data-recent]");
      if (recent) { state.query = recent.dataset.recent; state.topic = "all"; paint(); return; }
    });
  }

  return { render, mount };
})();
