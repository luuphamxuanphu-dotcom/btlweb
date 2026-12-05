import { api } from "./api.js";
import { $, $$, esc, href, toast, empty, confirmAction, icon } from "./ui.js";
import { renderGuest } from "./modules/guest.js";
import { renderStudent } from "./modules/student.js";
import { renderTeacher } from "./modules/teacher.js";
import { renderAdmin } from "./modules/admin.js";
const page = document.body.dataset.page,
  role = document.body.dataset.role;
const navigation = {
  student: [
    {
      label: "Học",
      items: [
        ["student-dashboard", "Tổng quan", "home"],
        ["student-video", "Học qua video", "video"],
      ],
    },
    {
      label: "Luyện tập",
      items: [
        ["student-talk", "Talk with LinguaFlow", "mic"],
        ["student-pronunciation", "Luyện phát âm", "volume"],
        ["student-listening", "Luyện nghe", "headphones"],
        ["student-reading", "Luyện đọc", "bookOpen"],
        ["student-quiz", "Quiz & kiến thức", "checks"],
      ],
    },
    {
      label: "Luyện tập thêm",
      collapsible: true,
      items: [
        ["student-flashcard", "Thẻ từ vựng", "cards"],
        ["student-grammar", "Ngữ pháp", "layers"],
        ["student-submission", "Bài tập của tôi", "clipboard"],
      ],
    },
    {
      label: "Tra cứu",
      items: [["student-dictionary", "Từ điển", "search"]],
    },
  ],
  teacher: [
    {
      label: "Lớp học",
      items: [["teacher-dashboard", "Tổng quan lớp học", "chart"]],
    },
    {
      label: "Học liệu",
      items: [
        ["teacher-vocab-manage", "Quản lý từ vựng", "book"],
        ["teacher-content-build", "Xây dựng học liệu", "layers"],
      ],
    },
    {
      label: "Đánh giá",
      items: [
        ["teacher-assignment", "Giao bài tập", "clipboard"],
        ["teacher-grading", "Chấm bài & phản hồi", "checks"],
      ],
    },
  ],
  admin: [
    {
      label: "Hệ thống",
      items: [
        ["admin-dashboard", "Tổng quan hệ thống", "chart"],
        ["admin-user-management", "Người dùng", "users"],
      ],
    },
    {
      label: "Cấu hình",
      items: [["admin-config", "Cấu hình học tập", "settings"]],
    },
  ],
};
const navItems = (name) => navigation[name].flatMap((group) => group.items);
const navMarkup = (groups, currentPage) =>
  groups
    .map((group) => {
      const links = group.items
        .map(
          ([slug, name, iconName]) =>
            `<a class="nav-link ${currentPage === slug ? "active" : ""}" ${currentPage === slug ? 'aria-current="page"' : ""} href="${href(slug)}"><span class="nav-icon">${icon(iconName)}</span>${name}</a>`,
        )
        .join("");
      if (group.collapsible)
        return `<details class="nav-group nav-fold" ${group.items.some(([slug]) => slug === currentPage) ? "open" : ""}><summary class="nav-label">${group.label}</summary>${links}</details>`;
      return `<div class="nav-group"><p class="nav-label">${group.label}</p>${links}</div>`;
    })
    .join("");
const roleNames = {
  guest: "Khách",
  student: "Sinh viên",
  teacher: "Giảng viên",
  admin: "Quản trị viên",
};
export const brand = `<a class="brand" href="${href("index")}"><span class="brand-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4.5 14c3.2-5.6 10.4-6.8 15-3.4"/><path d="M4.5 9.2c3.2-4.4 10.4-5.1 15-2"/><path d="M8.2 18.6c3 1.2 6 1.1 8.6-.1"/></svg></span>LinguaFlow<span class="brand-dot">.</span></a>`;
function getSession() {
  try {
    return JSON.parse(sessionStorage.getItem("linguaflow.session"));
  } catch {
    return null;
  }
}
export function login(user) {
  sessionStorage.setItem("linguaflow.session", JSON.stringify({ id: user.id }));
  location.href = href(`${user.role}-dashboard`);
}
function shell(user, db) {
  const nav = navigation[role],
    current = navItems(role).find((n) => n[0] === page);
  const firstName = user.name.split(" ").at(-1);
  const initials = user.name
    .split(" ")
    .slice(-2)
    .map((s) => s[0])
    .join("");
  $("#app").innerHTML =
    `<aside class="sidebar" id="app-sidebar"><button class="icon-btn sidebar-close" aria-label="Đóng điều hướng">×</button>${brand}<nav aria-label="Điều hướng ${roleNames[role]}">${navMarkup(nav, page)}</nav><div class="sidebar-foot"><span class="small">BTL-07 · CSE122</span><span class="small">Nguyên mẫu frontend · Nhóm 3 SV</span></div></aside><button class="sidebar-backdrop" type="button" aria-label="Đóng điều hướng" tabindex="-1"></button><div class="workspace"><header class="topbar"><div class="row topbar-left"><button class="icon-btn mobile-menu" aria-label="Mở hoặc đóng điều hướng" aria-controls="app-sidebar" aria-expanded="false">${icon("menu")}</button><span class="topbar-title">${current?.[1] ?? "Không gian học tập"}</span></div><div class="row topbar-actions"><label class="sr-only" for="demo-user">Chuyển tài khoản demo</label><select id="demo-user" class="demo-select" title="Đổi vai trò demo"><option value="">Đổi vai trò demo</option>${db.users
      .filter((u) => u.status === "active")
      .map(
        (u) =>
          `<option value="${u.id}">${esc(u.name)} · ${roleNames[u.role]}</option>`,
      )
      .join(
        "",
      )}</select><div class="profile"><span class="profile-greeting">Chào ${esc(firstName)}</span><span class="avatar" title="${esc(user.name)} · ${roleNames[role]}">${esc(initials)}</span></div><button class="icon-btn" id="theme" aria-label="Đổi sáng tối">${icon("moon")}</button><button class="icon-btn" id="logout" aria-label="Đăng xuất" title="Đăng xuất">${icon("logout")}</button></div></header><main id="main"><div id="content"></div><div class="demo-bar"><span>Mock API · Dữ liệu lưu trên trình duyệt này</span><button id="simulate-error">Thử trạng thái lỗi</button><button id="reset-db">Khôi phục dữ liệu mẫu</button></div></main></div>`;
  $("#demo-user").onchange = (event) => {
    const selected = db.users.find((u) => u.id === Number(event.target.value));
    if (selected) login(selected);
  };
  $("#logout").onclick = () => {
    sessionStorage.removeItem("linguaflow.session");
    location.href = href("index");
  };
  $(".topbar .mobile-menu").onclick = () =>
    setNavOpen(!$(".sidebar").classList.contains("open"), true);
  $("#simulate-error").onclick = () => {
    api.simulateError();
    render();
  };
  $("#reset-db").onclick = () =>
    confirmAction(
      "Khôi phục dữ liệu mẫu?",
      "Các thay đổi trên trình duyệt này sẽ bị thay thế bằng dữ liệu ban đầu.",
      async () => {
        await api.reset();
        await render();
        toast("Đã khôi phục dữ liệu mẫu.");
      },
    );
  $(".sidebar-close").onclick = () => setNavOpen(false, true);
  $(".sidebar-backdrop").onclick = () => setNavOpen(false, true);
  bindTheme();
}
// Drawer chỉ tồn tại ở màn hẹp; vẫn giữ trạng thái aria cho nút mở.
function setNavOpen(open, focus = false) {
  const sidebar = $(".sidebar"),
    toggle = $(".topbar .mobile-menu");
  if (!sidebar || !toggle) return;
  sidebar.classList.toggle("open", open);
  document.body.classList.toggle("nav-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  if (open && focus) {
    // Ép style của drawer cập nhật trước khi focus; nếu không, trình duyệt bỏ qua
    // vì phần tử vẫn còn visibility:hidden ở lần tính style trước.
    sidebar.getBoundingClientRect();
    $(".sidebar-close")?.focus();
  } else if (!open && focus) toggle.focus();
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && $(".sidebar")?.classList.contains("open"))
    setNavOpen(false, true);
});
const desktopQuery = window.matchMedia("(min-width: 1025px)");
desktopQuery.addEventListener("change", (event) => {
  if (event.matches) setNavOpen(false);
});
export function bindTheme() {
  const b = $("#theme");
  if (!b) return;
  const sync = () => {
    const dark = document.body.classList.contains("dark");
    b.setAttribute("aria-pressed", String(dark));
    b.innerHTML = icon(dark ? "sun" : "moon");
  };
  sync();
  b.onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "linguaflow.theme",
      document.body.classList.contains("dark") ? "dark" : "light",
    );
    sync();
  };
}
let disposers = [];
function disposeView() {
  disposers.forEach((dispose) => dispose());
  disposers = [];
}
window.addEventListener("pagehide", disposeView);
window.addEventListener("storage", (event) => {
  if (event.key !== "linguaflow.db.v1") return;
  try {
    api.reload();
    if (!$("#sync-banner")) {
      const banner = document.createElement("div");
      banner.id = "sync-banner";
      banner.className = "sync-banner";
      banner.setAttribute("role", "status");
      banner.innerHTML =
        '<span>Có dữ liệu mới từ tab khác. Bản đang soạn chưa bị thay thế.</span><button class="btn sm" id="sync-refresh">Tải dữ liệu mới</button>';
      $("#main")?.prepend(banner);
      $("#sync-refresh").onclick = () => {
        if ($("#modal").open) $("#modal").close();
        render();
      };
    }
    toast("Dữ liệu học tập vừa được cập nhật ở tab khác.");
  } catch (error) {
    toast(error.message);
  }
});
async function render() {
  disposeView();
  document.body.classList.remove("nav-open");
  try {
    document.body.classList.toggle(
      "dark",
      localStorage.getItem("linguaflow.theme") === "dark",
    );
    if (!api.snapshot()) await api.init();
    if (role === "guest") {
      await renderGuest(page, api, login, brand, bindTheme);
      return;
    }
    const db = api.snapshot(),
      session = getSession(),
      user = db.users.find((u) => u.id === session?.id);
    // Chặn truy cập đường dẫn sai vai trò; không tự đăng nhập tài khoản đặc quyền.
    if (!user || user.status !== "active" || user.role !== role) {
      $("#app").innerHTML =
        `<header class="guest-header">${brand}</header><main id="main" class="card" style="max-width:650px;margin:60px auto">${empty("Chọn tài khoản để tiếp tục", "Đây là đăng nhập mô phỏng. Chọn đúng vai trò để mở không gian tương ứng.")}<div class="stack">${db.users
          .filter((u) => u.status === "active" && u.role === role)
          .map(
            (u) =>
              `<button class="btn primary" data-login="${u.id}">${esc(u.name)} · ${roleNames[u.role]}</button>`,
          )
          .join(
            "",
          )}${!db.users.some((u) => u.status === "active" && u.role === role) ? "<p>Không còn tài khoản hoạt động cho vai trò này.</p>" : ""}<a class="btn" href="${href("index")}">Trang chủ</a></div></main>`;
      $$("[data-login]").forEach(
        (b) =>
          (b.onclick = () =>
            login(db.users.find((u) => u.id === Number(b.dataset.login)))),
      );
      return;
    }
    shell(user, db);
    $("#content").innerHTML =
      '<div class="loading" aria-busy="true">Đang tải dữ liệu…</div>';
    await api.list("users");
    const context = {
      api,
      user,
      db: api.snapshot(),
      refresh: render,
      cleanup: (dispose) => disposers.push(dispose),
    };
    if (role === "student") await renderStudent(page, context);
    if (role === "teacher") await renderTeacher(page, context);
    if (role === "admin") await renderAdmin(page, context);
  } catch (error) {
    const target = $("#content") || $("#app");
    target.innerHTML = `<div class="card empty"><h1>Chưa tải được dữ liệu</h1><p class="error-note">${esc(error.message)}</p><button class="btn primary" id="retry">Thử lại</button> <button class="btn" id="recover">Khôi phục dữ liệu mẫu</button></div>`;
    $("#retry").onclick = render;
    $("#recover").onclick = () =>
      confirmAction(
        "Khôi phục dữ liệu?",
        "Các thay đổi đã lưu trên trình duyệt này sẽ bị xóa.",
        async () => {
          await api.reset();
          await render();
        },
      );
  }
}
render();
