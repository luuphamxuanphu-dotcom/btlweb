# LinguaFlow UI direction from Studee · 04/12/2026

Reference: [Studee dashboard](https://www.studee.edu.vn/dashboard), [video library](https://www.studee.edu.vn/practice/video), and a BBC lesson opened in Cốc Cốc on 04/12/2026. This is a visual and interaction reference, not permission to copy Studee branding, code, illustrations, subtitles, or video assets. LinguaFlow keeps its own name and authored curriculum.

## Observed at 1920 × 1080 browser window

| Area | Direct observation | LinguaFlow target |
|---|---|---|
| Shell | White left sidebar about 240 px; narrow white top bar; cool pale gray page background. Navigation grouped as Học / Luyện tập / Tra cứu, active row has soft blue fill. | Shared role aware shell with clear group labels, active state, compact profile and accessible theme button. At the observed narrow browser width (~888 px), sidebar became a menu drawer over a dim backdrop. 390 px was not inspected in this session. |
| Dashboard | Greeting then one main onboarding card, `1/4 hoàn thành`, thin progress line, four separated rows, one direct CTA and muted locked steps. Large quiet space remains below. | Put LinguaFlow's real `x/3` checklist first; keep its existing completion rules, show only the next CTA. Move stats/charts/AI-3 into secondary sections that do not compete with the first action. |
| Video library | Large dark blue `Đang xem dở` banner with thumbnail, title, progress and `Xem tiếp`. Below: search, horizontal channel pills, `Video của bạn`, then compact channel shelves with real thumbnails. Floating `Thêm video từ YouTube` appears for Studee's personal workflow. | Add a resume banner from `videoProgress`, compact filtering and useful thumbnails for approved YouTube URLs. Preserve LinguaFlow's teacher publication workflow; do not introduce student publishing just because Studee has it. |
| Video lesson | Breadcrumb, title/meta/progress above a two column workspace. Left: 16:9 YouTube player, concise sentence controls, saved word chips/card. Right: a single card with horizontal learning tabs and scrollable transcript. | Open a lesson-focused view and give a clear return to library. The current LinguaFlow library remains above the lesson, forcing a long scroll; hide/collapse it while studying. Keep the real player, progress and practice state. |
| Transcript | Each row has timestamp, English and smaller muted Vietnamese. Click timestamp jumped to the sentence and playback started. Active row had pale blue fill and blue left edge; current word was blue. Click word opened a compact word card below the player, without navigating away. | Keep `player.seek()`, word lookup and saved terms already implemented. Active word timing in LinguaFlow is an approximation from sentence times; label it as such until word timestamps exist. |

## Interaction and motion evidence

- Sidebar: at ~888 px, menu button opened an overlay drawer with dimmed page background; closing returned to the dashboard. The transition duration and easing were not measured.
- Channel pills: choosing `BBC Learning English` changed the selected pill to solid blue and replaced the visible shelves with that channel. No separate page navigation was observed.
- Transcript timestamp: clicking `00:02` sought YouTube to that sentence; the row became active and a word in it was highlighted while playback advanced. Auto scroll followed the active sentence.
- Word lookup: clicking `I've` showed a small card under the player and a missing meaning message. A previous click on `about` showed IPA, Vietnamese meaning and pronunciation. Unknown words must not receive fabricated meanings.
- Learning tabs `Phụ đề`, `Shadowing`, `Chính tả`, `Điền từ`, `Trò chuyện` were visible in one row. This session directly viewed the `Phụ đề` pane and a previously open Shadowing state; exact tab transition animation was not measured.

Use restrained CSS transitions for drawer, hover, focus, tab and active cue (suggested 160–220 ms) as a **LinguaFlow design choice**, not a claim about Studee's CSS. Respect `prefers-reduced-motion`; do not animate the video clock or progress value independently from stored data.

## Current local comparison

- `css/style.css` uses `Be Vietnam Pro`, purple `--primary: #6050dc`, 248 px fixed sidebar and 84 px header. The shell is readable but heavier and taller than the observed Studee shell.
- `js/learning/dashboard.js` currently puts checklist, a video CTA card, a purple welcome panel, four stats, charts and AI-3 in one long flow. The user prefers Studee's one-primary-action hierarchy.
- `js/learning/video.js` has search, level/topic/channel/scope filters, a three-column card grid with purple gradient placeholders, then inserts the opened lesson **below** the library. The lesson already has YouTube/MP4 player, tabs, transcript, word lookup and progress.
- `css/video.css` already has active cue, word highlighting and responsive columns. Reuse these states when reworking layout; do not rewrite the timing/progress algorithms.

## Design acceptance

1. Desktop 1440/1920: one visually primary CTA per view; sidebar/header, video library and lesson follow the hierarchy above; no content hidden under sticky regions.
2. Tablet ~768 and phone 390: menu drawer opens/closes with backdrop and keyboard Escape, no horizontal overflow, player precedes practice, transcript remains readable.
3. Click channel/search, resume/open lesson, sentence seek, word card, tab switching and back to library work without resetting student progress.
4. Light/dark, loading, empty, error, disabled and completed states remain legible. Focus outline and reduced-motion preference work.
5. Keep LinguaFlow branding, four roles, 16 core screens, ES6 modules and LocalStorage schema. No Studee asset/source copies or unverified backend claims.
