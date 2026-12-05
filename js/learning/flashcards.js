import {
  $,
  $$,
  esc,
  heading,
  options,
  empty,
  toast,
  busy,
  date,
  field,
  textarea,
  showModal,
} from "../ui.js";
import { flashcardFace } from "../components/learning-views.js";
import { schedule, reviewQueue, RATINGS } from "../domain/srs.js";
import { draftVocabulary } from "../domain/ai-mock.js";
import { mountAI } from "../components/ai-panel.js";
import { mountPlayer } from "../components/player.js";
export function flashcards(ctx) {
  const { api, user, cleanup } = ctx,
    root = $("#content");
  let currentId = null,
    back = false,
    player,
    working = false;
  root.innerHTML =
    heading(
      "Học đúng lúc, nhớ lâu hơn",
      "Ôn theo lịch cá nhân. Space để lật thẻ · 1 Again · 2 Hard · 3 Good · 4 Easy.",
    ) +
    `<div class="toolbar"><input id="fc-search" aria-label="Tìm từ" placeholder="Tìm từ hoặc nghĩa…"><select id="fc-set" aria-label="Bộ từ"><option value="">Tất cả bộ từ</option>${options(api.snapshot().vocabSets.filter((s) => s.status === "active"))}</select><select id="fc-mode" aria-label="Lịch ôn"><option value="due">Đến hạn & từ mới</option><option value="review">Cần ôn</option><option value="all">Tất cả thẻ</option></select></div><div class="study-layout"><section class="card" id="fc-study"></section><aside class="stack"><section class="card"><h2>Nghe phát âm</h2><label>Giọng đọc<select id="fc-voice"><option value="en-US">English · US</option><option value="en-GB">English · UK</option></select></label><div id="fc-player"></div></section><section class="card"><label>Ngữ cảnh ví dụ<select id="fc-context"><option value="study">Học tập</option><option value="work">Công việc</option></select></label><div id="fc-ai"></div></section><section class="card"><h2>Từ lưu từ transcript</h2><div id="personal-list"></div></section></aside></div>`;
  $("#fc-set").value = new URLSearchParams(location.search).get("set") || "";
  const planIds = new URLSearchParams(location.search)
    .get("cards")
    ?.split(",")
    .map(Number);
  function pool() {
    const db = api.snapshot(),
      term = $("#fc-search").value.toLowerCase().trim(),
      mode = $("#fc-mode").value;
    const cards = db.flashcards.filter(
      (c) =>
        c.status === "active" &&
        db.vocabSets.some((s) => s.id === c.setId && s.status === "active") &&
        (!$("#fc-set").value || c.setId === Number($("#fc-set").value)) &&
        (!planIds || planIds.includes(c.id)) &&
        `${c.word} ${c.meaning}`.toLowerCase().includes(term),
    );
    return reviewQueue(
      cards,
      db.cardReviews,
      user.id,
      new Date(),
      mode === "due",
    ).filter(
      (c) =>
        mode !== "review" ||
        db.cardReviews.some(
          (r) =>
            r.studentId === user.id &&
            r.cardId === c.id &&
            r.status === "review",
        ),
    );
  }
  function show() {
    player?.dispose();
    const db = api.snapshot(),
      cards = pool();
    if (!cards.length) {
      currentId = null;
      $("#fc-study").innerHTML = empty(
        "Đã xong lượt ôn hiện tại",
        "Chọn “Tất cả thẻ” để tiếp tục, hoặc quay lại khi đến lịch ôn.",
      );
      $("#fc-player").innerHTML = "";
      $("#fc-ai").innerHTML = empty("Chọn một thẻ để xem ngữ cảnh");
      renderPersonal();
      return;
    }
    const card = cards.find((c) => c.id === currentId) || cards[0];
    currentId = card.id;
    const review = db.cardReviews.find(
        (r) => r.studentId === user.id && r.cardId === card.id,
      ),
      index = cards.indexOf(card);
    $("#fc-study").innerHTML =
      `<div class="row between"><span class="badge">${cards.length} thẻ trong lượt</span><span class="small muted">${review?.nextReviewAt ? `Ôn tiếp: ${new Date(review.nextReviewAt).toLocaleString("vi-VN")}` : "Từ mới"}</span></div><button class="flashcard" id="flip" style="width:100%" aria-label="Lật flashcard">${flashcardFace(card, back)}</button><p class="center small muted">Chọn mức ghi nhớ để lưu lịch ôn. Đây là bộ lập lịch quy tắc đơn giản.</p><div class="rating-grid">${RATINGS.map(
        (r, i) => {
          const next = schedule(review || {}, r);
          return `<button class="btn rating ${r}" data-rating="${r}"><strong>${i + 1} · ${r[0].toUpperCase() + r.slice(1)}</strong><small>${r === "again" ? "10 phút" : `${next.intervalDays} ngày`}</small></button>`;
        },
      ).join(
        "",
      )}</div><div class="row between mt"><button class="btn" id="fc-prev" ${index === 0 ? "disabled" : ""}>Thẻ trước</button><span>${index + 1}/${cards.length}</span><button class="btn" id="fc-next" ${index === cards.length - 1 ? "disabled" : ""}>Thẻ tiếp</button></div>`;
    $("#flip").onclick = () => {
      back = !back;
      show();
    };
    $("#fc-prev").onclick = () => {
      currentId = cards[index - 1].id;
      back = false;
      show();
    };
    $("#fc-next").onclick = () => {
      currentId = cards[index + 1].id;
      back = false;
      show();
    };
    $$("[data-rating]").forEach(
      (b) => (b.onclick = () => rate(b.dataset.rating)),
    );
    player = mountPlayer($("#fc-player"), {
      text: `${card.word}. ${card.example}`,
      lang: $("#fc-voice").value,
      fallbackUrl: [
        "routine",
        "deadline",
        "destination",
        "collaborate",
        "sustainable",
        "hypothesis",
        "curious",
        "habit",
      ].includes(card.word.toLowerCase())
        ? new URL(
            `../../assets/audio/word-${card.word.toLowerCase()}.wav`,
            import.meta.url,
          ).href
        : "",
      label: card.word,
    });
    mountAI($("#fc-ai"), {
      title: "AI-1 · Từ vựng theo ngữ cảnh",
      getInput: () => ({
        word: card.word,
        level: db.vocabSets.find((s) => s.id === card.setId)?.level || "B1",
        context: $("#fc-context").value,
      }),
      validate: (input) =>
        draftVocabulary(input.word, input.level, input.context, api.snapshot()),
      generate: (input) =>
        draftVocabulary(input.word, input.level, input.context, api.snapshot()),
      renderResult: (r) =>
        `<p><strong>${esc(r.word)}</strong> · ${esc(r.phonetic)}</p><p>${esc(r.meaning)}</p>${textarea("aiExample", "Ví dụ có thể chỉnh", r.example)}<p class="small"><strong>Đồng nghĩa:</strong> ${esc(r.synonyms)}<br><strong>Trái nghĩa:</strong> ${esc(r.antonyms)}<br><strong>Dễ nhầm:</strong> ${esc(r.confusion)}</p>`,
      acceptLabel: "Lưu ghi chú cá nhân",
      acceptedMessage:
        "Đã lưu ghi chú cá nhân. Không thay đổi nội dung thẻ của giảng viên.",
      onAccept: async (r, state) => {
        const example = $("[name=aiExample]", state).value.trim();
        if (!example) throw Error("Ví dụ không được trống.");
        const old = api
          .snapshot()
          .cardReviews.find(
            (r) => r.studentId === user.id && r.cardId === card.id,
          );
        await api.save("cardReviews", {
          ...old,
          studentId: user.id,
          cardId: card.id,
          status: old?.status || "review",
          contextNote: example,
        });
        toast("Đã lưu ví dụ vào ghi chú cá nhân.");
      },
    });
    if (review?.contextNote)
      $("#fc-study").insertAdjacentHTML(
        "beforeend",
        `<p class="note"><strong>Ghi chú của bạn:</strong> ${esc(review.contextNote)}</p>`,
      );
    renderPersonal();
  }
  async function rate(rating) {
    if (working || !currentId) return;
    working = true;
    $$("[data-rating]").forEach((b) => (b.disabled = true));
    try {
      const id = currentId;
      await api.transaction((db, put) => {
        const old = db.cardReviews.find(
          (r) => r.studentId === user.id && r.cardId === id,
        );
        put("cardReviews", {
          ...old,
          studentId: user.id,
          cardId: id,
          ...schedule(old, rating),
        });
        put("progressLogs", {
          studentId: user.id,
          kind: "flashcard",
          resourceId: id,
          minutes: 1,
          date: new Date().toLocaleDateString("en-CA"),
          learnedCardIds: ["good", "easy"].includes(rating) ? [id] : [],
          status: "completed",
        });
      });
      currentId = null;
      back = false;
      toast("Đã lưu mức ghi nhớ và lịch ôn tiếp theo.");
      show();
    } catch (e) {
      toast(e.message);
      $$("[data-rating]").forEach((b) => (b.disabled = false));
    } finally {
      working = false;
    }
  }
  function renderPersonal() {
    const rows = api
      .snapshot()
      .personalWords.filter((w) => w.studentId === user.id);
    $("#personal-list").innerHTML = rows.length
      ? rows
          .map(
            (w) =>
              `<div class="task"><div class="task-main"><strong>${esc(w.word)}</strong><p>${esc(w.meaning)}</p><small>${w.nextReviewAt ? new Date(w.nextReviewAt).toLocaleString("vi-VN") : "Cần ôn"}</small><div class="row mt">${RATINGS.map((r) => `<button class="btn sm" data-personal="${w.id}" data-pr="${r}">${r}</button>`).join("")}</div></div></div>`,
          )
          .join("")
      : empty(
          "Chưa có từ tự lưu",
          "Lưu từ ở trang Từ điển hoặc bấm một từ trong bài nghe để thêm vào Cần ôn.",
        );
    $$("[data-personal]").forEach(
      (b) =>
        (b.onclick = () =>
          busy(b, async () => {
            const old = api
              .snapshot()
              .personalWords.find((w) => w.id === Number(b.dataset.personal));
            await api.save("personalWords", {
              ...old,
              ...schedule(old, b.dataset.pr),
            });
            renderPersonal();
          })),
    );
  }
  function keydown(event) {
    if (
      $("#modal").open ||
      event.target.closest("input,select,textarea,[contenteditable]") ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey ||
      event.repeat
    )
      return;
    if (event.code === "Space" && !event.target.closest("button,a")) {
      event.preventDefault();
      $("#flip")?.click();
    }
    if (/^[1-4]$/.test(event.key)) {
      event.preventDefault();
      rate(RATINGS[Number(event.key) - 1]);
    }
  }
  document.addEventListener("keydown", keydown);
  cleanup(() => {
    document.removeEventListener("keydown", keydown);
    player?.dispose();
  });
  $("#fc-search").oninput = () => {
    currentId = null;
    show();
  };
  ["#fc-set", "#fc-mode", "#fc-voice", "#fc-context"].forEach(
    (s) =>
      ($(s).onchange = () => {
        currentId = null;
        back = false;
        show();
      }),
  );
  show();
}
