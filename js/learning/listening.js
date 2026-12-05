import {
  $,
  $$,
  esc,
  heading,
  options,
  empty,
  toast,
  busy,
  showModal,
  field,
} from "../ui.js";
import { gapInputs } from "../components/learning-views.js";
import { compareDictation, words, normalize } from "../domain/assessment.js";
import { lookupWord } from "../domain/ai-mock.js";
import { mountPlayer } from "../components/player.js";
export function listening({ api, user, cleanup }) {
  const root = $("#content");
  let player,
    lesson,
    started,
    completed = false;
  root.innerHTML =
    heading(
      "Nghe chủ động, hiểu từng từ",
      "Dictation, điền từ khuyết và tra cứu trực tiếp từ transcript.",
    ) +
    `<div class="toolbar"><input id="listen-search" aria-label="Tìm bài nghe" placeholder="Tìm bài nghe…"><select id="listen-level" aria-label="Cấp độ bài nghe"><option value="">Tất cả cấp độ</option>${options(["A2", "B1", "B2", "C1"])}</select></div><div class="grid two"><section class="stack" id="listen-list"></section><section class="card" id="listen-work">${empty("Chọn bài nghe", "Bắt đầu bằng một bài phù hợp với cấp độ của bạn.")}</section></div>`;
  function list() {
    const db = api.snapshot(),
      rows = db.listeningLessons.filter(
        (l) =>
          l.status === "active" &&
          l.title
            .toLowerCase()
            .includes($("#listen-search").value.toLowerCase()) &&
          (!$("#listen-level").value || l.level === $("#listen-level").value),
      );
    $("#listen-list").innerHTML = rows.length
      ? rows
          .map(
            (l) =>
              `<button class="card lesson-choice" data-lesson="${l.id}"><div class="row between"><span class="course-icon">♬</span><span class="badge">${esc(l.level)}</span></div><h3>${esc(l.title)}</h3><span class="small muted">${words(l.transcript).length} từ · ${l.questions.length} chỗ trống</span></button>`,
          )
          .join("")
      : empty("Không có bài phù hợp");
    $$("[data-lesson]").forEach(
      (b) => (b.onclick = () => open(Number(b.dataset.lesson))),
    );
  }
  function open(id) {
    player?.dispose();
    lesson = api.snapshot().listeningLessons.find((l) => l.id === id);
    started = Date.now();
    completed = false;
    $("#listen-work").innerHTML =
      `<h2>${esc(lesson.title)}</h2><div id="listening-player"></div><label>Chế độ luyện<select id="listen-mode"><option value="gap">Điền từ khuyết</option><option value="dictation">Dictation · chép chính tả</option></select></label><form id="listen-form"><div id="listen-input"></div><div class="row"><button class="btn primary" type="submit">Kiểm tra & lưu buổi luyện</button><button class="btn" type="button" id="hint">Gợi ý chữ đầu</button></div></form><div id="listen-feedback" aria-live="polite"></div><div class="row mt"><button class="btn" id="new-listen">Lượt luyện mới</button><button class="btn" id="transcript-toggle" aria-expanded="false">Hiện transcript</button></div><div id="transcript" class="transcript mt" hidden>${(lesson
        .transcript_segments?.length
        ? lesson.transcript_segments
        : [{ id: 1, text: lesson.transcript, speaker: "Speaker" }]
      )
        .map(
          (segment) =>
            `<section class="sentence-segment"><div class="row between"><span class="badge gray">${esc(segment.speaker || "Speaker")}</span><button type="button" class="btn sm" data-segment="${segment.id}">Nghe câu ${segment.id}</button></div><p>${segment.text
              .split(/(\b[A-Za-z]+(?:'[A-Za-z]+)?\b)/)
              .map((t) =>
                /^[a-zA-Z]/.test(t)
                  ? `<button class="word-link" data-word="${esc(t)}">${esc(t)}</button>`
                  : esc(t),
              )
              .join("")}</p></section>`,
        )
        .join(
          "",
        )}</div><p class="small muted mt">Bấm từ bất kỳ trong transcript để tra từ điển cục bộ và lưu Cần ôn. Từ chưa có dữ liệu cho phép nhập nghĩa thủ công.</p>`;
    player = mountPlayer($("#listening-player"), {
      text: lesson.transcript,
      audioUrl: lesson.audioUrl || "",
      label: "Nghe & đối chiếu",
    });
    function input() {
      completed = false;
      $("#listen-feedback").innerHTML = "";
      $("#listen-form [type=submit]").disabled = false;
      $("#listen-input").innerHTML =
        $("#listen-mode").value === "gap"
          ? gapInputs(lesson.questions)
          : `<label>Những gì bạn nghe được<textarea name="dictation" required maxlength="4000" rows="6" placeholder="Nghe, dừng và ghi lại toàn bộ nội dung…"></textarea></label>`;
    }
    $("#listen-mode").onchange = input;
    input();
    $("#new-listen").onclick = () => open(id);
    $("#hint").onclick = () => {
      const gap = $("#listen-mode").value === "gap";
      toast(
        gap
          ? lesson.questions
              .map((q, i) => `Câu ${i + 1}: ${q.hint || q.answer[0]}…`)
              .join(" · ")
          : `Mỗi câu bắt đầu bằng: ${(lesson.sentences || [lesson.transcript]).map((s) => words(s)[0]?.[0] + "…").join(" · ")}`,
      );
    };
    $("#transcript-toggle").onclick = (e) => {
      const t = $("#transcript");
      t.hidden = !t.hidden;
      e.currentTarget.setAttribute("aria-expanded", !t.hidden);
      e.currentTarget.textContent = t.hidden
        ? "Hiện transcript"
        : "Ẩn transcript";
    };
    $$("[data-segment]").forEach(
      (button) =>
        (button.onclick = () => {
          const segment = lesson.transcript_segments?.find(
            (s) => s.id === Number(button.dataset.segment),
          ) || { text: lesson.transcript };
          player?.dispose();
          player = mountPlayer($("#listening-player"), {
            text: segment.text,
            label: `Câu ${button.dataset.segment} · ${segment.speaker || "Speaker"}`,
          });
          player.play();
        }),
    );
    $$("[data-word]").forEach(
      (b) => (b.onclick = () => lookup(b.dataset.word)),
    );
    $("#listen-form").onsubmit = (e) => {
      e.preventDefault();
      if (completed) return;
      const form = e.currentTarget,
        data = new FormData(form),
        isDictation = $("#listen-mode").value === "dictation";
      busy($("[type=submit]", form), async () => {
        let correct, total, html;
        if (isDictation) {
          const comparison = compareDictation(
            lesson.transcript,
            data.get("dictation"),
          );
          ({ correct, total } = comparison);
          html = `<div class="result-summary"><strong>${comparison.accuracy}% · ${correct}/${total} từ đúng</strong><p>${comparison.wrong} từ sai · ${comparison.missing} từ thiếu · ${comparison.extra} từ thừa</p></div><div class="note">Transcript gốc: ${esc(lesson.transcript)}</div>`;
        } else {
          const checks = lesson.questions.map(
            (q, i) => normalize(data.get(`gap${i}`)) === normalize(q.answer),
          );
          correct = checks.filter(Boolean).length;
          total = checks.length;
          html =
            `<h3 class="mt">Đúng ${correct}/${total} chỗ trống</h3>` +
            lesson.questions
              .map(
                (q, i) =>
                  `<div class="${checks[i] ? "correct" : "incorrect"}">Câu ${i + 1}: ${checks[i] ? "Đúng" : "Chưa đúng"} · Đáp án: <strong>${esc(q.answer)}</strong><br>${esc(q.prompt.replace("_____", q.answer))}<br>${esc(q.explain || q.explanation_vi || "")}</div>`,
              )
              .join("");
        }
        await api.save("progressLogs", {
          studentId: user.id,
          kind: "listening",
          mode: isDictation ? "dictation" : "gap",
          resourceId: id,
          minutes: Math.max(1, Math.round((Date.now() - started) / 60000)),
          date: new Date().toLocaleDateString("en-CA"),
          correct,
          total,
          status: "completed",
        });
        completed = true;
        $("#listen-feedback").innerHTML = html;
        toast("Đã lưu kết quả nghe.");
        setTimeout(() => {
          if (form.isConnected) $("[type=submit]", form).disabled = true;
        }, 0);
      });
    };
  }
  function lookup(word) {
    const entry = lookupWord(word, api.snapshot());
    showModal(
      `Tra từ · ${word}`,
      `<p>${esc(entry.phonetic)} · ${esc(entry.type)}</p>${field("meaning", "Nghĩa để lưu", entry.known ? entry.meaning : "", "text", 'required maxlength="200"')}<p class="note">${entry.known ? "Nguồn: từ điển mẫu trong ứng dụng." : "Từ này chưa có trong từ điển mẫu. Hãy nhập nghĩa bạn đã kiểm chứng."}</p>`,
      async (data) => {
        if (!data.meaning.trim()) throw Error("Cần nhập nghĩa trước khi lưu.");
        const db = api.snapshot(),
          card = db.flashcards.find(
            (c) => c.word.toLowerCase() === entry.word.toLowerCase(),
          );
        await api.transaction((current, put) => {
          if (card) {
            const old = current.cardReviews.find(
              (r) => r.studentId === user.id && r.cardId === card.id,
            );
            put("cardReviews", {
              ...old,
              studentId: user.id,
              cardId: card.id,
              status: "review",
              nextReviewAt: new Date().toISOString(),
            });
          } else
            put("personalWords", {
              studentId: user.id,
              word: entry.word,
              meaning: data.meaning.trim(),
              status: "review",
              sourceLessonId: lesson.id,
              nextReviewAt: new Date().toISOString(),
            });
        });
        toast("Đã lưu từ vào danh sách Cần ôn.");
      },
    );
    $("#editor [type=submit]").textContent = "Lưu vào Cần ôn";
  }
  $("#listen-search").oninput = list;
  $("#listen-level").onchange = list;
  cleanup(() => player?.dispose());
  list();
  const requested = Number(new URLSearchParams(location.search).get("lesson"));
  if (
    api
      .snapshot()
      .listeningLessons.some((l) => l.id === requested && l.status === "active")
  )
    open(requested);
}
