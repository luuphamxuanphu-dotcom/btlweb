import {
  $,
  $$,
  esc,
  heading,
  toast,
  empty,
  icon,
  speak,
  demoState,
} from "../ui.js";
import { lookupDictionary } from "../dictionary-api.js";
import {
  WORD_TYPES,
  LEVELS,
  normalizeQuery,
  normalizeType,
  validateQuery,
  validateEntries,
  searchEntries,
  debounce,
  readHistory,
  addHistory,
  clearHistory,
} from "../domain/dictionary-search.js";

/** Trang Từ điển (S-dictionary).
 * - Gõ: debounce 350 ms rồi tìm trong thẻ từ của lộ trình qua Mock API (api.list).
 * - Bấm Tra từ / Enter: một từ tiếng Anh thì gọi thêm Free Dictionary API; cụm từ tra cục bộ.
 * - Bốn trạng thái của vùng kết quả: loading, empty, success (danh sách hoặc chi tiết), error.
 * - Lưu vào Cần ôn ghi bảng personalWords (LocalStorage qua api) -> trang Thẻ từ vựng đọc lại. */
export function dictionary({ api, user, cleanup }) {
  const root = $("#content");
  const demo = demoState();
  let entries = []; // thẻ từ hợp lệ, nạp lại mỗi lần tìm để luôn mới
  let skipped = 0;
  let current = null; // mục đang mở ở chế độ chi tiết
  let lastResults = null; // để nút "Kết quả tìm kiếm" dựng lại danh sách
  let requestToken = 0; // chặn kết quả cũ ghi đè kết quả mới khi gõ nhanh
  let recent = readHistory(localStorage, user.id); // lịch sử tra (không đặt tên history để khỏi che window.history)

  const initialCards = (api.snapshot().flashcards || []).filter(
    (card) => (card.publicationStatus || "active") === "active",
  );
  const wordOfDay =
    initialCards.length > 0
      ? initialCards[
          Math.floor(
            new Date(new Date().toLocaleDateString("en-CA")).getTime() /
              86400000,
          ) % initialCards.length
        ]
      : null;

  root.innerHTML =
    heading(
      "Từ điển LinguaFlow",
      "Tra từ hoặc cụm từ, nghe phát âm và lưu vào Cần ôn với nghĩa tiếng Việt của bạn.",
      `<span class="badge gray">${initialCards.length} từ trong lộ trình</span>`,
      "Tra cứu",
    ) +
    `<section class="dict-hero card">
      <h2>Một từ, nhiều ngữ cảnh</h2>
      <p>Gõ từ tiếng Anh, cụm từ hoặc nghĩa tiếng Việt. Kết quả hiện ngay khi bạn ngừng gõ; bấm Tra từ để xem thêm định nghĩa tiếng Anh từ Free Dictionary API.</p>
      <form id="dict-form" class="dict-search" role="search" novalidate>
        <label class="sr-only" for="dict-input">Nhập từ hoặc cụm từ</label>
        <input id="dict-input" type="search" maxlength="60" autocomplete="off" spellcheck="false" placeholder="Ví dụ: evidence, on time, bằng chứng" aria-describedby="dict-input-hint">
        <button class="btn primary" type="submit">${icon("search")} Tra từ</button>
      </form>
      <div class="dict-filters" role="group" aria-label="Bộ lọc kết quả">
        <label for="dict-type">Loại từ
          <select id="dict-type"><option value="">Mọi loại từ</option>${Object.entries(WORD_TYPES).map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}</select>
        </label>
        <label for="dict-level">Cấp độ
          <select id="dict-level"><option value="">Mọi cấp độ</option>${LEVELS.map((level) => `<option value="${level}">${level}</option>`).join("")}</select>
        </label>
        <button type="button" class="btn sm ghost" id="dict-clear-filters" hidden>Bỏ lọc</button>
      </div>
      <p class="small muted" id="dict-input-hint">Chỉ từ cần tra được gửi tới từ điển trực tuyến; dữ liệu học tập vẫn ở trình duyệt này.</p>
    </section>
    <div class="dict-layout">
      <section class="card dict-result" id="dict-result" aria-live="polite" aria-busy="false"></section>
      <aside class="stack">
        <section class="card">
          <div class="card-head"><h2>Tra gần đây</h2><button type="button" class="btn sm ghost" id="dict-history-clear" hidden>Xóa lịch sử</button></div>
          <div id="dict-history" class="dict-history"></div>
        </section>
        <section class="card">
          <div class="card-head"><h2>Đã lưu Cần ôn</h2><span class="badge gray" id="saved-count"></span></div>
          <div id="saved-words" class="saved-words"></div>
        </section>
        <section class="card">
          <h2>Từ trong lộ trình</h2>
          <p class="small muted">Bấm để xem nhanh nghĩa, IPA và ví dụ.</p>
          <div class="dict-mini-list">${initialCards
            .slice()
            .sort((a, b) => a.word.localeCompare(b.word))
            .slice(0, 8)
            .map(
              (card) => `<button type="button" class="dict-mini" data-local="${card.id}"><span><strong>${esc(card.word)}</strong><small>${esc(card.phonetic)}</small></span><span class="badge gray">${esc(card.level)}</span></button>`,
            )
            .join("")}</div>
        </section>
      </aside>
    </div>`;

  const input = $("#dict-input");
  const typeSelect = $("#dict-type");
  const levelSelect = $("#dict-level");
  const resultHost = $("#dict-result");

  /* ---------- Dữ liệu ---------- */

  // Mỗi lần tìm đi qua Mock API (độ trễ ~180 ms) để có trạng thái Đang tải thật.
  async function loadEntries() {
    if (demo === "error") throw new Error("Lỗi dữ liệu mô phỏng (?demo=error).");
    if (demo === "loading") await new Promise(() => {}); // giữ Đang tải để quay minh chứng
    const list = demo === "empty" ? [] : await api.list("flashcards");
    ({ entries, skipped } = validateEntries(list));
    return entries;
  }

  function savedWords() {
    return (api.snapshot().personalWords || []).filter(
      (word) => word.studentId === user.id,
    );
  }

  function isSaved(word) {
    return savedWords().some(
      (item) => normalizeQuery(item.word) === normalizeQuery(word),
    );
  }

  const filters = () => ({ type: typeSelect.value, level: levelSelect.value });
  const hasFilters = () => Boolean(typeSelect.value || levelSelect.value);

  /* ---------- Trạng thái vùng kết quả ---------- */

  function setBusy(value) {
    resultHost.setAttribute("aria-busy", String(value));
  }

  function loadingState(text) {
    setBusy(true);
    resultHost.innerHTML = `<div class="dict-loading" role="status">
      <span class="dict-spinner" aria-hidden="true"></span><span>${esc(text)}</span>
      <div class="dict-skeleton" aria-hidden="true"><i></i><i></i><i></i></div>
    </div>`;
  }

  function errorState(title, message, { retry, word } = {}) {
    setBusy(false);
    const matches = word
      ? searchEntries(entries.length ? entries : initialCards, { query: word.split(" ")[0] }).slice(0, 6)
      : [];
    resultHost.innerHTML = `<div class="dict-error" role="alert">
      <div class="empty-symbol is-error">${icon("alert")}</div>
      <h2>${esc(title)}</h2>
      <p>${esc(message)}</p>
      ${retry ? `<button type="button" class="btn primary" data-retry>Thử lại</button>` : ""}
      ${
        matches.length
          ? `<p class="small muted">Từ có sẵn trong lộ trình:</p><div class="word-chips">${matches
              .map(
                ({ entry }) => `<button type="button" class="word-chip" data-local="${entry.id}"><strong>${esc(entry.word)}</strong><span>${esc(entry.meaning_vi)}</span></button>`,
              )
              .join("")}</div>`
          : ""
      }
    </div>`;
    if (retry) $("[data-retry]", resultHost).onclick = retry;
    bindLocalButtons(resultHost);
  }

  function inputError(message) {
    input.setAttribute("aria-invalid", "true");
    errorState("Chưa tra được", message);
    input.focus();
  }

  function clearInputError() {
    input.removeAttribute("aria-invalid");
  }

  function emptyState(query, validation) {
    setBusy(false);
    const filterNote = hasFilters()
      ? `Bộ lọc đang bật: ${[WORD_TYPES[typeSelect.value], levelSelect.value].filter(Boolean).join(", ")}.`
      : "";
    resultHost.innerHTML = `<div class="dict-empty">
      <div class="empty-symbol">${icon("search")}</div>
      <h2>${query ? `Không tìm thấy “${esc(query)}”` : "Không có từ nào khớp bộ lọc"}</h2>
      <p>${query ? "Lộ trình chưa có mục từ, từ gần nghĩa hay câu ví dụ nào khớp." : "Thử chọn loại từ hoặc cấp độ khác."} ${esc(filterNote)}</p>
      <div class="row">
        ${hasFilters() ? `<button type="button" class="btn" data-empty-clear>Bỏ lọc và tìm lại</button>` : ""}
        ${validation?.canLookupOnline ? `<button type="button" class="btn primary" data-empty-online>${icon("search")} Tra “${esc(query)}” trực tuyến</button>` : ""}
      </div>
      ${validation?.isPhrase ? `<p class="small muted">Từ điển trực tuyến chỉ tra từng từ đơn. Hãy tra từng từ trong cụm hoặc kiểm tra chính tả.</p>` : ""}
    </div>`;
    const clear = $("[data-empty-clear]", resultHost);
    if (clear)
      clear.onclick = () => {
        typeSelect.value = "";
        levelSelect.value = "";
        syncFilterButton();
        void liveSearch();
      };
    const online = $("[data-empty-online]", resultHost);
    if (online) online.onclick = () => void onlineSearch(query);
  }

  function resultsState(query, results) {
    setBusy(false);
    current = null;
    lastResults = { query, results };
    const title = query
      ? `${results.length} kết quả cho “${esc(query)}”`
      : `${results.length} từ theo bộ lọc`;
    resultHost.innerHTML = `<div class="dict-results-head">
        <h2>${title}</h2>
        ${skipped ? `<span class="badge amber" title="Mục thiếu từ, nghĩa, loại từ hoặc cấp độ">Bỏ qua ${skipped} mục lỗi</span>` : ""}
      </div>
      <ul class="dict-results" role="list">${results
        .map(({ entry, label }) => {
          const saved = isSaved(entry.word);
          return `<li class="dict-row">
            <button type="button" class="dict-row-main" data-open="${entry.id}">
              <span class="dict-row-word"><strong lang="en">${esc(entry.word)}</strong><small>${esc(entry.phonetic || "")}</small></span>
              <span class="dict-row-meaning">${esc(entry.meaning_vi)}</span>
              <span class="dict-row-tags"><span class="badge gray">${esc(WORD_TYPES[normalizeType(entry.type)])}</span><span class="badge gray">${esc(entry.level)}</span>${label ? `<span class="small muted">${esc(label)}</span>` : ""}</span>
            </button>
            <button type="button" class="btn sm ${saved ? "" : "soft"}" data-quick-save="${entry.id}" ${saved ? "disabled" : ""} aria-label="${saved ? `${esc(entry.word)} đã có trong Cần ôn` : `Lưu ${esc(entry.word)} vào Cần ôn`}">${saved ? "Đã lưu" : `${icon("book")} Lưu`}</button>
          </li>`;
        })
        .join("")}</ul>`;
    $$("[data-open]", resultHost).forEach((button) => {
      button.onclick = () => {
        const entry = entries.find((card) => card.id === Number(button.dataset.open));
        if (!entry) return;
        remember(entry.word);
        showLocal(entry, { fromResults: true });
      };
    });
    $$("[data-quick-save]", resultHost).forEach((button) => {
      button.onclick = () => {
        const entry = entries.find((card) => card.id === Number(button.dataset.quickSave));
        if (entry) void quickSave(entry, button);
      };
    });
  }

  /* ---------- Tìm kiếm ---------- */

  // Tìm cục bộ khi gõ / đổi bộ lọc. Ô rỗng + không lọc thì quay về màn chào.
  async function liveSearch() {
    const raw = input.value;
    const query = normalizeQuery(raw);
    if (!query && !hasFilters()) {
      requestToken++;
      setBusy(false);
      clearInputError();
      current = null;
      renderWelcome();
      return;
    }
    let validation = null;
    if (query) {
      validation = validateQuery(raw);
      if (!validation.ok) {
        requestToken++;
        input.setAttribute("aria-invalid", "true");
        errorState("Từ khóa chưa hợp lệ", validation.message);
        return;
      }
    }
    clearInputError();
    const token = ++requestToken;
    loadingState(query ? `Đang tìm “${query}”…` : "Đang lọc danh sách…");
    try {
      await loadEntries();
      if (token !== requestToken) return;
      const results = searchEntries(entries, { query, ...filters() });
      if (results.length) resultsState(query, results);
      else emptyState(query, validation);
    } catch (error) {
      if (token !== requestToken) return;
      errorState("Không tải được dữ liệu từ vựng", error.message, {
        retry: () => void liveSearch(),
      });
    }
  }

  const debouncedSearch = debounce(() => void liveSearch(), 350);

  // Bấm Tra từ / Enter: kiểm tra chặt (ô rỗng là lỗi), lưu lịch sử rồi chọn nguồn tra.
  async function submitSearch(raw) {
    debouncedSearch.cancel();
    const validation = validateQuery(raw);
    if (!validation.ok) {
      requestToken++;
      inputError(validation.message);
      return;
    }
    clearInputError();
    input.value = validation.value;
    remember(validation.value);
    if (validation.canLookupOnline) {
      await onlineSearch(validation.value);
      return;
    }
    // Cụm từ hoặc nghĩa tiếng Việt: trùng đúng một mục thì mở luôn, còn lại hiện danh sách.
    const token = ++requestToken;
    loadingState(`Đang tìm “${validation.value}”…`);
    try {
      await loadEntries();
      if (token !== requestToken) return;
      const results = searchEntries(entries, { query: validation.value, ...filters() });
      const exact = results.filter((row) => row.score === 100);
      if (exact.length === 1) showLocal(exact[0].entry);
      else if (results.length) resultsState(validation.value, results);
      else emptyState(validation.value, validation);
    } catch (error) {
      if (token !== requestToken) return;
      errorState("Không tải được dữ liệu từ vựng", error.message, {
        retry: () => void submitSearch(validation.value),
      });
    }
  }

  // Một từ tiếng Anh: Free Dictionary API, lỗi thì quay về thẻ cục bộ nếu có.
  async function onlineSearch(word) {
    const token = ++requestToken;
    input.value = word;
    const url = new URL(location.href);
    url.searchParams.set("word", word);
    replaceUrl(url);
    loadingState(`Đang tra “${word}”…`);
    let local = null;
    try {
      await loadEntries();
      local = entries.find((card) => normalizeQuery(card.word) === word) || null;
    } catch {
      local = initialCards.find((card) => normalizeQuery(card.word) === word) || null;
    }
    try {
      if (demo === "error") throw new Error("Lỗi dữ liệu mô phỏng (?demo=error).");
      const entry = await lookupDictionary(word);
      if (token !== requestToken) return;
      current = {
        kind: "online",
        word: entry.word,
        phonetic: entry.phonetic || local?.phonetic || "",
        meanings: entry.meanings,
        source: entry.source,
        sourceUrls: entry.sourceUrls,
        license: entry.license,
        local,
      };
      renderDetail();
    } catch (error) {
      if (token !== requestToken) return;
      if (local) showLocal(local, { offline: error.message });
      else
        errorState(`Chưa tra được “${word}”`, error.message, {
          retry: () => void onlineSearch(word),
          word,
        });
    }
  }

  function replaceUrl(url) {
    try {
      window.history.replaceState(null, "", url);
    } catch {
      /* file:// hoặc sandbox chặn replaceState: bỏ qua, không ảnh hưởng tra từ */
    }
  }

  /* ---------- Chi tiết mục từ ---------- */

  function showLocal(card, { offline = "", fromResults = false } = {}) {
    current = {
      kind: "local",
      word: card.word,
      phonetic: card.phonetic,
      meaning: card.meaning_vi,
      example: card.example_en,
      exampleVi: card.example_vi,
      contexts: card.context_examples || [],
      synonyms: card.synonyms || [],
      mistake: card.common_mistake || "",
      type: card.type,
      level: card.level,
      source: "LinguaFlow · thẻ từ vựng",
      sourceUrls: [],
      local: card,
      offline,
      fromResults,
    };
    renderDetail();
    scrollResult();
  }

  function showSaved(word) {
    current = {
      kind: "saved",
      word: word.word,
      phonetic: word.phonetic || "",
      meaning: word.meaning,
      example: word.example || "",
      source: word.source || "LinguaFlow · Cần ôn",
      sourceUrls: word.sourceUrls || [],
      local: initialCards.find(
        (card) => normalizeQuery(card.word) === normalizeQuery(word.word),
      ),
    };
    renderDetail();
    scrollResult();
  }

  function scrollResult() {
    if (resultHost.getBoundingClientRect().top < 0)
      resultHost.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function definitionList(meanings) {
    return meanings
      .map(
        (meaning) => `<div class="dict-meaning"><h3>${esc(meaning.type || "meaning")}</h3><ol>${meaning.definitions
          .slice(0, 5)
          .map(
            (definition) => `<li><p lang="en">${esc(definition.definition_en)}</p>${definition.example_en ? `<p class="dict-example" lang="en">“${esc(definition.example_en)}”</p>` : ""}${definition.synonyms?.length ? `<p class="small muted">Từ gần nghĩa: ${definition.synonyms.slice(0, 5).map(esc).join(", ")}</p>` : ""}</li>`,
          )
          .join("")}</ol></div>`,
      )
      .join("");
  }

  function saveForm(prefill, note) {
    const already = isSaved(current.word);
    return `<div class="dict-save">
      <div><h3>Lưu vào Cần ôn</h3><p class="small muted">${esc(already ? "Từ này đã có trong Cần ôn. Lưu lại sẽ cập nhật nghĩa bạn ghi." : note)}</p></div>
      <label for="dict-meaning">Nghĩa tiếng Việt của bạn</label>
      <div class="dict-save-row"><input id="dict-meaning" maxlength="240" value="${esc(prefill)}" placeholder="Ví dụ: bằng chứng hỗ trợ một nhận định" aria-describedby="dict-save-hint"><button type="button" class="btn primary" data-save>${icon("book")} ${already ? "Cập nhật" : "Lưu từ"}</button></div>
      <p class="small muted" id="dict-save-hint">Từ sẽ xuất hiện ở mục Cần ôn của trang Thẻ từ vựng.</p>
    </div>`;
  }

  function backButton() {
    return lastResults && current?.fromResults
      ? `<button type="button" class="btn sm ghost dict-back" data-back>${icon("arrow-left")} Kết quả tìm kiếm</button>`
      : "";
  }

  function renderDetail() {
    setBusy(false);
    const host = resultHost;
    if (current.kind === "online") {
      const sourceUrl = (current.sourceUrls || []).find((url) =>
        /^https?:\/\//i.test(url),
      );
      host.innerHTML = `<div class="dict-head">
          <div><span class="badge">Online · Free Dictionary</span><h2 lang="en">${esc(current.word)}</h2><p class="studio-ipa">${esc(current.phonetic || "Chưa có IPA")}</p></div>
          <div class="row"><button type="button" class="btn" data-say-word>${icon("volume")} Nghe</button></div>
        </div>
        ${current.local ? `<div class="dict-meaning"><h3>Nghĩa trong lộ trình</h3><p>${esc(current.local.meaning_vi)}</p></div>` : ""}
        ${definitionList(current.meanings)}
        ${saveForm(current.local?.meaning_vi || "", "Định nghĩa tiếng Anh ở trên; nhập nghĩa tiếng Việt bạn muốn ôn.")}
        <p class="dict-source">Nguồn: <a href="${esc(current.source)}" target="_blank" rel="noopener">${esc(current.source)}</a>${current.license ? ` · Giấy phép ${esc(current.license.name || current.license)}` : ""}${sourceUrl ? ` · <a href="${esc(sourceUrl)}" target="_blank" rel="noopener">Trang nguồn</a>` : ""}</p>`;
    } else {
      const isLocal = current.kind === "local";
      host.innerHTML = `${backButton()}<div class="dict-head">
          <div><span class="badge ${current.kind === "saved" ? "green" : "gray"}">${current.kind === "saved" ? "Đã lưu trong Cần ôn" : `LinguaFlow · ${esc(current.level || "Từ vựng")}${current.type ? ` · ${esc(WORD_TYPES[normalizeType(current.type)] || current.type)}` : ""}`}</span><h2 lang="en">${esc(current.word)}</h2><p class="studio-ipa">${esc(current.phonetic || "Chưa có IPA")}</p></div>
          <button type="button" class="btn" data-say-word>${icon("volume")} Nghe</button>
        </div>
        ${current.offline ? `<p class="note">Định nghĩa trực tuyến chưa tải được: ${esc(current.offline)} Đang hiển thị mục từ cục bộ.</p>` : ""}
        <div class="dict-meaning"><h3>Nghĩa tiếng Việt</h3><p>${esc(current.meaning)}</p>${current.example ? `<p class="dict-example" lang="en">“${esc(current.example)}”</p>` : ""}${current.exampleVi ? `<p class="small muted">${esc(current.exampleVi)}</p>` : ""}</div>
        ${isLocal && current.contexts.length ? `<div class="dict-meaning"><h3>Trong ngữ cảnh khác</h3><ul class="dict-contexts">${current.contexts.map((c) => `<li><p lang="en">${esc(c.example_en)}</p><p class="small muted">${esc(c.example_vi)}</p></li>`).join("")}</ul></div>` : ""}
        ${isLocal && current.synonyms.length ? `<p class="small muted">Từ gần nghĩa: ${current.synonyms.map(esc).join(", ")}</p>` : ""}
        ${isLocal && current.mistake ? `<p class="note">Dễ nhầm: ${esc(current.mistake)}</p>` : ""}
        ${saveForm(current.meaning, "Bạn có thể sửa nghĩa tiếng Việt trước khi lưu.")}
        <p class="dict-source">Nguồn: ${esc(current.source)}</p>`;
    }
    $("[data-say-word]", host).onclick = () => speak(current.word);
    $("[data-save]", host).onclick = (event) => saveWord(event.currentTarget);
    const back = $("[data-back]", host);
    if (back) back.onclick = () => resultsState(lastResults.query, lastResults.results);
  }

  /* ---------- Lưu vào Cần ôn ---------- */

  function personalRecord(fields) {
    return {
      studentId: user.id,
      status: "review",
      nextReviewAt: new Date().toISOString(),
      sourceUrls: [],
      license: null,
      ...fields,
    };
  }

  async function saveWord(button) {
    const meaning = $("#dict-meaning").value.trim();
    if (!meaning) {
      toast("Nhập nghĩa tiếng Việt trước khi lưu.");
      $("#dict-meaning").setAttribute("aria-invalid", "true");
      $("#dict-meaning").focus();
      return;
    }
    $("#dict-meaning").removeAttribute("aria-invalid");
    button.disabled = true;
    try {
      await api.save(
        "personalWords",
        personalRecord({
          word: normalizeQuery(current.word),
          meaning,
          phonetic: current.phonetic || "",
          example:
            current.example ||
            current.meanings?.[0]?.definitions?.[0]?.example_en ||
            "",
          source: current.source,
          sourceUrls: current.sourceUrls || [],
          license: current.license || null,
        }),
      );
      toast(`Đã lưu “${current.word}” vào Cần ôn.`);
      button.textContent = "Đã lưu";
      renderSaved();
    } catch (error) {
      toast(error.message);
      button.disabled = false;
    }
  }

  // Lưu nhanh từ danh sách: dùng nghĩa của lộ trình, sửa được sau trong chi tiết.
  async function quickSave(entry, button) {
    button.disabled = true;
    try {
      await api.save(
        "personalWords",
        personalRecord({
          word: normalizeQuery(entry.word),
          meaning: entry.meaning_vi,
          phonetic: entry.phonetic || "",
          example: entry.example_en || "",
          source: "LinguaFlow · thẻ từ vựng",
        }),
      );
      button.textContent = "Đã lưu";
      button.classList.remove("soft");
      toast(`Đã lưu “${entry.word}” vào Cần ôn.`);
      renderSaved();
    } catch (error) {
      toast(error.message);
      button.disabled = false;
    }
  }

  /* ---------- Cột phải: lịch sử và từ đã lưu ---------- */

  function remember(term) {
    try {
      recent = addHistory(localStorage, user.id, term);
    } catch (error) {
      toast(error.message);
    }
    renderHistory();
  }

  function renderHistory() {
    const host = $("#dict-history");
    $("#dict-history-clear").hidden = recent.length === 0;
    host.innerHTML = recent.length
      ? `<div class="word-chips">${recent
          .map(
            (item) => `<button type="button" class="history-chip" data-history="${esc(item.term)}" title="Tra lúc ${esc(new Date(item.at).toLocaleString("vi-VN"))}">${icon("clock")}<span lang="en">${esc(item.term)}</span></button>`,
          )
          .join("")}</div>`
      : empty("Chưa có lịch sử tra", "Từ bạn bấm Tra từ hoặc mở từ danh sách kết quả sẽ hiện ở đây.");
    $$("[data-history]", host).forEach((button) => {
      button.onclick = () => {
        input.value = button.dataset.history;
        void submitSearch(button.dataset.history);
      };
    });
  }

  function renderSaved() {
    const rows = savedWords();
    $("#saved-count").textContent = `${rows.length} từ`;
    $("#saved-words").innerHTML = rows.length
      ? rows
          .slice()
          .reverse()
          .slice(0, 6)
          .map(
            (word) => `<button type="button" class="saved-word" data-saved="${esc(word.word)}"><span><strong>${esc(word.word)}</strong><small>${esc(word.meaning)}</small></span>${icon("arrow-right")}</button>`,
          )
          .join("")
      : empty("Chưa lưu từ nào", "Tra một từ rồi bấm Lưu để thêm vào Cần ôn.");
    $$("[data-saved]", $("#saved-words")).forEach((button) => {
      button.onclick = () => {
        const word = savedWords().find(
          (item) => normalizeQuery(item.word) === normalizeQuery(button.dataset.saved),
        );
        if (word) showSaved(word);
      };
    });
  }

  /* ---------- Màn chào ---------- */

  function renderWelcome() {
    setBusy(false);
    lastResults = null;
    resultHost.innerHTML = `<div class="dict-welcome">${
      wordOfDay
        ? `<div class="dict-wod"><span class="badge">Từ hôm nay · ${esc(wordOfDay.level)}</span><h2 lang="en">${esc(wordOfDay.word)}</h2><p class="studio-ipa">${esc(wordOfDay.phonetic)}</p><p>${esc(wordOfDay.meaning_vi)}</p><p class="small muted" lang="en">${esc(wordOfDay.example_en)}</p><div class="row"><button type="button" class="btn primary" data-start-word>Xem từ này</button><button type="button" class="btn" data-say-wod>${icon("volume")} Nghe</button></div></div>`
        : empty("Chưa có từ mẫu", "Hãy gõ một từ tiếng Anh ở ô phía trên.")
    }</div>`;
    const start = $("[data-start-word]", resultHost);
    if (start)
      start.onclick = () => {
        input.value = wordOfDay.word;
        remember(wordOfDay.word);
        showLocal(wordOfDay);
      };
    const say = $("[data-say-wod]", resultHost);
    if (say) say.onclick = () => speak(wordOfDay.word);
  }

  function bindLocalButtons(scope = document) {
    $$("[data-local]", scope).forEach((button) => {
      button.onclick = () => {
        const card =
          entries.find((item) => item.id === Number(button.dataset.local)) ||
          initialCards.find((item) => item.id === Number(button.dataset.local));
        if (!card) return;
        input.value = card.word;
        remember(card.word);
        showLocal(card);
      };
    });
  }

  function syncFilterButton() {
    $("#dict-clear-filters").hidden = !hasFilters();
  }

  /* ---------- Gắn sự kiện ---------- */

  input.addEventListener("input", () => {
    clearInputError();
    if (!normalizeQuery(input.value) && !hasFilters()) {
      debouncedSearch.cancel();
      void liveSearch();
      return;
    }
    debouncedSearch();
  });
  $("#dict-form").onsubmit = (event) => {
    event.preventDefault();
    void submitSearch(input.value);
  };
  [typeSelect, levelSelect].forEach((select) => {
    select.onchange = () => {
      syncFilterButton();
      debouncedSearch.cancel();
      void liveSearch();
    };
  });
  $("#dict-clear-filters").onclick = () => {
    typeSelect.value = "";
    levelSelect.value = "";
    syncFilterButton();
    void liveSearch();
  };
  $("#dict-history-clear").onclick = () => {
    try {
      recent = clearHistory(localStorage, user.id);
      toast("Đã xóa lịch sử tra trên trình duyệt này.");
    } catch (error) {
      toast(error.message);
    }
    renderHistory();
  };
  bindLocalButtons(root);
  cleanup(() => {
    requestToken++;
    debouncedSearch.cancel();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  });

  renderHistory();
  renderSaved();
  const initial = new URLSearchParams(location.search).get("word");
  if (demo) {
    // ?demo=... : chạy luồng tìm để hiện trạng thái tương ứng.
    input.value = initial || "evidence";
    void liveSearch();
  } else if (initial) void submitSearch(initial);
  else renderWelcome();
}
