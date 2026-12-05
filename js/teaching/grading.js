import {
  $,
  $$,
  esc,
  heading,
  options,
  field,
  textarea,
  empty,
  badge,
  toast,
  busy,
} from "../ui.js";
import { SKILLS } from "../domain/analytics.js";
import { preliminaryGrade } from "../domain/ai-mock.js";
import { isLate } from "../domain/assessment.js";
import { mountAI } from "../components/ai-panel.js";
import { mountPlayer } from "../components/player.js";
export function teacherGrading({ api, user, cleanup }) {
  const root = $("#content");
  let player, selectedId;
  root.innerHTML =
    heading(
      "Phản hồi có căn cứ, điểm do bạn quyết định",
      "AI chỉ phân tích bản viết/kịch bản. Chấp nhận gợi ý chưa công bố điểm.",
    ) +
    `<div class="toolbar"><input id="grade-search" aria-label="Tìm bài nộp" placeholder="Tên sinh viên hoặc bài tập…"><select id="grade-state" aria-label="Trạng thái bài nộp"><option value="">Tất cả bài</option><option value="pending" selected>Chờ chấm</option><option value="graded">Đã chấm</option><option value="late">Nộp muộn</option></select><select id="grade-skill" aria-label="Kỹ năng chấm"><option value="">Tất cả kỹ năng</option>${options(Object.entries(SKILLS).map(([id, name]) => ({ id, name })))}</select></div><div class="grid two"><section id="grade-list" class="stack"></section><section class="card" id="grade-detail">${empty("Chọn bài cần chấm")}</section></div>`;
  function list() {
    const db = api.snapshot(),
      term = $("#grade-search").value.toLowerCase(),
      state = $("#grade-state").value,
      skill = $("#grade-skill").value,
      student = Number(new URLSearchParams(location.search).get("student"));
    const rows = db.submissions.filter((s) => {
      const a = db.assignments.find((a) => a.id === s.assignmentId),
        u = db.users.find((u) => u.id === s.studentId);
      return (
        a?.teacherId === user.id &&
        (!student || s.studentId === student) &&
        `${a.title} ${u?.name}`.toLowerCase().includes(term) &&
        (!state || state === "late"
          ? !state || isLate(s, a)
          : s.status === state) &&
        (!skill || a.type === skill)
      );
    });
    $("#grade-list").innerHTML = rows.length
      ? rows
          .map((s) => {
            const a = db.assignments.find((a) => a.id === s.assignmentId);
            return `<button class="card lesson-choice ${selectedId === s.id ? "selected" : ""}" data-submission="${s.id}"><div class="row between"><strong>${esc(db.users.find((u) => u.id === s.studentId)?.name)}</strong>${badge(s.status)}</div><h3 class="mt">${esc(a.title)}</h3><p class="small">${SKILLS[a.type]} · ${new Date(s.submittedAt).toLocaleString("vi-VN")} ${s.score != null ? `· ${s.score}/10` : ""}</p>${isLate(s, a) ? '<span class="badge amber">Nộp muộn</span>' : ""}</button>`;
          })
          .join("")
      : empty("Không có bài phù hợp");
    $$("[data-submission]").forEach(
      (b) => (b.onclick = () => open(Number(b.dataset.submission))),
    );
  }
  function open(id) {
    player?.dispose();
    selectedId = id;
    const db = api.snapshot(),
      sub = db.submissions.find((s) => s.id === id),
      a = db.assignments.find((a) => a.id === sub?.assignmentId);
    if (!sub || a?.teacherId !== user.id) return;
    $("#grade-detail").innerHTML =
      `<span class="badge">${SKILLS[a.type]} · ${esc(a.level)}</span><h2 class="mt">${esc(a.title)}</h2><p>${esc(db.users.find((u) => u.id === sub.studentId)?.name)}</p><div class="reader-box">${esc(sub.text) || "Không có nội dung văn bản/kịch bản."}</div>${a.type === "speaking" ? `<p class="note">${esc(sub.audioMeta?.name || sub.fileName || "Chưa có audio metadata")} · Bản phát dưới đây đọc kịch bản bằng giọng máy, không phải bản thu của sinh viên.</p><div id="grading-player"></div>` : ""}<p class="small muted mt">Từ khóa: ${esc(a.keywords.join(", ") || "Không bắt buộc")} · Mục tiêu ${a.targetWords} từ</p><div id="grading-ai"></div><hr class="divider"><form id="grading-form">${field("score", "Điểm chính thức (0–10)", sub.score ?? "", "number", 'required min="0" max="10" step="0.1"')}${textarea("feedback", "Phản hồi công bố cho sinh viên", sub.feedback, 'required minlength="10" maxlength="3000"')}<p class="form-error" role="alert"></p><button class="btn primary" type="submit">Công bố điểm & phản hồi</button></form>`;
    if (a.type === "speaking")
      player = mountPlayer($("#grading-player"), {
        text: sub.text || "No transcript available.",
        label: "Bản đọc mô phỏng từ kịch bản",
      });
    const form = $("#grading-form");
    mountAI($("#grading-ai"), {
      title: "AI-2 · Phân tích và khung điểm tham khảo",
      getInput: () => ({
        submissionId: id,
        text: sub.text,
        keywords: a.keywords,
        targetWords: a.targetWords,
      }),
      validate: () => preliminaryGrade(sub.text, a),
      generate: () => preliminaryGrade(sub.text, a),
      renderResult: (r) =>
        `<div class="draft-stats"><span><strong>${r.wordCount}</strong> từ</span><span>Từ khóa: ${r.found.length}/${a.keywords.length}</span><span>Khung ${r.suggestedRange.join("–")}/10</span></div><p class="small">Lỗi mẫu tìm thấy: ${r.errors.length ? esc(r.errors.join(" ")) : "Không phát hiện trong tập quy tắc, không có nghĩa là không có lỗi."}</p>${field("aiScore", "Điểm đề xuất có thể sửa", r.score, "number", 'min="0" max="10" step="0.1"')}${textarea("aiFeedback", "Nhận xét đề xuất", r.feedback, 'maxlength="3000"')}`,
      acceptLabel: "Chấp nhận vào form chấm",
      onAccept: async (_r, state) => {
        const score = Number($("[name=aiScore]", state).value),
          feedback = $("[name=aiFeedback]", state).value.trim();
        if (
          !Number.isFinite(score) ||
          score < 0 ||
          score > 10 ||
          feedback.length < 10
        )
          throw Error("Điểm phải từ 0–10; nhận xét cần 10 ký tự.");
        $("[name=score]", form).value = score;
        $("[name=feedback]", form).value = feedback;
        toast("Đã điền gợi ý. Chưa công bố cho sinh viên.");
      },
      manual: () => $("[name=score]", form).focus(),
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form)),
        score = Number(data.score),
        feedback = data.feedback.trim();
      if (
        data.score === "" ||
        !Number.isFinite(score) ||
        score < 0 ||
        score > 10 ||
        feedback.length < 10
      ) {
        $(".form-error", form).textContent =
          "Điểm 0–10, phản hồi ít nhất 10 ký tự.";
        return;
      }
      busy($("[type=submit]", form), async () => {
        await api.transaction((current, put) => {
          const latest = current.submissions.find((s) => s.id === id),
            assignment = current.assignments.find(
              (x) => x.id === latest?.assignmentId,
            );
          if (assignment?.teacherId !== user.id)
            throw Error("Không có quyền chấm bài này.");
          if (latest.updatedAt !== sub.updatedAt)
            throw Error(
              "Bài nộp đã được cập nhật ở tab khác. Mở lại bài trước khi chấm.",
            );
          put("submissions", {
            ...latest,
            score,
            feedback,
            status: "graded",
            gradedAt: new Date().toISOString(),
            graderId: user.id,
          });
        });
        toast("Đã công bố điểm chính thức cho sinh viên.");
        $("#grade-state").value = "";
        list();
        open(id);
      });
    };
  }
  $("#grade-search").oninput = list;
  $("#grade-state").onchange = list;
  $("#grade-skill").onchange = list;
  cleanup(() => player?.dispose());
  list();
  const id = Number(new URLSearchParams(location.search).get("submission"));
  if (id) open(id);
}
