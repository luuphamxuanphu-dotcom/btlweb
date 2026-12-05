import {
  $,
  $$,
  esc,
  href,
  link,
  heading,
  field,
  select,
  options,
  toast,
  showModal,
  speak,
  busy,
} from "../ui.js";
import { mountPublicHome } from "./public-home.js";
export async function renderGuest(page, api, login, brand, bindTheme) {
  const db = api.snapshot();
  $("#app").innerHTML =
    `<header class="guest-header">${brand}<nav class="row" aria-label="Điều hướng công khai"><a href="${href("index")}">Khám phá</a><a href="${href("visitor-preview")}">Học thử miễn phí</a></nav><div class="row"><button id="theme" class="icon-btn" aria-label="Đổi sáng tối">◐</button><button id="login" class="btn">Đăng nhập demo</button>${link("register", "Bắt đầu học", true)}</div></header><main id="main" class="guest-main"></main><footer class="guest-footer">LinguaFlow · Learn a little. Grow a lot.<br>BTL-07 / CSE122 · Nguyên mẫu học tập, không phải dịch vụ thật.</footer>`;
  bindTheme();
  $("#login").onclick = () => {
    showModal(
      "Chào mừng trở lại",
      `<p>Chọn một tài khoản mẫu. Các vai trò chia sẻ cùng dữ liệu trên trình duyệt này.</p>${select(
        "userId",
        "Tài khoản demo",
        db.users
          .filter((u) => u.status === "active")
          .map((u) => ({ id: u.id, name: `${u.name} · ${u.role}` })),
      )}<p class="note">Không sử dụng mật khẩu thật. Đăng nhập này chỉ phục vụ trình diễn.</p>`,
      async (data) => login(db.users.find((u) => u.id === Number(data.userId))),
    );
    $("#editor [type=submit]").textContent = "Vào không gian học tập";
  };
  if (page === "index") {
    mountPublicHome($("#main"), { db });
  } else if (page === "register") {
    $("#main").innerHTML =
      `<div class="register-layout"><div class="register-intro"><span class="eyebrow">A FRESH START</span><h1>Hành trình mới,<br>phiên bản tốt hơn.</h1><p>Tạo không gian học tập của riêng bạn và tiến bộ từng ngày cùng LinguaFlow.</p><div class="note">Tài khoản được lưu tại trình duyệt này. Đây là biểu mẫu đăng ký mô phỏng; không nhập mật khẩu hoặc thông tin nhạy cảm thật.</div></div><form id="register-form" class="card"><h2>Tạo tài khoản</h2>${field("name", "Họ và tên", "", "text", 'required minlength="2" maxlength="70" autocomplete="name"')}${field("email", "Email học tập", "", "email", 'required maxlength="120" autocomplete="email"')}${select(
        "role",
        "Tôi tham gia với vai trò",
        [
          { id: "student", name: "Sinh viên" },
          { id: "teacher", name: "Giảng viên" },
        ],
      )}${select("level", "Cấp độ đầu vào", ["A2", "B1", "B2", "C1"], "B1")}<label class="row"><input name="terms" type="checkbox" required>Tôi hiểu dữ liệu chỉ được lưu trên trình duyệt.</label><p class="form-error" role="alert"></p><button class="btn primary" style="width:100%">Tạo tài khoản và bắt đầu</button></form></div>`;
    $("#register-form").onsubmit = async (event) => {
      event.preventDefault();
      const form = event.currentTarget,
        d = Object.fromEntries(new FormData(form));
      await busy($("button", form), async () => {
        const email = d.email.trim().toLowerCase(),
          name = d.name.trim();
        if (name.length < 2) {
          $(".form-error", form).textContent = "Họ tên cần ít nhất 2 ký tự.";
          return;
        }
        if (api.snapshot().users.some((u) => u.email.toLowerCase() === email)) {
          $(".form-error", form).textContent =
            "Email đã tồn tại. Hãy dùng email khác hoặc đăng nhập demo.";
          return;
        }
        const user = await api.save("users", {
          name,
          email,
          role: d.role,
          level: d.level,
          status: "active",
        });
        login(user);
      });
    };
  } else {
    let index = 0,
      back = false;
    const requested = new URLSearchParams(location.search).get("level") || "A2";
    $("#main").innerHTML =
      heading(
        "Thử một chút, khám phá nhiều hơn",
        "Trải nghiệm từ vựng và quiz mẫu. Kết quả học thử không được lưu.",
      ) +
      `<div class="grid two"><section class="card"><div class="card-head"><h2>Flashcard mẫu</h2><span class="badge" id="card-level">${esc(requested)}</span></div><button class="flashcard" id="preview-card" style="width:100%" aria-label="Lật flashcard"></button><div class="row between"><button class="btn" id="prev">Thẻ trước</button><button class="btn" id="pronounce">♬ Nghe từ</button><button class="btn" id="next">Thẻ tiếp</button></div></section><section class="card"><h2>Kiểm tra nhanh</h2><form id="preview-quiz"></form><div id="preview-result" aria-live="polite"></div><hr class="divider"><p>Muốn lưu tiến độ và nhận bài từ giảng viên?</p>${link("register", "Tạo tài khoản miễn phí", true)}</section></div>`;
    const cards = db.flashcards.filter(
      (c) => db.vocabSets.find((s) => s.id === c.setId)?.level === requested,
    );
    const pool = cards.length ? cards : db.flashcards;
    const show = () => {
      const c = pool[index];
      $("#preview-card").innerHTML = back
        ? `<span class="eyebrow">NGHĨA & NGỮ CẢNH</span><h2>${esc(c.meaning)}</h2><p>${esc(c.example)}</p>`
        : `<span class="eyebrow">CHẠM ĐỂ LẬT THẺ</span><h2>${esc(c.word)}</h2><p>${esc(c.phonetic)}</p><small>${esc(c.type)} · ${index + 1}/${pool.length}</small>`;
      $("#prev").disabled = index === 0;
      $("#next").disabled = index === pool.length - 1;
    };
    show();
    $("#preview-card").onclick = () => {
      back = !back;
      show();
    };
    $("#prev").onclick = () => {
      index--;
      back = false;
      show();
    };
    $("#next").onclick = () => {
      index++;
      back = false;
      show();
    };
    $("#pronounce").onclick = () => speak(pool[index].word);
    const q = (db.quizzes.find((q) => q.level === requested) || db.quizzes[0])
      .questions[0];
    $("#preview-quiz").innerHTML =
      `<p>${esc(q.question)}</p>${q.options.map((o, i) => `<label class="option"><input type="radio" name="answer" value="${i}" required>${esc(o)}</label>`).join("")}<button class="btn primary mt">Kiểm tra đáp án</button>`;
    $("#preview-quiz").onsubmit = (e) => {
      e.preventDefault();
      const correct =
        Number(new FormData(e.currentTarget).get("answer")) === q.answer;
      $("#preview-result").innerHTML =
        `<div class="${correct ? "correct" : "incorrect"}"><strong>${correct ? "Chính xác!" : "Cùng xem lại nhé."}</strong><br>Đáp án: ${esc(q.options[q.answer])}<br>${esc(q.explain)}</div>`;
    };
  }
}
