import {
  $,
  $$,
  esc,
  heading,
  toast,
  empty,
  icon,
  busy,
  progress,
  demoState,
} from "../ui.js";
import { createSentenceRecorder } from "../domain/sentence-recorder.js";
import { normalizeType } from "../domain/dictionary-search.js";
import {
  SELF_CHECKS,
  MAX_ATTEMPT_MS,
  PASS_SCORE,
  practiceItems,
  syllablesFromIpa,
  pronunciationTips,
  sentenceTip,
  scoreAttempt,
  bestScores,
  completion,
} from "../domain/pronunciation-coach.js";

const TYPES = {
  noun: "Danh từ",
  verb: "Động từ",
  adj: "Tính từ",
  adv: "Trạng từ",
  phrase: "Cụm từ",
};
const LEVELS = ["A2", "B1", "B2", "C1"];
// 8 từ có file âm thanh mô phỏng trong assets/audio, dùng khi trình duyệt không có giọng đọc.
const AUDIO_WORDS = [
  "routine",
  "deadline",
  "destination",
  "collaborate",
  "sustainable",
  "hypothesis",
  "curious",
  "habit",
];

/** Trang Luyện phát âm (S-pronunciation).
 * Luồng mỗi câu: Nghe mẫu -> Ghi âm (micro thật) hoặc Luyện đọc không micro (đếm giờ)
 * -> nghe lại, tự đánh dấu 3 tiêu chí -> Chấm (mô phỏng) -> lưu điểm cao nhất vào progressLogs.
 * Thẻ "Đã luyện" khi mọi câu đạt từ PASS_SCORE điểm, hoặc khi người học tự đánh dấu. */
export function pronunciation({ api, user, cleanup }) {
  const root = $("#content");
  const demo = demoState();
  let words = [];
  let selected = null;
  let activeKey = "word";
  let recorder = null;
  let reading = null; // bộ đếm giờ của chế độ không micro
  let attempt = null; // { source: "mic" | "simulated", durationMs }
  let result = null; // kết quả chấm của lượt gần nhất
  let audioEl = null;
  let doneIds = new Set();

  root.innerHTML =
    heading(
      "Phát âm rõ từng từ",
      "Nghe mẫu, đọc theo, tự nghe lại rồi chấm mức hoàn thành từng câu. Điểm là mô phỏng, không phải chấm phát âm tự động.",
      `<span class="badge gray" id="pronounce-count">Đang tải…</span>`,
      "Luyện phát âm",
    ) + `<div id="pronounce-body"></div>`;

  /* ---------- Nạp dữ liệu và bốn trạng thái của trang ---------- */

  function loadingState() {
    $("#pronounce-body").innerHTML = `<div class="study-layout pronounce-layout" aria-busy="true">
      <section class="card study-side"><div class="dict-skeleton" aria-hidden="true"><i></i><i></i><i></i><i></i></div></section>
      <section class="card pronounce-studio"><div class="dict-loading" role="status"><span class="dict-spinner" aria-hidden="true"></span><span>Đang tải danh sách từ và câu mẫu…</span></div></section>
    </div>`;
  }

  function pageError(message) {
    $("#pronounce-count").textContent = "Lỗi tải";
    $("#pronounce-body").innerHTML = `<section class="card dict-error" role="alert">
      <div class="empty-symbol is-error">${icon("alert")}</div>
      <h2>Không tải được bài luyện phát âm</h2>
      <p>${esc(message)}</p>
      <button type="button" class="btn primary" data-retry>Thử lại</button>
    </section>`;
    $("[data-retry]").onclick = () => void load();
  }

  async function load() {
    loadingState();
    try {
      if (demo === "error") throw new Error("Lỗi dữ liệu mô phỏng (?demo=error).");
      if (demo === "loading") await new Promise(() => {});
      const list = demo === "empty" ? [] : await api.list("flashcards");
      if (!Array.isArray(list))
        throw new Error("Dữ liệu thẻ từ không đúng định dạng. Hãy khôi phục dữ liệu mẫu.");
      // Chỉ luyện thẻ đang hoạt động và có IPA; thẻ thiếu IPA bị bỏ qua có thông báo.
      const active = list.filter((card) => (card.publicationStatus || "active") === "active");
      words = active
        .filter((card) => card?.word && card.phonetic)
        .sort((a, b) => a.level.localeCompare(b.level) || a.word.localeCompare(b.word));
      const missing = active.length - words.length;
      refreshDone();
      $("#pronounce-count").textContent = `${words.length} từ có IPA`;
      if (!words.length) {
        $("#pronounce-body").innerHTML = `<section class="card">${empty(
          "Chưa có từ để luyện phát âm",
          "Giảng viên chưa công bố thẻ từ có IPA. Khi có thẻ mới, danh sách sẽ hiện ở đây.",
        )}</section>`;
        return;
      }
      selected = words[0];
      renderLayout(missing);
    } catch (error) {
      pageError(error.message);
    }
  }

  function refreshDone() {
    doneIds = new Set(
      (api.snapshot().progressLogs || [])
        .filter(
          (log) =>
            log.studentId === user.id &&
            log.kind === "pronunciation" &&
            log.status === "completed",
        )
        .map((log) => log.resourceId),
    );
  }

  function renderLayout(missing) {
    $("#pronounce-body").innerHTML = `<div class="study-layout pronounce-layout">
      <section class="card study-side">
        <div class="card-head"><h2>Chọn từ để luyện</h2><span class="small muted" id="pronounce-done"></span></div>
        <div class="study-filters">
          <label class="sr-only" for="pronounce-search">Tìm từ</label>
          <input id="pronounce-search" type="search" placeholder="Tìm từ hoặc nghĩa…" autocomplete="off">
          <div class="row">
            <label class="sr-only" for="pronounce-level">Cấp độ</label>
            <select id="pronounce-level"><option value="">Mọi cấp độ</option>${LEVELS.map((level) => `<option value="${level}">${level}</option>`).join("")}</select>
            <label class="sr-only" for="pronounce-type">Từ loại</label>
            <select id="pronounce-type"><option value="">Mọi từ loại</option>${Object.entries(TYPES).map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}</select>
          </div>
        </div>
        ${missing > 0 ? `<p class="small muted">Bỏ qua ${missing} thẻ chưa có IPA.</p>` : ""}
        <div class="study-list" id="pronounce-list"></div>
      </section>
      <section class="card pronounce-studio" id="pronounce-studio" aria-live="polite"></section>
    </div>`;
    $("#pronounce-search").oninput = renderList;
    $("#pronounce-level").onchange = onFilterChange;
    $("#pronounce-type").onchange = onFilterChange;
    updateDone();
    renderList();
    renderStudio();
  }

  /* ---------- Danh sách từ ---------- */

  function visibleWords() {
    const query = $("#pronounce-search").value.trim().toLowerCase();
    const level = $("#pronounce-level").value;
    const type = $("#pronounce-type").value;
    return words.filter(
      (card) =>
        (!level || card.level === level) &&
        (!type || normalizeType(card.type) === type) &&
        (!query ||
          card.word.toLowerCase().includes(query) ||
          (card.meaning_vi || "").toLowerCase().includes(query)),
    );
  }

  function wordProgress(card) {
    const items = practiceItems(card);
    return completion(items, bestScores(api.snapshot().progressLogs, user.id, card.id));
  }

  function renderList() {
    const rows = visibleWords();
    $("#pronounce-list").innerHTML = rows.length
      ? rows
          .map((card) => {
            const state = wordProgress(card);
            return `<button type="button" class="study-item ${selected?.id === card.id ? "active" : ""}" data-word="${card.id}" aria-pressed="${selected?.id === card.id}">
              <span class="study-letter">${esc(card.word[0].toUpperCase())}</span>
              <span class="study-item-main"><strong>${esc(card.word)}</strong><small>${esc(card.phonetic)} · ${esc(TYPES[normalizeType(card.type)] || card.type)}</small></span>
              <span class="study-item-tail"><span class="badge gray">${esc(card.level)}</span>${doneIds.has(card.id) ? `<span class="study-done" title="Đã luyện">${icon("checks")}</span>` : state.passed ? `<span class="small muted" title="Số câu đạt">${state.passed}/${state.total}</span>` : ""}</span>
            </button>`;
          })
          .join("")
      : empty("Không có từ phù hợp", "Thử bỏ bộ lọc hoặc tìm bằng nghĩa tiếng Việt.");
    $$("[data-word]", $("#pronounce-list")).forEach((button) => {
      button.onclick = () => {
        selected = words.find((card) => card.id === Number(button.dataset.word));
        activeKey = "word";
        renderList();
        renderStudio();
      };
    });
  }

  function onFilterChange() {
    const rows = visibleWords();
    if (selected && !rows.some((card) => card.id === selected.id)) {
      selected = rows[0] || null;
      activeKey = "word";
      renderStudio();
    }
    renderList();
  }

  function updateDone() {
    $("#pronounce-done").textContent = `${words.filter((card) => doneIds.has(card.id)).length}/${words.length} đã luyện`;
  }

  /* ---------- Nghe mẫu: Web Speech API, dự phòng bằng file âm thanh ---------- */

  function stopModel() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (audioEl) {
      audioEl.pause();
      audioEl = null;
    }
  }

  function playFallback(text) {
    const word = text.trim().toLowerCase();
    if (!AUDIO_WORDS.includes(word)) return false;
    audioEl = new Audio(new URL(`../../assets/audio/word-${word}.wav`, import.meta.url).href);
    audioEl.play().catch(() => toast("Không phát được file âm thanh mẫu."));
    return true;
  }

  function playModel(text, rate = 0.9) {
    stopModel();
    if (!("speechSynthesis" in window)) {
      if (!playFallback(text))
        toast("Trình duyệt chưa hỗ trợ giọng đọc. Hãy đọc theo IPA và mẹo phát âm.");
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    utterance.rate = rate;
    utterance.onerror = (event) => {
      if (event.error === "canceled" || event.error === "interrupted") return;
      if (!playFallback(text))
        toast("Không phát được giọng đọc. Hãy kiểm tra giọng tiếng Anh của thiết bị.");
    };
    speechSynthesis.speak(utterance);
  }

  /* ---------- Khu luyện ---------- */

  function disposePractice() {
    recorder?.dispose();
    recorder = null;
    if (reading) clearInterval(reading.timer);
    reading = null;
    attempt = null;
    result = null;
  }

  function ipaChips(ipa) {
    const syllables = syllablesFromIpa(ipa);
    return syllables.length
      ? `<span class="ipa-syllables" aria-label="Âm tiết: ${esc(syllables.map((s) => s.text).join(", "))}">${syllables
          .map(
            (s) => `<span class="ipa-syl ${s.stress ? `is-${s.stress}` : ""}" ${s.stress === "primary" ? 'title="Trọng âm chính"' : s.stress === "secondary" ? 'title="Trọng âm phụ"' : ""}>${esc(s.text)}</span>`,
          )
          .join("")}</span>`
      : "";
  }

  function renderStudio() {
    disposePractice();
    stopModel();
    const host = $("#pronounce-studio");
    if (!selected) {
      host.innerHTML = empty("Chọn một từ", "Danh sách bên trái có các từ theo cấp độ.");
      return;
    }
    const card = selected;
    const items = practiceItems(card);
    const best = bestScores(api.snapshot().progressLogs, user.id, card.id);
    const state = completion(items, best);
    const tips = pronunciationTips(card.phonetic);
    if (!items.some((item) => item.key === activeKey)) activeKey = items[0].key;

    host.innerHTML = `<div class="studio-hero">
        <div class="row between studio-topline"><span class="studio-kicker">Từ đang luyện</span><span class="badge">${esc(card.level)} · ${esc(TYPES[normalizeType(card.type)] || card.type)}</span></div>
        <h2 class="studio-word" lang="en">${esc(card.word)}</h2>
        <p class="studio-ipa">${esc(card.phonetic)} <span>· ${esc(card.phonetic_variant || "en-GB")}</span></p>
        ${ipaChips(card.phonetic)}
        <p class="studio-meaning">${esc(card.meaning_vi)}</p>
        <div class="row studio-speak">
          <button type="button" class="btn sm" data-say="${esc(card.word)}">${icon("volume")} Nghe từ</button>
          <button type="button" class="btn sm" data-say="${esc(card.word)}" data-rate="0.6">Nghe chậm</button>
          <button type="button" class="btn sm ghost" data-toggle="tips-panel" aria-expanded="false" aria-controls="tips-panel">${icon("sparkles")} Mẹo phát âm</button>
        </div>
        <div class="disclosure" id="tips-panel" hidden>
          ${tips.length ? `<ul class="tip-list">${tips.map((t) => `<li><strong>${esc(t.sound)}</strong><span>${esc(t.tip)}</span></li>`).join("")}</ul>` : `<p class="small muted">Chưa có mẹo cho IPA này.</p>`}
          ${card.common_mistake ? `<p class="note">Dễ nhầm: ${esc(card.common_mistake)}</p>` : ""}
          <p class="small muted">Mẹo tham khảo cho người học Việt Nam, tạo theo ký hiệu IPA của từ.</p>
        </div>
      </div>
      <div class="pronounce-progress">
        <div class="row between"><h3>Mức hoàn thành</h3><span class="small" id="completion-text">${state.passed}/${state.total} mục đạt</span></div>
        ${progress(state.percent, `Mức hoàn thành phát âm của ${card.word}`)}
      </div>
      <ol class="practice-items" aria-label="Các mục luyện">${items
        .map((item) => {
          const score = best[item.key];
          const status =
            score === undefined
              ? `<span class="badge gray">Chưa chấm</span>`
              : `<span class="badge ${score >= PASS_SCORE ? "green" : "amber"}">${score} điểm</span>`;
          return `<li class="practice-item ${item.key === activeKey ? "active" : ""}">
            <div class="practice-text">
              <span class="small muted">${item.kind === "word" ? "Từ" : "Câu"}</span>
              <p lang="en">${esc(item.text)}</p>
              <p class="small muted">${esc(item.kind === "word" ? item.ipa : item.vi)}</p>
            </div>
            <div class="practice-actions">
              ${status}
              <button type="button" class="btn sm" data-say="${esc(item.text)}" aria-label="Nghe mẫu: ${esc(item.text)}">${icon("volume")}</button>
              <button type="button" class="btn sm ${item.key === activeKey ? "primary" : ""}" data-practice="${item.key}" aria-pressed="${item.key === activeKey}">${item.key === activeKey ? "Đang luyện" : "Luyện"}</button>
            </div>
          </li>`;
        })
        .join("")}</ol>
      <div class="studio-practice" id="practice-panel"></div>
      <div class="studio-mark">
        <p class="small muted">${doneIds.has(card.id) ? "Thẻ này đã được ghi nhận là đã luyện." : "Thẻ tự hoàn thành khi mọi mục đạt từ 50 điểm. Không ghi âm được? Bạn vẫn có thể tự đánh dấu sau khi đọc theo mẫu."}</p>
        <button type="button" class="btn soft" data-mark ${doneIds.has(card.id) ? "disabled" : ""}>${doneIds.has(card.id) ? "Đã luyện hôm nay" : "Đánh dấu đã luyện"}</button>
      </div>`;

    $$("[data-say]", host).forEach((button) => {
      button.onclick = () => playModel(button.dataset.say, Number(button.dataset.rate) || 0.9);
    });
    bindDisclosure(host);
    $$("[data-practice]", host).forEach((button) => {
      button.onclick = () => {
        activeKey = button.dataset.practice;
        renderStudio();
        $("#practice-panel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
    });
    $("[data-mark]", host).onclick = (event) =>
      busy(event.currentTarget, async () => {
        await saveLog(card, {}, true);
        toast("Đã ghi nhận lượt tự luyện phát âm.");
      });
    renderPractice(card, items.find((item) => item.key === activeKey), items);
  }

  // Progressive disclosure: nút có aria-expanded điều khiển vùng ẩn tương ứng.
  function bindDisclosure(scope) {
    $$("[data-toggle]", scope).forEach((button) => {
      const panel = $(`#${button.dataset.toggle}`, scope);
      button.onclick = () => {
        const open = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
      };
    });
  }

  function renderPractice(card, item, items) {
    const panel = $("#practice-panel");
    panel.innerHTML = `<div class="studio-practice-head"><div><h3>Đang luyện</h3><p lang="en" class="practice-target">${esc(item.text)}</p></div>
        <button type="button" class="btn sm" data-say="${esc(item.text)}" data-rate="0.7">${icon("headphones")} Nghe chậm</button></div>
      ${item.kind === "sentence" ? `<p class="small muted">${esc(sentenceTip(item.text))}</p>` : ""}
      <div class="mic-stage">
        <div class="mic-orb" data-mic-orb>${icon("mic")}</div>
        <div class="wave-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <strong data-recorder-state role="status">Sẵn sàng</strong>
        <p class="small muted">Ghi âm tối đa 30 giây, chỉ giữ tạm trong trang, không gửi lên máy chủ. Không có micro: chọn Luyện đọc không micro, đọc to rồi bấm Dừng.</p>
        <audio data-recording controls hidden aria-label="Nghe lại bản thu của bạn"></audio>
      </div>
      <div class="row studio-actions">
        <button type="button" class="btn primary" data-record>${icon("mic")} Ghi âm</button>
        <button type="button" class="btn" data-simulate>${icon("clock")} Luyện đọc không micro</button>
        <button type="button" class="btn" data-stop disabled>Dừng</button>
        <button type="button" class="btn ghost" data-reset disabled>Xóa lượt đọc</button>
      </div>
      <fieldset class="self-check" data-self-check disabled>
        <legend>Nghe lại và tự kiểm</legend>
        ${SELF_CHECKS.map((check) => `<label class="check-row"><input type="checkbox" name="${check.key}"> ${esc(check.label)}</label>`).join("")}
      </fieldset>
      <div class="row studio-score-row">
        <button type="button" class="btn primary" data-score disabled>Chấm mục này</button>
        <span class="small muted" data-score-hint>Đọc một lượt trước khi chấm.</span>
      </div>
      <div data-result aria-live="polite"></div>`;

    const audio = $("[data-recording]", panel);
    const stateEl = $("[data-recorder-state]", panel);
    const orb = $("[data-mic-orb]", panel);
    const labels = {
      idle: "Sẵn sàng",
      requesting: "Đang xin quyền microphone…",
      recording: "Đang ghi âm — đọc to câu mẫu",
      stopping: "Đang hoàn tất bản thu…",
      ready: "Đã ghi xong — nghe lại rồi tự kiểm",
      error: "Không ghi âm được",
    };
    const seconds = (ms) => Math.min(30, Math.floor(ms / 1000));

    function setAttempt(next) {
      attempt = next;
      result = null;
      $("[data-result]", panel).innerHTML = "";
      $("[data-self-check]", panel).disabled = !attempt;
      $("[data-score]", panel).disabled = !attempt;
      $("[data-score-hint]", panel).textContent = attempt
        ? `Lượt đọc ${(attempt.durationMs / 1000).toFixed(1).replace(".", ",")} giây (${attempt.source === "mic" ? "ghi âm" : "không micro"}).`
        : "Đọc một lượt trước khi chấm.";
      $("[data-reset]", panel).disabled = !attempt;
    }

    function setBusyButtons(busyNow) {
      $("[data-record]", panel).disabled = busyNow;
      $("[data-simulate]", panel).disabled = busyNow;
      $("[data-stop]", panel).disabled = !busyNow;
    }

    // Vẽ lại khi bộ ghi âm đổi trạng thái (requesting/recording/ready/error...).
    function draw(snapshot) {
      if (!stateEl.isConnected || reading) return;
      const busyState = ["requesting", "recording", "stopping"].includes(snapshot.state);
      stateEl.textContent = `${labels[snapshot.state] || "Sẵn sàng"} · ${seconds(snapshot.elapsedMs)}/30 giây${snapshot.error ? ` · ${snapshot.error.message}` : ""}`;
      stateEl.classList.toggle("is-error", snapshot.state === "error");
      orb.classList.toggle("is-recording", snapshot.state === "recording");
      setBusyButtons(busyState);
      $("[data-stop]", panel).disabled = !["requesting", "recording"].includes(snapshot.state);
      audio.hidden = busyState || !snapshot.url;
      if (snapshot.url && audio.getAttribute("src") !== snapshot.url) {
        audio.pause();
        audio.src = snapshot.url;
      } else if (!snapshot.url && audio.hasAttribute("src")) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
      }
      if (snapshot.state === "ready" && snapshot.url && attempt?.url !== snapshot.url)
        setAttempt({ source: "mic", durationMs: snapshot.elapsedMs, url: snapshot.url });
      if (snapshot.state === "error")
        $("[data-score-hint]", panel).textContent =
          "Có thể chọn Luyện đọc không micro để tiếp tục.";
    }

    const instance = createSentenceRecorder({ onChange: draw });
    recorder = instance;

    $$("[data-say]", panel).forEach((button) => {
      button.onclick = () => playModel(button.dataset.say, Number(button.dataset.rate) || 0.9);
    });
    $("[data-record]", panel).onclick = () => {
      if (["requesting", "recording", "stopping"].includes(instance.getState().state)) return;
      stopModel();
      audio.pause();
      setAttempt(null);
      void instance.start();
    };
    // Chế độ không micro: chỉ đo thời gian người học đọc to (luyện đọc mô phỏng).
    $("[data-simulate]", panel).onclick = () => {
      stopModel();
      audio.pause();
      instance.reset();
      audio.hidden = true;
      setAttempt(null);
      const startedAt = performance.now();
      reading = {
        startedAt,
        timer: setInterval(() => {
          const elapsed = performance.now() - startedAt;
          stateEl.textContent = `Đang luyện đọc không micro · ${seconds(elapsed)}/30 giây`;
          if (elapsed >= MAX_ATTEMPT_MS) finishReading();
        }, 200),
      };
      orb.classList.add("is-recording");
      stateEl.classList.remove("is-error");
      stateEl.textContent = "Đang luyện đọc không micro · 0/30 giây — đọc to rồi bấm Dừng";
      setBusyButtons(true);
    };
    function finishReading() {
      if (!reading) return;
      clearInterval(reading.timer);
      const durationMs = Math.min(MAX_ATTEMPT_MS, Math.round(performance.now() - reading.startedAt));
      reading = null;
      orb.classList.remove("is-recording");
      setBusyButtons(false);
      stateEl.textContent = "Đã đọc xong — tự kiểm theo 3 tiêu chí rồi chấm";
      setAttempt({ source: "simulated", durationMs });
    }
    $("[data-stop]", panel).onclick = () => {
      if (reading) finishReading();
      else void instance.stop();
    };
    $("[data-reset]", panel).onclick = () => {
      audio.pause();
      instance.reset();
      stateEl.textContent = labels.idle;
      setAttempt(null);
    };
    audio.onplay = () => {
      if (["requesting", "recording", "stopping"].includes(instance.getState().state)) audio.pause();
    };
    $("[data-score]", panel).onclick = (event) =>
      busy(event.currentTarget, async () => {
        const checks = Object.fromEntries(
          SELF_CHECKS.map((check) => [check.key, $(`[name="${check.key}"]`, panel).checked]),
        );
        try {
          result = scoreAttempt({ text: item.text, durationMs: attempt?.durationMs, checks });
        } catch (error) {
          renderResultError(error.message);
          return;
        }
        renderResult(card, item, items);
        await saveLog(card, { [item.key]: result.score });
      });
  }

  function renderResultError(message) {
    $("[data-result]").innerHTML = `<p class="error-note" role="alert">${esc(message)}</p>`;
  }

  function renderResult(card, item, items) {
    const host = $("[data-result]");
    const next = items[items.findIndex((row) => row.key === item.key) + 1];
    host.innerHTML = `<div class="score-card is-${result.level}">
      <div class="score-main"><span class="score-number">${result.score}</span><span class="score-max">/100</span></div>
      <div class="score-text"><strong>${esc(result.label)}</strong><p class="small muted">Đánh giá mô phỏng: độ dài lượt đọc và phần tự kiểm của bạn. Không đo độ chuẩn âm.</p></div>
      <div class="row score-actions">
        <button type="button" class="btn sm ghost" data-toggle="score-why" aria-expanded="false" aria-controls="score-why">Vì sao có điểm này?</button>
        ${next ? `<button type="button" class="btn sm primary" data-next="${next.key}">Luyện mục tiếp theo</button>` : ""}
      </div>
      <div class="disclosure" id="score-why" hidden>
        <table class="score-table"><caption class="sr-only">Chi tiết điểm</caption><tbody>${result.breakdown
          .map((row) => `<tr><th scope="row">${esc(row.name)}<span class="small muted">${esc(row.note)}</span></th><td>${row.points}/${row.max}</td></tr>`)
          .join("")}</tbody></table>
      </div>
    </div>`;
    bindDisclosure(host);
    const nextButton = $("[data-next]", host);
    if (nextButton)
      nextButton.onclick = () => {
        activeKey = nextButton.dataset.next;
        renderStudio();
      };
  }

  /* ---------- Lưu tiến độ ---------- */

  // Một bản ghi progressLogs mỗi thẻ mỗi ngày; sentenceScores giữ điểm cao nhất của từng mục.
  async function saveLog(card, scores, markManually = false) {
    const items = practiceItems(card);
    const date = new Date().toLocaleDateString("en-CA");
    await api.transaction((currentDb, put) => {
      const today = currentDb.progressLogs.find(
        (log) =>
          log.studentId === user.id &&
          log.kind === "pronunciation" &&
          log.resourceId === card.id &&
          log.date === date,
      );
      const merged = { ...(today?.sentenceScores || {}) };
      for (const [key, value] of Object.entries(scores))
        merged[key] = Math.max(merged[key] ?? 0, value);
      const allBest = bestScores(
        [
          ...currentDb.progressLogs.filter((log) => log !== today),
          { studentId: user.id, kind: "pronunciation", resourceId: card.id, sentenceScores: merged },
        ],
        user.id,
        card.id,
      );
      const finished =
        markManually || completion(items, allBest).done || today?.status === "completed";
      put("progressLogs", {
        ...(today || {}),
        studentId: user.id,
        kind: "pronunciation",
        resourceId: card.id,
        minutes: today?.minutes || 1,
        date,
        sentenceScores: merged,
        status: finished ? "completed" : "in-progress",
      });
    });
    const wasDone = doneIds.has(card.id);
    refreshDone();
    updateDone();
    renderList();
    if (markManually) {
      renderStudio();
      return;
    }
    // Chỉ cập nhật huy hiệu điểm và thanh hoàn thành để kết quả vừa chấm vẫn hiển thị.
    refreshProgressOnly(card, items);
    if (!wasDone && doneIds.has(card.id)) {
      toast(`Hoàn thành “${card.word}”: mọi mục đã đạt.`);
      const mark = $("[data-mark]");
      mark.disabled = true;
      mark.textContent = "Đã luyện hôm nay";
    }
  }

  function refreshProgressOnly(card, items) {
    const best = bestScores(api.snapshot().progressLogs, user.id, card.id);
    const state = completion(items, best);
    const text = $("#completion-text");
    if (text) text.textContent = `${state.passed}/${state.total} mục đạt`;
    const bar = $(".pronounce-progress .progress");
    if (bar) {
      bar.setAttribute("aria-valuenow", String(state.percent));
      $("span", bar).style.width = `${state.percent}%`;
    }
    $$(".practice-item").forEach((row, index) => {
      const score = best[items[index].key];
      const badge = $(".practice-actions .badge", row);
      if (badge && score !== undefined) {
        badge.className = `badge ${score >= PASS_SCORE ? "green" : "amber"}`;
        badge.textContent = `${score} điểm`;
      }
    });
  }

  cleanup(() => {
    stopModel();
    disposePractice();
  });
  void load();
}
