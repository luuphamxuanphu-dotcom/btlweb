import { mountVideoPractice } from "./video-practice.js";
import {
  $,
  $$,
  esc,
  heading,
  options,
  empty,
  toast,
  showModal,
  field,
  href,
  icon,
  progress as progressLine,
} from "../ui.js";
import {
  mountVideoPlayer,
  transcriptMarkup,
} from "../components/video-player.js?v=20261204-word-cue";
import { openVideoVocabulary } from "./video-vocabulary.js";
import { mountVideoWordCard } from "./video-word-card.js";
import { approximateWordIndex } from "../domain/video-word-timing.js";
import { mountTranscriptSearch } from "./video-transcript-search.js";
import {
  addWatchSample,
  gradeVideo,
  saveVideoProgress,
  youtubeVideoId,
} from "../domain/video.js";
import { formatVideoDuration } from "../domain/video-time.js";
export function videos({ api, user, cleanup }) {
  const root = $("#content");
  let practice;
  let wordCard;
  let player,
    lesson,
    watched = [],
    lastTime = null,
    lastWall = 0,
    pending = null,
    dirty = false,
    exercise,
    disposed = false,
    opening = 0;
  let channel = "";
  root.innerHTML =
    `<div id="video-library-view" class="video-library-view">` +
    heading(
      "Học qua video",
      "Nghe, chép chính tả, điền từ và nhại theo người bản ngữ — mỗi video cắt sẵn theo câu.",
      "",
      "Luyện nghe nói",
    ) +
    `<div id="video-resume"></div>
    <div class="toolbar video-filters"><input id="video-search" type="search" aria-label="Tìm video" placeholder="Tìm video…"><select id="video-level" aria-label="Cấp độ"><option value="">Mọi cấp độ</option>${options(["A2", "B1", "B2", "C1"])}</select><select id="video-topic" aria-label="Chủ đề"><option value="">Mọi chủ đề</option>${options(api.snapshot().topics.filter((t) => t.status === "active"))}</select><select id="video-scope" aria-label="Danh sách video"><option value="">Tất cả video</option><option value="saved">Đã lưu</option><option value="learning">Đang học</option></select><button class="btn" id="video-clear">Xóa bộ lọc</button></div>
    <div class="channel-pills" id="video-channels" role="group" aria-label="Lọc theo kênh"></div>
    <div class="video-section-head"><h2>Video của bạn</h2><span class="badge gray" id="video-count"></span></div>
    <div id="video-library" class="video-library"></div></div>
    <div id="video-study" class="video-study" hidden></div>`;
  const progress = () =>
    api
      .snapshot()
      .videoProgress.find(
        (p) => p.studentId === user.id && p.lessonId === lesson?.id,
      );
  const channelOf = (item) =>
    item.channelName ||
    (youtubeVideoId(item.sourceUrl) ? "YouTube" : "LinguaFlow");
  const percentOf = (item, p) =>
    Math.min(
      100,
      Math.round(
        ((p?.watchedSeconds?.length || 0) /
          Math.max(1, Math.floor(item.duration_sec))) *
          100,
      ),
    );
  function thumbMarkup(item) {
    const id = youtubeVideoId(item.sourceUrl);
    return `<div class="video-thumb">${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="270" onerror="this.hidden=true">` : ""}<span class="video-thumb-play" aria-hidden="true">${icon("play")}</span><span class="video-thumb-level">${esc(item.level)}</span><span class="video-thumb-time">${formatVideoDuration(item.duration_sec)}</span></div>`;
  }
  function renderChannels() {
    const labels = [
      ...new Set(
        api
          .snapshot()
          .videoLessons.filter((item) => item.status === "active")
          .map(channelOf),
      ),
    ];
    $("#video-channels").innerHTML =
      `<button type="button" class="channel-pill" data-channel="" aria-pressed="${channel === ""}">Tất cả</button>` +
      labels
        .map(
          (label) =>
            `<button type="button" class="channel-pill" data-channel="${esc(label)}" aria-pressed="${channel === label}">${esc(label)}</button>`,
        )
        .join("");
    $$("#video-channels .channel-pill", root).forEach(
      (button) =>
        (button.onclick = () => {
          channel = button.dataset.channel;
          renderChannels();
          list();
        }),
    );
  }
  function resumeLesson() {
    const db = api.snapshot();
    const rows = db.videoProgress
      .filter(
        (p) =>
          p.studentId === user.id &&
          p.status === "in_progress" &&
          (p.position > 0 || p.watchedSeconds?.length),
      )
      .sort((a, b) =>
        String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")),
      );
    for (const p of rows) {
      const found = db.videoLessons.find(
        (item) => item.id === p.lessonId && item.status === "active",
      );
      if (found) return { p, item: found };
    }
    return null;
  }
  function renderResume() {
    const host = $("#video-resume"),
      current = resumeLesson();
    if (!current) {
      host.innerHTML = "";
      return;
    }
    const percent = percentOf(current.item, current.p),
      topic = api
        .snapshot()
        .topics.find((t) => t.id === current.item.topicId)?.name,
      yt = youtubeVideoId(current.item.sourceUrl);
    host.innerHTML = `<section class="resume-card" aria-label="Video đang xem dở"><div class="resume-art">${yt ? `<img src="https://i.ytimg.com/vi/${yt}/hqdefault.jpg" alt="" loading="lazy" onerror="this.hidden=true">` : ""}<span class="resume-play" aria-hidden="true">${icon("play")}</span></div><div class="resume-body"><p class="eyebrow">Đang xem dở</p><h2>${esc(current.item.title)}</h2><p class="small">${esc(topic || "Video bài học")} · ${esc(current.item.level)} · ${current.item.segments.length} câu · đã xem ${percent}%</p>${progressLine(percent, "Tiến độ video đang học")}</div><button class="btn resume-cta" data-resume-open="${current.item.id}">Xem tiếp ${icon("arrow-right")}</button></section>`;
    $("[data-resume-open]", host).onclick = () =>
      open(Number(current.item.id));
  }
  function list() {
    const db = api.snapshot(),
      term = $("#video-search").value.trim().toLowerCase(),
      scope = $("#video-scope").value;
    const rows = db.videoLessons.filter(
      (item) =>
        item.status === "active" &&
        (!channel || channelOf(item) === channel) &&
        (!scope ||
          db.videoProgress.some(
            (p) =>
              p.studentId === user.id &&
              p.lessonId === item.id &&
              (scope === "saved"
                ? p.bookmarked
                : p.status === "in_progress" &&
                  (p.position > 0 || p.exercise)),
          )) &&
        (!$("#video-level").value || item.level === $("#video-level").value) &&
        (!$("#video-topic").value ||
          item.topicId === Number($("#video-topic").value)) &&
        `${item.title} ${item.description}`.toLowerCase().includes(term),
    );
    $("#video-count").textContent = `${rows.length} video`;
    $("#video-library").innerHTML = rows.length
      ? rows
          .map((item) => {
            const p = db.videoProgress.find(
                (row) =>
                  row.studentId === user.id && row.lessonId === item.id,
              ),
              percent = percentOf(item, p),
              topic = db.topics.find((t) => t.id === item.topicId)?.name;
            return `<article class="card video-tile">${thumbMarkup(item)}<div class="video-tile-body"><h2>${esc(item.title)}</h2><p class="video-tile-sub">${item.segments.length} câu · ${esc(topic || "Video bài học")} · <span class="video-tile-progress">${p?.status === "completed" ? "Đã hoàn thành" : `Đang xem ${percent}%`}</span></p><progress max="100" value="${percent}" aria-label="Tiến độ ${esc(item.title)}"></progress><div class="video-tile-actions"><button class="btn primary sm" data-open-video="${item.id}">${p?.status === "in_progress" ? "Học tiếp" : "Bắt đầu học"}</button><button class="btn sm" data-bookmark="${item.id}" aria-pressed="${Boolean(p?.bookmarked)}">${p?.bookmarked ? "Bỏ lưu" : "Lưu video"}</button></div></div></article>`;
          })
          .join("")
      : empty(
          "Chưa có video phù hợp",
          "Xóa bộ lọc hoặc chờ giảng viên công bố bài học.",
        );
    $$("[data-bookmark]", root).forEach(button => button.onclick = async () => {
      button.disabled = true;
      try {
        await api.transaction((db, put) => {
          const lessonId = Number(button.dataset.bookmark);
          const old = db.videoProgress.find(p => p.studentId === user.id && p.lessonId === lessonId);
          put("videoProgress", { ...old, studentId: user.id, lessonId,
            watchedSeconds: old?.watchedSeconds || [], position: old?.position || 0,
            status: old?.status || "saved", bookmarked: !old?.bookmarked });
        });
        list();
        renderResume();
      } catch (error) { toast(error.message); button.disabled = false; }
    });
    $$("[data-open-video]", root).forEach(
      (b) => (b.onclick = () => open(Number(b.dataset.openVideo))),
    );
  }
  function updateMeter() {
    if (!lesson || !$("#video-meter")) return;
    const percent = Math.min(
      100,
      Math.round(
        (watched.length / Math.max(1, Math.floor(lesson.duration_sec))) * 100,
      ),
    );
    $("#video-meter").textContent =
      `Đã xem ${percent}% · ${progress()?.status === "completed" ? "Hoàn thành" : "Xem ít nhất 80% và làm đúng toàn bộ bài tập để hoàn thành."}`;
    if ($("#video-meter-bar")) $("#video-meter-bar").value = percent;
  }
  async function save() {
    if (pending) return pending;
    if (!lesson || !dirty) return;
    const id = lesson.id,
      snapshot = [...watched],
      pos = player?.video.currentTime || 0,
      result = exercise;
    dirty = false;
    if ($("#video-save-state"))
      $("#video-save-state").textContent = "Đang lưu tiến độ…";
    pending = api
      .transaction((db, put) =>
        saveVideoProgress(db, put, {
          studentId: user.id,
          lessonId: id,
          watchedSeconds: snapshot,
          position: pos,
          exercise: result,
          day: new Date().toLocaleDateString("en-CA"),
        }),
      )
      .then(() => {
        if (!disposed) {
          $("#video-save-state").textContent = "Đã lưu tiến độ";
          updateMeter();
          list();
        }
      })
      .catch((error) => {
        dirty = true;
        if (!disposed)
          $("#video-save-state").textContent =
            `Chưa lưu: ${error.message} Bấm Lưu tiến độ để thử lại.`;
        throw error;
      })
      .finally(() => (pending = null));
    return pending;
  }
  async function open(id) {
    if (opening) return;
    opening = 1;
    try {
      if (dirty || pending) await save();
      practice?.dispose();
      wordCard?.dispose();
      player?.dispose();
      lesson = api
        .snapshot()
        .videoLessons.find((l) => l.id === id && l.status === "active");
      if (!lesson) throw Error("Video chưa công bố hoặc đã lưu trữ.");
      const old = progress();
      watched = [...(old?.watchedSeconds || [])];
      exercise = old?.exercise;
      lastTime = null;
      $("#video-study").innerHTML =
        `<section class="video-lesson"><div class="lesson-breadcrumb"><button class="back-link" type="button" id="video-back">← Thư viện video</button></div><div class="lesson-head"><div class="lesson-title"><h2 id="video-title" tabindex="-1">${esc(lesson.title)}</h2><p class="small muted">${esc(channelOf(lesson))} · ${esc(lesson.level)} · ${lesson.segments.length} câu · ${formatVideoDuration(lesson.duration_sec)}</p></div><a class="btn sm" href="${href("student-flashcard")}">Mở Cần ôn</a></div><div class="lesson-progress"><span id="video-meter" role="status"></span><progress id="video-meter-bar" max="100" value="0" aria-label="Tiến độ bài học"></progress></div><div class="video-layout"><div class="stack"><section class="card player-card"><div id="video-player"></div><p class="small muted player-credit">${esc(lesson.sourceCredit)}</p><div class="row"><button class="btn" id="save-video">Lưu tiến độ</button><span id="video-save-state" role="status">Tiến độ tự lưu định kỳ và khi tạm dừng.</span></div><section id="video-word-card" class="video-word-card" aria-label="Tra từ nhanh" hidden></section></section><section class="card"><h3>Từ đã lưu từ video</h3><div id="video-saved-words"></div></section></div><section class="card lesson-side"><div id="video-practice"></div><div class="video-transcript" id="video-transcript"><div class="transcript-head"><div class="row between"><h3>Transcript tương tác</h3><div class="row transcript-tools"><label class="inline-check"><input type="checkbox" id="video-autoscroll" checked> Tự cuộn</label><button type="button" class="btn sm" id="toggle-video-translation" aria-pressed="true">Ẩn bản dịch</button></div></div><div class="transcript-lookup"><label class="sr-only" for="video-lookup-text">Tra từ hoặc cụm từ</label><input id="video-lookup-text" maxlength="80" placeholder="Tra từ hoặc cụm từ, ví dụ: on time"><button type="button" class="btn sm" id="lookup-text">Tra cứu</button><button type="button" class="btn sm" id="lookup-selection">Tra cụm đã chọn</button></div><p class="small">Bôi đen cụm từ trong câu tiếng Anh, sau đó bấm Tra cụm đã chọn.</p></div><div class="video-transcript-search"><label for="video-transcript-search">Tìm trong transcript</label><input id="video-transcript-search" data-transcript-search type="search" maxlength="80" placeholder="Tìm câu tiếng Anh hoặc bản dịch"><button type="button" class="btn sm" data-search-previous aria-label="Câu khớp trước" disabled>← Trước</button><button type="button" class="btn sm" data-search-next aria-label="Câu khớp tiếp" disabled>Tiếp →</button><span class="small muted" data-search-status role="status"></span></div><p class="muted">Bấm mốc để nghe lại; bấm từ để xem nghĩa. Từ được tô theo nhịp ước lượng từ mốc câu.</p>${transcriptMarkup(lesson)}</div></section></div><section class="card mt"><h3>Hiểu điều vừa nghe</h3><p>Chọn đáp án để xem giải thích; dùng Làm lại nếu muốn luyện thêm.</p><form id="video-exercises">${lesson.questions.map((q) => `<fieldset><legend>${esc(q.question)}</legend>${q.type === "mcq" ? q.options.map((o, i) => `<label class="video-option"><input type="radio" name="q${q.id}" value="${i}" required> ${esc(o)}</label>`).join("") : `<label>Từ còn thiếu<input name="q${q.id}" required maxlength="160" autocomplete="off"></label>`}<div data-explain="${q.id}" aria-live="polite"></div></fieldset>`).join("")}<p id="video-exercise-error" class="error-note" role="alert"></p><button class="btn primary" type="submit">Chấm & lưu bài tập</button> <button class="btn" type="reset">Làm lại</button><p id="video-score" role="status"></p></form></section></section>`;
      $("#video-library-view").hidden = true;
      $("#video-study").hidden = false;
      $("#video-back").onclick = () => closeStudy();
      $("#video-title").focus({ preventScroll: true });
      player = mountVideoPlayer($("#video-player"), lesson, {
        position: old?.position || 0,
        onPause: () => save().catch(() => {}),
        onSample: (v) => {
          const now = performance.now();
          if (
            lastTime !== null &&
            !document.hidden &&
            !v.seeking &&
            !v.paused &&
            !v.ended
          )
            watched = addWatchSample(
              watched,
              lastTime,
              v.currentTime,
              (now - lastWall) / 1000,
              v.playbackRate,
              true,
            );
          if (lastTime !== v.currentTime) {
            dirty = true;
          }
          lastTime = v.seeking || v.paused || v.ended ? null : v.currentTime;
          lastWall = now;
          updateMeter();
        },
      });
      wordCard = mountVideoWordCard($("#video-word-card"), {
        api, user, lessonId: lesson.id, onSaved: savedWords,
      });
      mountTranscriptSearch($("#video-transcript"), lesson, player);
      practice = mountVideoPractice($("#video-practice"), {
        api, user, lesson, player, transcript: $("#video-transcript")
      });
      let lastCue = -1;
      $("#video-player").addEventListener("videocue", e => {
        if (e.detail !== lastCue && e.detail >= 0 && $("#video-autoscroll").checked) {
          const cue = $("[data-cue='" + e.detail + "']", root);
          const container = cue.closest(".video-transcript");
          container.scrollTop += cue.getBoundingClientRect().top - container.getBoundingClientRect().top - 90;
        }
        lastCue = e.detail;
      });
      let speakingWord;
      $("#video-player").addEventListener("videocue", (e) => {
        $$("[data-cue]", root).forEach((el) => {
          el.classList.toggle("current", Number(el.dataset.cue) === e.detail);
          el.setAttribute(
            "aria-current",
            Number(el.dataset.cue) === e.detail ? "true" : "false",
          );
        });
        const segment = lesson.segments[e.detail];
        const wordIndex = approximateWordIndex(segment, player.video.currentTime);
        const nextWord = wordIndex < 0 ? null :
          $( `[data-cue='${e.detail}'] [data-word-index='${wordIndex}']`, root);
        if (speakingWord !== nextWord) {
          speakingWord?.classList.remove("speaking-word");
          nextWord?.classList.add("speaking-word");
          speakingWord = nextWord;
        }
      });
      $$("[data-seek]", root).forEach(
        (b) => (b.onclick = () => player.seek(Number(b.dataset.seek))),
      );
      $$("[data-video-word]", root).forEach(
        (b) => (b.onclick = () => {
          try { wordCard.open(b.dataset.videoWord); }
          catch (error) { toast(error.message); }
        }),
      );
      $("#lookup-text").onclick = () => lookup($("#video-lookup-text").value);
      $("#lookup-selection").onmousedown = event => event.preventDefault();
      $("#lookup-selection").onclick = () => {
        const selection = window.getSelection();
        const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
        const cue = selection?.anchorNode?.parentElement?.closest("[data-cue]");
        const english = cue?.querySelector("p");
        if (!range || !english?.contains(range.startContainer) || !english.contains(range.endContainer)) {
          toast("Chọn một cụm trong cùng câu tiếng Anh.");
          return;
        }
        lookup(selection.toString());
      };
      $("#toggle-video-translation").onclick = (e) => {
        const visible = e.currentTarget.getAttribute("aria-pressed") !== "true";
        e.currentTarget.setAttribute("aria-pressed", visible);
        e.currentTarget.textContent = visible ? "Ẩn bản dịch" : "Hiện bản dịch";
        $$("[data-translation]", root).forEach((p) => (p.hidden = !visible));
      };
      $("#save-video").onclick = () => save().catch((e) => toast(e.message));
      const answers = () =>
        Object.fromEntries(
          lesson.questions.map((q) => [
            q.id,
            new FormData($("#video-exercises")).get(`q${q.id}`) ?? "",
          ]),
        );
      function feedback(q) {
        const answer = answers()[q.id];
        const correct =
          q.type === "mcq"
            ? Number(answer) === q.answer
            : String(answer).trim().toLowerCase() === q.answer.toLowerCase();
        $(`[data-explain="${q.id}"]`, root).innerHTML =
          `<p class="${correct ? "correct" : "incorrect"}">${correct ? "Đúng" : "Chưa đúng"} · Đáp án: ${esc(q.type === "mcq" ? q.options[q.answer] : q.answer)}<br>${esc(q.explain)}</p>`;
      }
      $("#video-exercises").onchange = (e) => {
        const q = lesson.questions.find((q) => `q${q.id}` === e.target.name);
        if (q && e.target.value.trim()) feedback(q);
      };
      $("#video-exercises").onreset = () => {
        $$("[data-explain]", root).forEach((el) => (el.innerHTML = ""));
        $("#video-score").textContent = "";
        $("#video-exercise-error").textContent = "";
      };
      $("#video-exercises").onsubmit = async (e) => {
        e.preventDefault();
        const button = $("[type=submit]", e.currentTarget);
        button.disabled = true;
        try {
          const all = answers();
          exercise = { ...gradeVideo(lesson, all), answers: all };
          lesson.questions.forEach(feedback);
          dirty = true;
          await save();
          // If another autosave was in flight, flush this new exercise in a second transaction.
          if (dirty) await save();
          $("#video-score").textContent =
            `Đúng ${exercise.correct}/${exercise.total} · Kết quả đã lưu.`;
        } catch (error) {
          $("#video-exercise-error").textContent = error.message;
        } finally {
          button.disabled = false;
        }
      };
      if (exercise?.answers) {
        for (const q of lesson.questions) {
          const val = exercise.answers[q.id];
          const input =
            q.type === "mcq"
              ? $(`[name="q${q.id}"][value="${Number(val)}"]`)
              : $(`[name="q${q.id}"]`);
          if (input) {
            q.type === "mcq" ? (input.checked = true) : (input.value = val);
            feedback(q);
          }
        }
        $("#video-score").textContent =
          `Kết quả đã lưu: ${exercise.correct}/${exercise.total}`;
      }
      savedWords();
      updateMeter();
    } catch (e) {
      toast(e.message);
    } finally {
      opening = 0;
    }
  }
  async function closeStudy() {
    try {
      if (dirty || pending) await save();
    } catch {
      // Lỗi lưu đã hiện ở #video-save-state; vẫn cho quay lại thư viện.
    }
    practice?.dispose();
    wordCard?.dispose();
    player?.dispose();
    practice = wordCard = player = undefined;
    lesson = undefined;
    dirty = false;
    lastTime = null;
    $("#video-study").innerHTML = "";
    $("#video-study").hidden = true;
    $("#video-library-view").hidden = false;
    renderResume();
    list();
    $("#video-search")?.focus();
  }
  function savedWords() {
    const db = api.snapshot(),
      rows = db.personalWords.filter(
        (w) => w.studentId === user.id && w.sourceVideoId === lesson.id,
      );
    $("#video-saved-words").innerHTML = rows.length
      ? rows
          .map(
            (w) => `<p><strong>${esc(w.word)}</strong> · ${esc(w.meaning)}</p>`,
          )
          .join("")
      : '<p class="muted">Chưa có từ. Tra một từ trong transcript để bắt đầu.</p>';
  }
  function lookup(word) {
    try {
      openVideoVocabulary({ word, api, user, lessonId: lesson.id, onSaved: savedWords });
    } catch (error) { toast(error.message); }
  }
  $("#video-search").oninput = list;
  $("#video-level").onchange = list;
  $("#video-topic").onchange = list;
  $("#video-scope").onchange = list;
  $("#video-clear").onclick = () => {
    $("#video-search").value = "";
    $("#video-level").value = "";
    $("#video-topic").value = "";
    $("#video-scope").value = "";
    channel = "";
    renderChannels();
    list();
  };
  const timer = setInterval(() => {
    if (dirty && !pending) save().catch(() => {});
  }, 5000);
  const visibility = () => {
    lastTime = null;
    if (document.hidden) save().catch(() => {});
  };
  document.addEventListener("visibilitychange", visibility);
  cleanup(() => {
    disposed = true;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", visibility);
    save().catch(() => {});
    practice?.dispose();
    wordCard?.dispose();
    player?.dispose();
  });
  renderChannels();
  renderResume();
  list();
  const requested = Number(new URLSearchParams(location.search).get("lesson"));
  if (requested) open(requested);
}
