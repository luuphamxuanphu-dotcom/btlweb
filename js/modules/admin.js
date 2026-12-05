import {
  $,
  $$,
  esc,
  date,
  badge,
  empty,
  link,
  heading,
  stat,
  field,
  select,
  textarea,
  options,
  chart,
  toast,
  toolbar,
  bindFilters,
  matches,
  showModal,
  confirmAction,
} from "../ui.js";
const roles = [
    { id: "student", name: "Sinh viên" },
    { id: "teacher", name: "Giảng viên" },
    { id: "admin", name: "Quản trị viên" },
  ],
  levels = ["A2", "B1", "B2", "C1"];
export async function renderAdmin(page, { api, user, db, refresh }) {
  const root = $("#content");
  if (page === "admin-dashboard") {
    const entities = [
      "topics",
      "vocabSets",
      "flashcards",
      "listeningLessons",
      "quizzes",
    ];
    root.innerHTML =
      heading(
        "Không gian vận hành LinguaFlow",
        "Quản lý con người, tổ chức học liệu và theo dõi hoạt động hệ thống.",
        link("admin-user-management", "Quản lý tài khoản", true),
      ) +
      `<div class="grid four mb">${stat("Tài khoản", db.users.length, `${db.users.filter((u) => u.status === "active").length} đang hoạt động`, "♙")}${stat(
        "Học liệu",
        entities.reduce((s, k) => s + db[k].length, 0),
        "Chủ đề, bộ từ, thẻ, nghe, quiz",
        "▤",
      )}${stat("Lượt quiz", db.quizResults.length, "Đã hoàn thành", "✓")}${stat("Bài đã nộp", db.submissions.length, `${db.submissions.filter((s) => s.status === "pending").length} đang chờ chấm`, "▧")}</div><div class="dashboard-grid"><section class="card"><div class="card-head"><h2>Hoạt động toàn hệ thống</h2><span class="badge gray">7 ngày</span></div>${chart(db.progressLogs)}<h2 class="mt">Học liệu theo loại</h2><div class="table-wrap"><table><thead><tr><th>Loại</th><th>Tổng số</th><th>Hoạt động</th><th>Lưu trữ</th></tr></thead><tbody>${entities.map((k, i) => `<tr><td>${["Chủ đề", "Bộ từ", "Flashcard", "Bài nghe", "Quiz"][i]}</td><td>${db[k].length}</td><td>${db[k].filter((x) => x.status === "active").length}</td><td>${db[k].filter((x) => x.status === "archived").length}</td></tr>`).join("")}</tbody></table></div></section><aside class="stack"><section class="card"><h2>Phân bố vai trò</h2>${roles.map((r) => `<div class="task row between"><span>${r.name}</span><strong>${db.users.filter((u) => u.role === r.id).length}</strong></div>`).join("")}</section><section class="card"><h2>Mô hình lưu dữ liệu</h2><p>Mock API + LocalStorage. Thay đổi được lưu trên thiết bị hiện tại.</p><p class="small">Không có máy chủ xác thực hoặc đồng bộ giữa các thiết bị.</p>${link("admin-config", "Cấu hình học tập")}</section></aside></div>`;
  } else if (page === "admin-user-management") {
    root.innerHTML =
      heading(
        "Người dùng & quyền truy cập",
        "Tạo tài khoản, phân vai trò, gán cấp độ và quản lý vòng đời tài khoản.",
        `<button class="btn primary" id="create">+ Thêm người dùng</button>`,
      ) +
      toolbar(
        `<select id="role-filter" aria-label="Lọc vai trò"><option value="">Mọi vai trò</option>${options(roles)}</select><select id="status-filter" aria-label="Lọc trạng thái"><option value="">Mọi trạng thái</option><option value="active">Hoạt động</option><option value="disabled">Vô hiệu hóa</option><option value="archived">Lưu trữ</option></select>`,
      ) +
      `<section class="card table-wrap" id="users-table"></section>`;
    function validateAdmin(row, data) {
      if (
        row.id === user.id &&
        (data.role !== "admin" || data.status !== "active")
      )
        throw Error(
          "Không thể tự thu hồi quyền hoặc khóa tài khoản đang sử dụng.",
        );
      if (
        row.role === "admin" &&
        row.status === "active" &&
        (data.role !== "admin" || data.status !== "active") &&
        db.users.filter((u) => u.role === "admin" && u.status === "active")
          .length <= 1
      )
        throw Error("Hệ thống cần ít nhất một quản trị viên hoạt động.");
      if (
        row.id &&
        data.role !== row.role &&
        (db.assignments.some(
          (a) => a.teacherId === row.id || a.studentIds.includes(row.id),
        ) ||
          db.submissions.some((s) => s.studentId === row.id) ||
          db.quizResults.some((r) => r.studentId === row.id) ||
          db.vocabSets.some((s) => s.ownerId === row.id))
      )
        throw Error(
          "Tài khoản có lịch sử học tập hoặc sở hữu học liệu. Hãy tạo tài khoản mới cho vai trò khác.",
        );
    }
    function edit(row = {}) {
      showModal(
        row.id ? "Chỉnh sửa người dùng" : "Tạo người dùng",
        field(
          "name",
          "Họ và tên",
          row.name,
          "text",
          'required minlength="2" maxlength="70"',
        ) +
          field(
            "email",
            "Email",
            row.email,
            "email",
            'required maxlength="120"',
          ) +
          `<div class="grid two">${select("role", "Vai trò", roles, row.role)}${select("level", "Cấp độ", levels, row.level)}</div>` +
          select(
            "status",
            "Trạng thái",
            [
              { id: "active", name: "Hoạt động" },
              { id: "disabled", name: "Vô hiệu hóa" },
              { id: "archived", name: "Lưu trữ" },
            ],
            row.status || "active",
          ),
        async (data) => {
          data.name = data.name.trim();
          data.email = data.email.trim().toLowerCase();
          if (data.name.length < 2) throw Error("Tên cần ít nhất 2 ký tự.");
          if (
            db.users.some(
              (u) => u.id !== row.id && u.email.toLowerCase() === data.email,
            )
          )
            throw Error("Email này đã tồn tại.");
          validateAdmin(row, data);
          await api.save("users", { id: row.id, ...data });
          toast("Đã lưu người dùng.");
          await refresh();
        },
      );
    }
    function list() {
      const rows = db.users.filter(
        (u) =>
          matches(u, u.name + " " + u.email) &&
          (!$("#role-filter").value || u.role === $("#role-filter").value),
      );
      $("#users-table").innerHTML = rows.length
        ? `<table><thead><tr><th>Người dùng</th><th>Vai trò</th><th>Cấp độ</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${rows.map((u) => `<tr><td><strong>${esc(u.name)}</strong><small>${esc(u.email)}</small></td><td>${roles.find((r) => r.id === u.role)?.name}</td><td>${esc(u.level)}</td><td>${badge(u.status)}</td><td><div class="row"><button class="btn sm" data-edit="${u.id}">Sửa</button><button class="btn sm" data-status="${u.id}" data-next="${u.status === "active" ? "disabled" : "active"}" ${u.id === user.id ? "disabled" : ""}>${u.status === "active" ? "Vô hiệu hóa" : "Kích hoạt"}</button><button class="btn sm danger" data-archive="${u.id}" ${u.id === user.id || u.status === "archived" ? "disabled" : ""}>Lưu trữ</button></div></td></tr>`).join("")}</tbody></table><p class="note">Xóa logic bằng “Lưu trữ” để bảo toàn bài nộp và lịch sử học tập.</p>`
        : empty("Không có người dùng phù hợp");
      $$("[data-edit]").forEach(
        (b) =>
          (b.onclick = () =>
            edit(db.users.find((u) => u.id === Number(b.dataset.edit)))),
      );
      $$("[data-status],[data-archive]").forEach(
        (b) =>
          (b.onclick = () => {
            const id = Number(b.dataset.status || b.dataset.archive),
              row = db.users.find((u) => u.id === id),
              status = b.dataset.next || "archived";
            confirmAction(
              "Cập nhật quyền truy cập?",
              `${row.name}: ${status === "active" ? "kích hoạt lại" : status === "disabled" ? "vô hiệu hóa" : "lưu trữ"} tài khoản.`,
              async () => {
                validateAdmin(row, { ...row, status });
                await api.save("users", { id, status });
                toast("Đã cập nhật tài khoản.");
                await refresh();
              },
            );
          }),
      );
    }
    $("#create").onclick = () => edit();
    bindFilters(list);
    $("#role-filter").onchange = list;
    list();
  } else {
    const tab =
      new URLSearchParams(location.search).get("tab") === "topics"
        ? "topics"
        : "config";
    root.innerHTML =
      heading(
        "Cấu trúc học tập nhất quán",
        "Quản lý chủ đề và mô tả các cấp độ, loại bài luyện trong hệ thống.",
        `<button class="btn primary" id="create">+ Thêm ${tab === "topics" ? "chủ đề" : "cấu hình"}</button>`,
      ) +
      `<div class="tabs"><a href="?tab=config" class="${tab === "config" ? "active" : ""}">Cấp độ & loại bài</a><a href="?tab=topics" class="${tab === "topics" ? "active" : ""}">Chủ đề</a></div>` +
      toolbar() +
      `<section class="card table-wrap" id="config-table"></section><p class="note">A2–C1 và các loại bài chuẩn là mã nghiệp vụ cố định. Có thể sửa mô tả; danh mục bổ sung không tự tạo ra loại màn hình hoặc công cụ chấm mới.</p>`;
    function edit(row = {}) {
      showModal(
        row.id ? "Cập nhật danh mục" : "Thêm danh mục",
        tab === "topics"
          ? field(
              "name",
              "Tên chủ đề",
              row.name,
              "text",
              'required maxlength="80"',
            ) + select("level", "Cấp độ", levels, row.level)
          : select(
              "category",
              "Nhóm",
              [
                { id: "level", name: "Cấp độ" },
                { id: "practice", name: "Loại bài luyện" },
              ],
              row.category,
            ) +
              field(
                "name",
                "Mã định danh",
                row.name,
                "text",
                `required maxlength="50" ${row.id ? "readonly" : ""}`,
              ) +
              textarea(
                "description",
                "Tên hiển thị / mô tả",
                row.description,
                'required maxlength="300"',
              ),
        async (data) => {
          Object.keys(data).forEach((k) => (data[k] = data[k].trim()));
          if (Object.values(data).some((v) => !v))
            throw Error("Không được để trống nội dung.");
          if (
            db[tab].some(
              (r) =>
                r.id !== row.id &&
                r.name.toLowerCase() === data.name.toLowerCase() &&
                (tab === "topics" || r.category === data.category),
            )
          )
            throw Error("Danh mục đã tồn tại.");
          if (row.id && tab === "config" && data.category !== row.category)
            throw Error("Không đổi nhóm của mã đã tạo.");
          await api.save(tab, { id: row.id, ...data });
          toast("Đã lưu danh mục.");
          await refresh();
        },
      );
    }
    function list() {
      const rows = db[tab].filter((r) =>
        matches(r, r.name + " " + (r.description || "")),
      );
      $("#config-table").innerHTML = rows.length
        ? `<table><thead><tr><th>${tab === "topics" ? "Chủ đề" : "Mã định danh"}</th><th>${tab === "topics" ? "Cấp độ" : "Nhóm"}</th><th>Mô tả / trạng thái</th><th>Thao tác</th></tr></thead><tbody>${rows.map((r) => `<tr><td><strong>${esc(r.name)}</strong></td><td>${esc(r.level || (r.category === "level" ? "Cấp độ" : "Loại bài"))}</td><td>${esc(r.description || "")} ${badge(r.status)}</td><td><button class="btn sm" data-edit="${r.id}">Sửa</button></td></tr>`).join("")}</tbody></table>`
        : empty("Chưa có danh mục phù hợp");
      $$("[data-edit]").forEach(
        (b) =>
          (b.onclick = () =>
            edit(db[tab].find((r) => r.id === Number(b.dataset.edit)))),
      );
    }
    $("#create").onclick = () => edit();
    bindFilters(list);
    list();
  }
}
