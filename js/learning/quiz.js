import {
  $,
  $$,
  esc,
  heading,
  options,
  empty,
  toast,
  busy,
  href,
} from "../ui.js";
import { gradeQuiz } from "../domain/assessment.js";
export function quizzes({ api, user }) {
  const root = $("#content");
  let current,
    answers = [],
    saved = false,
    started;
  root.innerHTML =
    heading(
      "Mỗi đáp án, một điều hiểu thêm",
      "Chọn một phương án để nhận phản hồi ngay; nộp đủ bài để lưu điểm.",
    ) +
    `<div class="toolbar"><input id="quiz-search" aria-label="Tìm quiz" placeholder="Tìm quiz…"><select id="quiz-level" aria-label="Cấp độ quiz"><option value="">Tất cả cấp độ</option>${options(["A2", "B1", "B2", "C1"])}</select></div><div class="grid three" id="quiz-list"></div><section class="card mt" id="quiz-work" hidden></section>`;
  function list() {
    const rows = api
      .snapshot()
      .quizzes.filter(
        (q) =>
          q.status === "active" &&
          q.title
            .toLowerCase()
            .includes($("#quiz-search").value.toLowerCase()) &&
          (!$("#quiz-level").value || q.level === $("#quiz-level").value),
      );
    $("#quiz-list").innerHTML = rows.length
      ? rows
          .map(
            (q) =>
              `<div class="card course"><span class="badge">${esc(q.level)}</span><h3>${esc(q.title)}</h3><p>${q.questions.length} câu · Giải thích từng lựa chọn</p><button class="btn primary" data-quiz="${q.id}">Bắt đầu quiz</button></div>`,
          )
          .join("")
      : empty("Không có quiz phù hợp");
    $$("[data-quiz]").forEach(
      (b) =>
        (b.onclick = () =>
          open(
            api.snapshot().quizzes.find((q) => q.id === Number(b.dataset.quiz)),
          )),
    );
  }
  function explanation(q, index) {
    return (
      q.optionExplanations?.[index] ||
      (index === q.answer
        ? `Đúng: ${q.explain}`
        : `Sai: “${q.options[index]}” không phù hợp. Đáp án đúng là “${q.options[q.answer]}”. ${q.explain}`)
    );
  }
  function open(q) {
    current = structuredClone(q);
    answers = Array(q.questions.length).fill(null);
    saved = false;
    started = Date.now();
    const work = $("#quiz-work");
    work.hidden = false;
    work.innerHTML = `<div class="card-head"><h2>${esc(q.title)}</h2><button class="btn sm" id="close-quiz">Đóng quiz</button></div>${q.reading_text ? `<div class="reader-box mb"><strong>Reading passage</strong><p style="color:inherit">${esc(q.reading_text)}</p></div>` : ""}${q.listeningLessonId ? `<p class="note">Nghe bài trước khi làm quiz: <a href="${href("student-listening")}?lesson=${q.listeningLessonId}" target="_blank" rel="noopener">Mở bài nghe liên quan</a></p>` : ""}<form id="quiz-form">${q.questions.map((x, i) => `<fieldset><legend>${i + 1}. ${esc(x.question)}</legend>${x.options.map((o, j) => `<label class="option"><input type="radio" name="q${i}" value="${j}" data-qi="${i}" required>${esc(o)}</label>`).join("")}<div data-explanation="${i}" aria-live="polite"></div></fieldset>`).join("")}<p id="quiz-answer-count" class="small muted">Chưa trả lời câu nào.</p><button class="btn primary" type="submit">Nộp bài & lưu kết quả</button></form><div id="quiz-result" aria-live="polite"></div>`;
    $("#close-quiz").onclick = () => {
      work.hidden = true;
    };
    $$("[data-qi]").forEach(
      (input) =>
        (input.onchange = () => {
          const i = Number(input.dataset.qi),
            answer = Number(input.value);
          answers[i] = answer;
          const question = current.questions[i];
          $(`[data-explanation="${i}"]`).innerHTML =
            `<div class="${answer === question.answer ? "correct" : "incorrect"}"><strong>${answer === question.answer ? "Chính xác" : "Cùng xem lại"}</strong><ul>${question.options.map((o, j) => `<li><strong>${esc(o)}:</strong> ${esc(explanation(question, j))}</li>`).join("")}</ul></div>`;
          $$(`[name="q${i}"]`).forEach((el) => (el.disabled = true));
          $("#quiz-answer-count").textContent =
            `Đã trả lời ${answers.filter((a) => a !== null).length}/${answers.length} câu. Mỗi câu ghi nhận lựa chọn đầu tiên.`;
        }),
    );
    $("#quiz-form").onsubmit = (e) => {
      e.preventDefault();
      if (saved) return;
      const form = e.currentTarget;
      busy($("[type=submit]", form), async () => {
        const result = gradeQuiz(current, answers);
        await api.transaction((db, put) => {
          if (current.id)
            put("quizResults", {
              studentId: user.id,
              quizId: current.id,
              answers,
              ...result,
              questionSnapshot: current.questions,
              completedAt: new Date().toISOString(),
              status: "completed",
            });
          else {
            const plan = db.reviewPlans.find(
              (p) => p.id === planId && p.studentId === user.id,
            );
            if (!plan) throw Error("Gói ôn không còn tồn tại.");
            put("reviewPlans", {
              ...plan,
              lastPractice: {
                answers,
                ...result,
                completedAt: new Date().toISOString(),
              },
            });
          }
          put("progressLogs", {
            studentId: user.id,
            kind: "quiz",
            resourceId: current.id,
            minutes: Math.max(1, Math.round((Date.now() - started) / 60000)),
            date: new Date().toLocaleDateString("en-CA"),
            status: "completed",
          });
        });
        saved = true;
        $("#quiz-result").innerHTML =
          `<div class="center mt"><div class="result-score">${result.score}<small>/10</small></div><h3>Đúng ${result.correct}/${result.total} câu · Đã lưu</h3><p>Câu sai được đưa vào dữ liệu gợi ý lộ trình hôm nay.</p><button class="btn" id="retry-quiz">Làm lượt mới</button> <a class="btn primary" href="${href("student-dashboard")}">Xem lộ trình cá nhân</a></div>`;
        $("#retry-quiz").onclick = () => open(q);
        setTimeout(() => {
          if (form.isConnected) $("[type=submit]", form).disabled = true;
        }, 0);
        toast(
          current.id
            ? "Đã lưu điểm quiz và câu cần ôn."
            : "Đã lưu lượt luyện trong gói ôn, không thay điểm quiz gốc.",
        );
      });
    };
    work.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#quiz-search").oninput = list;
  $("#quiz-level").onchange = list;
  list();
  const planId = Number(new URLSearchParams(location.search).get("plan"));
  if (planId) {
    const plan = api
      .snapshot()
      .reviewPlans.find((p) => p.id === planId && p.studentId === user.id);
    if (plan?.questions?.length)
      open({
        id: plan.sourceQuizId || null,
        title: "Sửa câu sai · Gói ôn hôm nay",
        questions: plan.questions,
        level: user.level,
      });
  }
}
