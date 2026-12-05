import {
  $,
  $$,
  esc,
  href,
  heading,
  options,
  empty,
  badge,
  field,
  textarea,
  toast,
  busy,
} from "../ui.js";
import { analyzeDraft, isLate, words } from "../domain/assessment.js";
import { preliminaryGrade } from "../domain/ai-mock.js";
import { SKILLS } from "../domain/analytics.js";
import { mountAI } from "../components/ai-panel.js";
import { mountPlayer } from "../components/player.js";
export function submissions(ctx) {
  const { api, user, cleanup } = ctx,
    root = $("#content");
  let timer,
    recording = false,
    recordSeconds = 0,
    player,
    recordId,
    selectedFile;
  root.innerHTML =
    heading(
      "Bản nháp hôm nay, bài làm tự tin hơn",
      "Kiểm tra từ khóa trước khi nộp. Điểm chính thức luôn do giảng viên công bố.",
    ) +
    `<div class="toolbar"><input id="sub-search" aria-label="Tìm bài tập" placeholder="Tìm bài tập…"><select id="sub-skill" aria-label="Kỹ năng"><option value="">Tất cả kỹ năng</option>${options(Object.entries(SKILLS).map(([id, name]) => ({ id, name })))}</select></div><div class="grid two"><section class="stack" id="assignment-list"></section><section class="card" id="submission-detail">${empty("Chọn bài được giao")}</section></div>`;
  function list() {
    const db = api.snapshot(),
      rows = db.assignments.filter(
        (a) =>
          a.status === "active" &&
          a.studentIds.includes(user.id) &&
          a.title
            .toLowerCase()
            .includes($("#sub-search").value.toLowerCase()) &&
          (!$("#sub-skill").value || a.type === $("#sub-skill").value),
      );
    $("#assignment-list").innerHTML = rows.length
      ? rows
          .map((a) => {
            const s = db.submissions.find(
              (s) => s.assignmentId === a.id && s.studentId === user.id,
            );
            return `<button class="card lesson-choice" data-assignment="${a.id}"><div class="row between"><span class="badge">${esc(a.level)} · ${SKILLS[a.type]}</span>${s ? badge(s.status) : badge("notSubmitted")}</div><h3 class="mt">${esc(a.title)}</h3><span class="small muted">Hạn ${new Date(a.dueAt).toLocaleString("vi-VN")} ${s?.score != null ? `· Điểm ${s.score}/10` : ""}</span>${isLate(s, a) ? '<span class="badge amber">Nộp muộn</span>' : ""}</button>`;
          })
          .join("")
      : empty("Chưa có bài phù hợp");
    $$("[data-assignment]").forEach(
      (b) => (b.onclick = () => open(Number(b.dataset.assignment))),
    );
  }
  function stopRecording() {
    clearInterval(timer);
    recording = false;
  }
  function open(id) {
    stopRecording();
    player?.dispose();
    selectedFile = null;
    recordSeconds = 0;
    recordId = id;
    const db = api.snapshot(),
      a = db.assignments.find((a) => a.id === id),
      sub = db.submissions.find(
        (s) => s.studentId === user.id && s.assignmentId === id,
      ),
      draft = db.drafts.find(
        (d) => d.studentId === user.id && d.assignmentId === id,
      ),
      graded = sub?.status === "graded",
      past = new Date(a.dueAt) < new Date(),
      locked = graded || (past && !a.allowLate);
    let audioMeta = draft?.audioMeta || sub?.audioMeta || null;
    $("#submission-detail").innerHTML =
      `<span class="badge">${SKILLS[a.type]} · ${esc(a.level)}</span><h2 class="mt">${esc(a.title)}</h2><p>${esc(a.description)}</p><p class="small">Mục tiêu khoảng ${a.targetWords || 80} từ · Từ khóa: <strong>${esc((a.keywords || []).join(", ") || "Không bắt buộc")}</strong></p><p class="note">${past ? (a.allowLate ? "Đã quá hạn, giảng viên cho phép nộp muộn." : "Đã hết hạn nhận bài.") : "Đang nhận bài."} ${graded ? "Bài đã được chấm nên không thể sửa." : ""}</p>${a.resourceId ? `<a class="btn" href="${href(a.type === "listening" ? "student-listening" : "student-flashcard")}?${a.type === "listening" ? "lesson" : "set"}=${a.resourceId}">Mở học liệu được giao</a>` : ""}${sub?.status === "graded" ? `<div class="correct mt"><strong>Điểm chính thức: ${sub.score}/10</strong><p style="white-space:pre-wrap;color:inherit">${esc(sub.feedback)}</p></div>` : ""}<form id="submission-form">${textarea("text", a.type === "speaking" ? "Kịch bản / ghi chú bài nói" : "Nội dung bài làm", draft?.text ?? sub?.text ?? "", 'maxlength="10000" rows="7"')}<div id="draft-count" aria-live="polite"></div>${a.type === "speaking" ? `<div class="record-box"><h3>Audio mô phỏng</h3><p class="small muted">Ghi âm giả lập chỉ đo thời lượng, không mở micro. Tải tệp chỉ lưu metadata; dùng kịch bản để phát bản đọc mô phỏng.</p><div class="row"><button type="button" class="btn" id="record">● Bắt đầu ghi mô phỏng</button><button type="button" class="btn" id="record-stop" disabled>Dừng ghi</button><span id="record-time">0 giây</span></div><label class="mt">Chọn tệp audio (tối đa 10 MB)<input id="audio-file" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.webm"></label><p id="audio-meta" class="small muted">${esc(audioMeta?.name || sub?.fileName || "Chưa chọn tệp")}</p><button class="btn" type="button" id="preview-speaking">Nghe bản đọc từ kịch bản</button><div id="speaking-player"></div></div>` : ""}<div class="row mt"><button type="button" class="btn" id="save-draft">Lưu nháp</button><button class="btn primary" type="submit" ${locked ? "disabled" : ""}>${sub ? "Cập nhật bài nộp" : "Nộp bài tập"}</button></div><p class="form-error" role="alert"></p></form><div class="mt" id="draft-ai"></div>`;
    const form = $("#submission-form"),
      text = $("[name=text]", form);
    function count() {
      const r = analyzeDraft(text.value, a.keywords || [], a.targetWords || 80);
      $("#draft-count").innerHTML =
        `<div class="draft-stats"><span><strong>${r.wordCount}</strong> từ</span><span>Từ khóa: <strong>${r.found.length}/${a.keywords?.length || 0}</strong></span></div><p class="small muted">${r.missing.length ? "Còn thiếu: " + esc(r.missing.join(", ")) : "Không thiếu từ khóa yêu cầu."}</p>`;
    }
    text.oninput = count;
    count();
    if (locked) {
      $$("input,textarea,button", form).forEach((el) => (el.disabled = true));
      $("#draft-ai").innerHTML =
        '<p class="note">Bài đã khóa. Bạn vẫn có thể đọc điểm và phản hồi phía trên.</p>';
      return;
    }
    if (a.type === "speaking") {
      $("#record").onclick = () => {
        recording = true;
        recordSeconds = 0;
        $("#record").disabled = true;
        $("#record-stop").disabled = false;
        timer = setInterval(() => {
          recordSeconds++;
          $("#record-time").textContent = `${recordSeconds} giây`;
        }, 1000);
      };
      $("#record-stop").onclick = () => {
        stopRecording();
        audioMeta = {
          name: `recording-mock-${id}.webm`,
          duration: recordSeconds,
          simulated: true,
        };
        $("#audio-meta").textContent =
          `${audioMeta.name} · ${recordSeconds} giây · Mô phỏng không lời`;
        $("#record").disabled = false;
        $("#record-stop").disabled = true;
      };
      $("#audio-file").onchange = (e) => {
        const f = e.target.files[0];
        if (!f) return;
        if (
          f.size > 10 * 1024 * 1024 ||
          !(
            f.type.startsWith("audio/") ||
            /\.(mp3|m4a|wav|ogg|webm)$/i.test(f.name)
          )
        ) {
          toast("Chọn audio hợp lệ, tối đa 10 MB.");
          e.target.value = "";
          return;
        }
        selectedFile = f;
        audioMeta = {
          name: f.name,
          size: f.size,
          type: f.type,
          simulated: true,
        };
        $("#audio-meta").textContent =
          `${f.name} · Chỉ lưu metadata, không tải nội dung lên.`;
      };
      $("#preview-speaking").onclick = () => {
        if (!text.value.trim()) {
          toast("Nhập kịch bản để phát bản đọc mô phỏng.");
          return;
        }
        player?.dispose();
        player = mountPlayer($("#speaking-player"), {
          text: text.value,
          label: "Bản đọc từ kịch bản, không phải giọng sinh viên",
        });
      };
    }
    $("#save-draft").onclick = (e) =>
      busy(e.currentTarget, async () => {
        await api.save("drafts", {
          studentId: user.id,
          assignmentId: id,
          text: text.value,
          audioMeta,
          status: "draft",
        });
        toast("Đã lưu nháp, chưa nộp cho giảng viên.");
      });
    mountAI($("#draft-ai"), {
      title: "Kiểm tra nháp trước khi nộp",
      getInput: () => ({ text: text.value, assignmentId: id }),
      validate: (input) => {
        if (!words(input.text).length)
          throw Error("Hãy nhập nội dung hoặc kịch bản trước khi kiểm tra.");
      },
      generate: (input) => preliminaryGrade(input.text, a),
      renderResult: (r) =>
        `<p><strong>${r.wordCount} từ</strong> · Từ khóa ${r.found.length}/${a.keywords?.length || 0}</p><ul>${r.suggestions.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>${textarea("suggestedText", "Bản sửa của bạn", text.value, 'maxlength="10000"')}<p class="note">Chỉ gợi ý tự kiểm tra, không phải điểm giảng viên. Công cụ không xác nhận phát âm hoặc độ đúng nội dung.</p>`,
      acceptLabel: "Dùng bản đã chỉnh",
      onAccept: async (_r, state) => {
        const updated = $("[name=suggestedText]", state).value;
        if (!updated.trim()) throw Error("Bản sửa không được trống.");
        text.value = updated;
        count();
        toast("Đã cập nhật bản nháp. Chưa nộp bài.");
      },
      manual: () => text.focus(),
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      if (recording) {
        $(".form-error", form).textContent = "Dừng ghi mô phỏng trước khi nộp.";
        return;
      }
      const value = text.value.trim();
      if (a.type === "speaking" && !audioMeta && value.length < 30) {
        $(".form-error", form).textContent =
          "Nhập kịch bản ít nhất 30 ký tự hoặc chọn audio mô phỏng.";
        return;
      }
      if (a.type !== "speaking" && value.length < 30) {
        $(".form-error", form).textContent =
          "Nội dung bài cần ít nhất 30 ký tự.";
        return;
      }
      busy($("[type=submit]", form), async () => {
        await api.transaction((current, put) => {
          const assignment = current.assignments.find((x) => x.id === id),
            existing = current.submissions.find(
              (s) => s.assignmentId === id && s.studentId === user.id,
            );
          if (
            assignment.status !== "active" ||
            !assignment.studentIds.includes(user.id) ||
            existing?.status === "graded"
          )
            throw Error(
              "Bài giao đã thay đổi hoặc đã chấm. Hãy tải dữ liệu mới.",
            );
          if (new Date(assignment.dueAt) < new Date() && !assignment.allowLate)
            throw Error("Đã hết hạn nhận bài.");
          put("submissions", {
            ...existing,
            studentId: user.id,
            assignmentId: id,
            text: value,
            audioMeta,
            fileName: audioMeta?.name || "",
            submittedAt: new Date().toISOString(),
            status: "pending",
            score: null,
            feedback: "",
            gradedAt: null,
          });
          current.drafts = current.drafts.filter(
            (d) => !(d.studentId === user.id && d.assignmentId === id),
          );
        });
        toast("Đã nộp bài. Giảng viên có thể xem và chấm.");
        list();
        open(id);
      });
    };
  }
  $("#sub-search").oninput = list;
  $("#sub-skill").onchange = list;
  cleanup(() => {
    stopRecording();
    player?.dispose();
  });
  list();
  const id = Number(new URLSearchParams(location.search).get("assignment"));
  if (
    api
      .snapshot()
      .assignments.some(
        (a) =>
          a.id === id &&
          a.studentIds.includes(user.id) &&
          a.status === "active",
      )
  )
    open(id);
}
