import { $, href, icon } from "../ui.js";

/* Trang mô phỏng phòng luyện nói 1–1. Chưa nối dịch vụ AI nên toàn bộ
   khu vực thao tác được phủ lớp thông báo "đang phát triển". */
export function talk() {
  $("#content").innerHTML = `<div class="talk-page">
    <div class="talk-stage" inert>
      <nav class="talk-breadcrumb" aria-label="Đường dẫn">
        <span>Talk with LinguaFlow</span>
        <span aria-hidden="true">/</span>
        <strong>Làm quen hàng xóm mới</strong>
      </nav>
      <div class="talk-heading">
        <div>
          <p class="talk-meta">A1 · Chưa bắt đầu · Lượt 0/8 · 0:00 / 5:00</p>
          <h1>Làm quen hàng xóm mới</h1>
        </div>
        <div class="talk-modes" role="group" aria-label="Chế độ luyện nói">
          <button class="btn primary sm" type="button" aria-pressed="true">Nói trực tiếp</button>
          <button class="btn sm" type="button">Nói theo lượt</button>
          <button class="btn sm" type="button">Đổi kịch bản</button>
        </div>
      </div>
      <div class="talk-workspace">
        <section class="card talk-stage-card" aria-label="Khung trò chuyện với AI">
          <div class="talk-scene-head">
            <div class="talk-ai">
              <span class="avatar talk-ai-avatar">AI</span>
              <div>
                <strong>AI · Hàng xóm</strong>
                <small>Bạn vừa chuyển đến chung cư và gặp hàng xóm ở hành lang.</small>
              </div>
            </div>
            <div class="row talk-scene-tools">
              <span class="talk-status"><i aria-hidden="true"></i>Chưa kết nối được</span>
              <button class="btn sm" type="button">Ảnh phủ đề</button>
              <button class="btn sm" type="button">Nghe lại</button>
            </div>
          </div>
          <div class="talk-orb-wrap">
            <button class="talk-orb" type="button" aria-label="Bắt đầu nói">${icon("mic")}</button>
            <p>Nói chuyện trực tiếp với AI — AI trả lời ngay trong lúc nói.<br />Bấm micro để bắt đầu.</p>
          </div>
          <p class="talk-warning">Bạn đã dùng hết lượt nói thử của bản beta.</p>
          <div class="talk-foot">
            <button class="talk-mic" type="button" aria-label="Bật micro">${icon("mic")}</button>
            <div class="talk-wave" aria-hidden="true">
              ${Array.from({ length: 28 }, (_, i) => `<i style="height:${8 + ((i * 7) % 13)}px"></i>`).join("")}
            </div>
            <button class="btn primary" type="button">Thử lại</button>
          </div>
        </section>
        <aside class="stack talk-side">
          <figure class="talk-photo">
            <svg viewBox="0 0 480 240" role="img" aria-label="Minh họa hành lang chung cư">
              <defs>
                <linearGradient id="talk-sky" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#1a5fe0" />
                  <stop offset="1" stop-color="#0c3b91" />
                </linearGradient>
              </defs>
              <rect width="480" height="240" fill="url(#talk-sky)" />
              <rect x="0" y="150" width="480" height="90" fill="#0a2f74" opacity=".65" />
              <g fill="#ffffff" opacity=".85">
                <rect x="34" y="34" width="56" height="46" rx="4" opacity=".28" />
                <rect x="106" y="34" width="56" height="46" rx="4" opacity=".16" />
                <rect x="178" y="34" width="56" height="46" rx="4" opacity=".32" />
                <rect x="250" y="34" width="56" height="46" rx="4" opacity=".16" />
                <rect x="322" y="34" width="56" height="46" rx="4" opacity=".28" />
                <rect x="394" y="34" width="52" height="46" rx="4" opacity=".14" />
                <rect x="66" y="96" width="56" height="46" rx="4" opacity=".14" />
                <rect x="138" y="96" width="56" height="46" rx="4" opacity=".26" />
                <rect x="210" y="96" width="56" height="46" rx="4" opacity=".14" />
                <rect x="282" y="96" width="56" height="46" rx="4" opacity=".3" />
                <rect x="354" y="96" width="56" height="46" rx="4" opacity=".16" />
              </g>
              <path d="M0 196h480v44H0z" fill="#07265f" opacity=".8" />
              <path d="M40 196h400" stroke="#8fb4ff" stroke-width="2" opacity=".45" />
            </svg>
            <figcaption>Ảnh minh họa nội bộ · Không dùng hình ảnh Studee</figcaption>
          </figure>
          <section class="card talk-task">
            <h3>Việc cần làm</h3>
            <ul>
              <li>Chào và nói tên của bạn</li>
              <li>Nói bạn đến từ đâu</li>
              <li>Hỏi hàng xóm một câu về tòa nhà</li>
            </ul>
          </section>
          <section class="card talk-hint">
            <h3>Gợi ý khi bí</h3>
            <p>Bắt đầu nói rồi bấm khi bạn bí câu trả lời.</p>
            <button class="btn soft sm" type="button">${icon("sparkles")} Xin gợi ý</button>
          </section>
          <section class="card talk-fix">
            <h3>Lỗi vừa được sửa</h3>
            <p>Lỗi ngữ pháp và câu sửa sẽ hiện ở đây sau khi kết thúc buổi nói.</p>
          </section>
        </aside>
      </div>
    </div>
    <section class="talk-coming" role="region" aria-labelledby="talk-coming-title">
      <div class="talk-coming-card">
        <span class="talk-coming-icon">${icon("sparkles")}</span>
        <p class="eyebrow">Sắp ra mắt</p>
        <h2 id="talk-coming-title">Tính năng AI đang phát triển</h2>
        <p>
          Phòng luyện nói 1–1 cần kết nối dịch vụ giọng nói và chấm phát âm.
          LinguaFlow đang hoàn thiện phần này; giao diện phía sau là bản mô phỏng.
        </p>
        <div class="talk-coming-actions">
          <a class="btn primary" href="${href("student-dashboard")}">Quay lại tổng quan</a>
          <a class="btn" href="${href("student-video")}">Học qua video</a>
        </div>
        <p class="small muted">Chưa gửi dữ liệu giọng nói ra ngoài. Không dùng phần này để đánh giá kết quả học tập.</p>
      </div>
    </section>
  </div>`;
}
