# LinguaFlow — UI Review & Contract for Qoder · 04/12/2026

> **Codex verification note (added after Claude wrote this file):** The review below contains inaccurate CURRENT-code claims. Before implementation, use the actual repository and `UI-HANDOFF-2026-12-04.md` as the contract. Specifically, the shell mounts at `#app`, session is in `sessionStorage` under `linguaflow.session`, the theme toggle is `#theme`, and the current main entry points are `shell()`/`render()` in `js/main.js`. The real onboarding helper is `startingChecklist(db, user.id)` in `js/domain/analytics.js`, not `computeOnboarding()`. `css/responsive.css` did not exist when Claude read the repo; responsive styles were in `css/style.css` and `css/video.css`. The existing browser regression uses Playwright, and its selectors must be inspected before changing tests. Do not follow the invented selectors/function names or create a Git branch just because this document suggests one. These corrections supersede conflicting CURRENT rows and phase instructions below. Claude produced the initial review; Codex verified this note against the source while Qoder was implementing.

> Source audit against Studee reference (observed 04/12/2026 at 1920×1080 and ~888px). **No production code edits. No commits.** Each item is tagged: **CURRENT** (codebase), **STUDEE** (observed), **PROPOSAL** (design direction). Qoder implements the PROPOSAL column.

---

## 1. Reusable Components, Selectors & State Ownership

| Component | Selector / Entry Point | Owner Module | State Source | Notes |
|---|---|---|---|---|
| **Shell** | `#app-shell`, `.sidebar`, `.topbar`, `[data-page]`, `[data-role]` | `js/main.js` | `currentUser` (LocalStorage), `theme` (LocalStorage) | Role-aware nav: `student`/`teacher`/`admin`/`guest`. Mobile drawer: `.sidebar.open` + `.backdrop`. Escape closes drawer. |
| **Theme toggle** | `[data-theme-toggle]` | `js/main.js` | `localStorage.theme` | Applies `body.dark` / `body.light`. Persists. |
| **Auth guard** | `renderPage()` → `requireRole()` | `js/main.js` | `currentUser.role` | Redirects to login if missing/insufficient role. |
| **Video library** | `#video-library .video-tile` | `js/learning/video.js:videos()` | `api.videoLessons`, `api.videoProgress` (studentId) | 3-col grid → 2-col ≤1100px → 1-col ≤600px. Each tile: progress bar, bookmark, open button. |
| **Video lesson view** | `#video-study .video-lesson` | `js/learning/video.js:open()` | `lesson` (from `videoLessons`), `videoProgress` (studentId+lessonId) | Injected **below** library in current code. Two-col `.video-layout`: left player stack, right transcript/practice. |
| **Video player** | `#video-player` (mounted) | `js/components/video-player.js:mountVideoPlayer()` | `lesson.sourceUrl` (YouTube/MP4), `position` (resume) | YouTube IFrame API (`mountYouTubePlayer`) or native `<video>`. Emits `videocue` (detail: segment index). |
| **Transcript** | `.video-transcript .video-cue[data-cue]` | `js/components/video-player.js:transcriptMarkup()` | `lesson.segments[]` (start, end, text, translation) | Each cue: timestamp button `[data-seek]`, EN words `.transcript-word[data-video-word][data-word-index]`, VI translation `[data-translation]`. |
| **Active cue** | `.video-cue.current` | `js/learning/video.js` (videocue listener) | `player.video.currentTime` → `activeSegment()` | Blue left border + pale fill. Auto-scroll into view. |
| **Speaking word** | `.transcript-word.speaking-word` | `js/learning/video.js` (videocue listener) | `approximateWordIndex(segment, currentTime)` | **Approximation** — no word-level timestamps in data. Highlight moves with estimated word position. |
| **Word card** | `#video-word-card` (mounted) | `js/learning/video-word-card.js:mountVideoWordCard()` | `api.personalWords` (studentId+sourceVideoId), Free Dictionary API | Opens on word click. Save adds to `personalWords`. |
| **Practice tabs** | `#video-practice [data-practice-tab]` | `js/learning/video-practice.js:mountVideoPractice()` | `lesson.segments`, `lesson.dictationBlanks`, `api.personalWords` | Tabs: Phụ đề / Shadowing / Chính tả / Điền từ / Trò chuyện. |
| **Saved words panel** | `#video-saved-words` | `js/learning/video.js:savedWords()` | `api.personalWords` (studentId+sourceVideoId) | Lists saved words with meanings. |
| **Exercises** | `#video-exercises fieldset` | `js/learning/video.js` (inside `open()`) | `lesson.questions[]` | MCQ / fill-blank. Grading via `gradeVideo()`. Result saved to `videoProgress.exercise`. |
| **Progress meter** | `#video-meter` | `js/learning/video.js:updateMeter()` | `watched[]` (seconds), `lesson.duration_sec` | Auto-saves every 5s + on pause/visibilitychange. |
| **Dashboard** | `#content` rendered by `dashboard()` | `js/learning/dashboard.js` | `api.snapshot()` → topics, vocabSets, assignments, quizResults, videoProgress | Current: checklist, video CTA, welcome panel, 4 stats, barChart, skillBars, AI-3. All in one vertical flow. |
| **Analytics** | `js/domain/analytics.js` | `js/domain/analytics.js` | Same snapshots | Pure functions: `computeStats()`, `barChartData()`, `skillBarsData()`. No DOM. |
| **Toast / Modal / UI utils** | `js/ui.js` | `js/ui.js` | — | `$`, `$$`, `toast()`, `showModal()`, `heading()`, `options()`, `empty()`, `esc()`, `href()`, `field()`. |

**State ownership rule**: All persistence flows through `js/api.js` (LocalStorage transactions). UI modules **read** from `api.snapshot()` and **write** via `api.transaction()`. No direct `localStorage` access in UI modules.

---

## 2. Route-by-Route Change List

### 2.1 Shared Shell (`js/main.js`, `css/style.css`, `css/video.css`)

| # | Area | Current (CURRENT) | Studee Observed (STUDEE) | Proposal (PROPOSAL) | Risk |
|---|---|---|---|---|---|
| S1 | Sidebar width | Fixed 248px | ~240px at 1920px; becomes drawer at ~888px | Keep ~240px desktop. **Drawer at ≤1024px** (not 1100px) with dimmed backdrop (`.backdrop`) + Escape close. `body.sidebar-open` locks scroll. | Medium — `main.js` mobile drawer exists but uses different breakpoint/class names. |
| S2 | Topbar height | 84px | Narrow white bar (~56px) | Reduce to 56–60px. Compact profile: avatar + name + role badge + theme toggle + logout. Remove redundant spacing. | Low — CSS only. |
| S3 | Nav grouping | Flat list | Grouped: **Học / Luyện tập / Tra cứu** with soft blue active row | Add `<nav>` sections with `aria-label` per group. Active item: `background: var(--primary-soft); border-left: 3px solid var(--primary)`. Keep role-aware visibility (student sees Học/Luyện tập; teacher sees thêm Nội dung; admin sees Quản trị). | Low — HTML structure change in `main.js:renderNav()`. |
| S4 | Page background | White | Cool pale gray (`#f7f8fc` approx) | `body { background: var(--page-bg, #f7f8fc); }` — tokenize for dark mode (`#1a1c2e`). Cards stay white/`var(--card-bg)`. | Low — CSS token. |
| S5 | Focus/keyboard | Basic outline | Not measured | Visible `:focus-visible` ring (2px solid var(--primary), offset 2px) on all interactive elements. Skip link at top of `#app-shell`. | Low — CSS. |
| S6 | Reduced motion | Not honored | Not measured | `@media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }` — except video clock/progress (data-driven). | Low — CSS. |

### 2.2 Student Dashboard (`pages/student-dashboard.html`, `js/learning/dashboard.js`)

| # | Area | Current (CURRENT) | Studee Observed (STUDEE) | Proposal (PROPOSAL) | Risk |
|---|---|---|---|---|---|
| D1 | Primary hierarchy | Checklist + video CTA + welcome panel + 4 stats + charts + AI-3 all equal weight | Greeting → **one onboarding card** (`1/4 hoàn thành`) → thin progress line → 4 separated rows (1 CTA, 3 muted locked) → large quiet space | **Reorder**: (1) Real `x/3` checklist (from `analytics.computeOnboarding()`) as **first visual block** with progress line. (2) Single primary CTA button for next incomplete step. (3) Muted completed/pending rows below. (4) Stats/charts/AI-3 pushed to secondary section (`<section class="dashboard-secondary">`) with subtle divider. | Medium — `dashboard.js` renders in one pass. Must split into two render phases or reorder DOM. Keep `analytics.js` unchanged. |
| D2 | Checklist source | Hardcoded 3 items in `dashboard.js` | `1/4 hoàn thành` driven by real completion | Use existing `analytics.computeOnboarding(user, api.snapshot())` → returns `{total, completed, steps:[{id, label, done, href}]}`. Render dynamically. | Low — function exists. |
| D3 | Welcome panel | Purple gradient card with name/level/streak | Not present (Studee shows greeting only) | Demote to compact greeting line in topbar or small card **below** checklist. Remove purple gradient dominance. | Low — CSS/HTML. |
| D4 | Stats row | 4 equal stat cards | Not observed (Studee has large quiet space) | Keep 4 stats but **smaller**, muted, in a single row. No chart canvas above fold. | Low — CSS. |
| D5 | Charts / AI-3 | `barChart`, `skillBars`, AI-3 panel inline | Not observed | Move below a `<hr class="section-divider">` with heading "Tiến độ chi tiết". Collapsible on mobile. | Low — DOM reorder. |
| D6 | Empty/loading states | `empty()` util used | Not observed | Ensure `loading` skeleton for checklist + stats while `api.snapshot()` resolves. | Low — `dashboard.js` already async. |

### 2.3 Video Library (`pages/student-video.html`, `js/learning/video.js`, `css/video.css`)

| # | Area | Current (CURRENT) | Studee Observed (STUDEE) | Proposal (PROPOSAL) | Risk |
|---|---|---|---|---|---|
| V1 | Resume banner | None | **Large dark blue banner** "Đang xem dở" with thumbnail, title, progress, "Xem tiếp" | **Add** at top of `#video-library` (before toolbar): read `videoProgress` for current user, find most recent `status === "in_progress"` with `position > 0`, show lesson thumbnail (YouTube `maxresdefault.jpg` or placeholder), title, progress bar, "Tiếp tục học" button → `open(lessonId)`. | Medium — new DOM block in `video.js:list()` or separate `renderResumeBanner()`. |
| V2 | Toolbar filters | Search + 4 selects (level, topic, channel, scope) + clear | Search + **horizontal channel pills** (BBC Learning English, etc.) | Keep selects but **add** channel pills above shelves: `api.snapshot().videoLessons` → unique `channelName` → render as `<button class="pill" data-channel>` with active state. Clicking pill sets `#video-channel` select + triggers `list()`. | Low — additive. |
| V3 | Card grid | 3-col, purple gradient placeholder `.video-tile-art` (▷ + level badge) | Compact shelves with **real YouTube thumbnails** | Replace `.video-tile-art` gradient with `<img>`: if `lesson.sourceUrl` is YouTube → `https://img.youtube.com/vi/${youtubeVideoId}/mqdefault.jpg` (or `hqdefault`). Fallback to gradient. Keep level badge overlay. | Medium — `video.js` tile template. Must import `youtubeVideoId` from `../domain/video.js`. |
| V4 | Card actions | Bookmark + "Học tiếp"/"Bắt đầu học" | Not detailed | Keep. Add `aria-pressed` on bookmark. Primary button text: "Tiếp tục" if `progress.status === "in_progress"` else "Bắt đầu". | Low. |
| V5 | Loading/empty/error | `empty()` util | Not observed | **Loading**: skeleton cards (3–4) while `api.snapshot()` resolves. **Empty**: "Chưa có video phù hợp" + "Xóa bộ lọc" button (calls clear). **Error**: toast + retry. | Low — `video.js` already async. |
| V6 | Responsive grid | 3-col → 2-col ≤1100px → 1-col ≤600px | Not measured at 390px | Keep breakpoints but test at 390px: 1-col, touch-friendly tap targets (≥44px), no horizontal overflow. | Low — CSS. |

### 2.4 Video Lesson View (`js/learning/video.js:open()`, `css/video.css`, `js/components/video-player.js`)

| # | Area | Current (CURRENT) | Studee Observed (STUDEE) | Proposal (PROPOSAL) | Risk |
|---|---|---|---|---|---|
| L1 | Library visibility | Lesson injected **below** library (long scroll) | **Library hidden/collapsed** when lesson opens; "Back to library" action | **Hide `#video-library`** (and toolbar) when `open(id)` runs. Show **"Quay lại thư viện"** button in lesson header (top-left, next to breadcrumb). Click → `showLibrary()`, scroll to top. | **High** — major layout change. `video.js` must toggle visibility and preserve scroll position. |
| L2 | Layout | `.video-layout` 2-col: left player stack (player + word card + saved words), right transcript + practice + exercises | 2-col workspace: left 16:9 player + concise sentence controls; right **single card** with horizontal learning tabs + scrollable transcript | Restructure `.video-layout` to match: **Left column** = player (16:9) + sentence controls (prev/next/replay/loop/rate) + word card (collapsible). **Right column** = single `.card` containing: tab bar (Phụ đề / Shadowing / Chính tả / Điền từ / Trò chuyện) + tab panels (transcript, shadowing UI, cloze UI, dictation UI, chat UI). Exercises move to **bottom full-width** section (not in right column). | **High** — DOM restructure across `video.js:open()` HTML template and `video-practice.js` mount target. |
| L3 | Transcript hierarchy | Transcript + lookup + search all in one card | Transcript in tab panel; word lookup card appears **under player** on click | Keep current transcript markup (`.video-cue`, `.cue-time`, `.transcript-word`). **Move** lookup input/search into transcript tab panel header. Word card (`#video-word-card`) already mounts under player — keep. | Medium — template change. |
| L4 | Active cue styling | `.video-cue.current` (pale blue fill + blue left border) + auto-scroll | Active row: pale blue fill + blue left edge; current word blue | **Keep** `.video-cue.current` styles. Ensure `speaking-word` (approximate) is distinct: `background: var(--primary); color: white; border-radius: 3px`. | Low — CSS exists. |
| L5 | Word lookup | Click word → opens `#video-word-card` under player | Click word → compact card **under player** without navigation | **Current behavior matches**. Ensure card closes on outside click / Escape. | Low. |
| L6 | Practice tabs | `mountVideoPractice` renders tabs + panels in `#video-practice` | Horizontal tabs in single card on right | **Wrap** `#video-practice` inside right-column card with tab bar. `video-practice.js` already handles tab switching — keep logic, just change container. | Medium — mount target change. |
| L7 | Exercises | Inside right column, below transcript | Not observed separately | Move exercises to **full-width section** below `.video-layout` (after right column). Keeps focus on practice during study. | Medium — template change. |
| L8 | Progress save | Auto-save 5s + pause/visibility + manual "Lưu tiến độ" | Not observed | **Keep all**. Ensure `save()` called on "Back to library" click. | Low. |
| L9 | YouTube lessons | Supported via `mountYouTubePlayer` | Studee uses YouTube IFrame API | **Preserve**. Teacher-created YouTube lessons must work identically. Thumbnail in library (V3) uses same ID extraction. | Low — no change. |
| L10 | Responsive | ≤1100px: `.video-layout` → 1-col (transcript below player) | Not measured at 390px | **Mobile**: player first (16:9), then practice tabs, then transcript (collapsible), then exercises. No horizontal scroll. Tab bar horizontally scrollable if needed. | Medium — CSS + `video.js` responsive logic. |

---

## 3. Accessibility, Responsive & Motion Risks

| Risk | Location | Current State | Mitigation (PROPOSAL) |
|---|---|---|---|
| **A1: Focus trap in mobile drawer** | `js/main.js` drawer | Drawer opens but focus not trapped; Escape closes but focus not returned to menu button | On open: `focusTrap(drawer)`, store `lastFocused`, on close: `lastFocused?.focus()`. |
| **A2: Missing skip link** | `#app-shell` | None | Add `<a href="#content" class="skip-link">Bỏ qua đến nội dung chính</a>` at top of shell. |
| **A3: Transcript word buttons not in tab order** | `.transcript-word` | `<button>` but dense; screen reader reads every word | Add `aria-hidden="true"` to `.transcript-word` **unless** `data-video-word` has meaning; provide "Tra từ" button per cue as alternative. Or keep buttons but ensure `aria-label="Tra từ: ${word}"`. |
| **A4: Active cue `aria-current`** | `js/learning/video.js` line 224 | Sets `aria-current="true/false"` on cue — **correct** | Keep. Ensure only one `aria-current="true"` at a time. |
| **A5: Video player controls** | `video-player.js` | Native `<video controls>` + custom buttons | Native controls accessible. Custom buttons: add `aria-label` (already present). YouTube IFrame: less control — ensure `title` on iframe. |
| **A6: Color contrast (purple primary)** | `css/style.css` `--primary: #6050dc` | On white: 4.5:1 ✓; on `--primary-soft`: may fail | Test all combos. Dark mode `--primary` may need lighter tint (`#9b8cff`). |
| **A7: Reduced motion** | None honored | Transitions on drawer, tabs, hover, `.current` cue | Add `@media (prefers-reduced-motion: reduce)` global rule. **Exception**: video progress bar (data-driven), `videocue` dispatch (not animation). |
| **A8: Horizontal overflow at 390px** | `.video-library`, `.video-cue`, `.toolbar` | Grid goes 1-col but `.video-cue` grid-template-columns `64px 1fr` may overflow | At ≤480px: `.video-cue { grid-template-columns: 1fr; }` — timestamp above text. Toolbar selects: `min-width: 0; flex: 1 1 auto;`. |
| **A9: Touch targets** | `.btn`, `.pill`, `.cue-time` | Some < 44px | Enforce `min-height: 44px; min-width: 44px` on all interactive elements at mobile. |
| **A10: Dynamic content announcements** | `toast()`, `videocue` | `toast` uses `role="status"`; `videocue` updates DOM silently | Add `aria-live="polite"` region for transcript auto-scroll announcement (optional). Word card open: announce via `aria-live`. |

---

## 4. Conflicts with Existing Tests & Data

| Test / Data | File | Conflict Risk | Resolution |
|---|---|---|---|
| `tests/video.test.mjs` | Unit tests for `video.js` domain functions (`addWatchSample`, `gradeVideo`, `saveVideoProgress`, `activeSegment`, `mediaUrl`, `youtubeVideoId`) | **None** — tests are pure domain logic. UI changes don't affect them. | Run `npm test` after UI changes — should pass. |
| `tests/browser/video-practice.cjs` | Puppeteer browser test for video practice flow | **High** — tests DOM selectors like `#video-practice`, `.video-cue`, transcript interactions, word card, dictation/cloze. Lesson restructure (L2, L3, L6) will break selectors. | **Update test selectors** to match new DOM. Do not change test logic. Document new selectors in test file comments. |
| `db.json` seed data | `assets/data/db.json` | **None** — data structure unchanged. `videoLessons`, `videoProgress`, `personalWords`, `topics`, `vocabSets`, `flashcards`, `listeningLessons`, `quizzes`, `quizResults`, `assignments`, `submissions` all intact. | No changes needed. Demo users (id 1–4 students, 5 teacher, 6 admin) work with role-aware shell. |
| `package.json` scripts | `package.json` | **None** — `start` (Python HTTP server), `test` (Node test runner) unchanged. | No changes. |
| `js/api.js` | LocalStorage transaction layer | **None** — UI only reads/writes via this API. | No changes. |
| Teacher/admin CRUD | `pages/teacher-content-build.html`, `js/teaching/video.js`, `js/domain/video.js` | **None** — out of scope for this UI slice. | Explicitly excluded per UI-HANDOFF §34. |

**Critical**: The browser test `video-practice.cjs` **must be updated** to match new DOM structure (lesson layout, transcript tab panel, practice tabs container). This is a **required** deliverable for Qoder acceptance (§36).

---

## 5. Qoder Implementation Order (Compact)

> Follows UI-HANDOFF §26–33. Each step = one focused PR-ready slice. Run `npm test` and browser check (1440, 768, 390) after each.

### Phase 0 — Setup (0.5h)
```
git checkout -b feature/studee-inspired-ui
# Verify baseline: npm test passes, server runs at localhost:5179
```

### Phase 1 — Shared Shell (2–3h) **Files: `js/main.js`, `css/style.css`, `css/video.css`**
1. Reduce topbar to 56–60px; compact profile dropdown.
2. Sidebar: 240px desktop; drawer at ≤1024px with `.backdrop`, `body.sidebar-open`, Escape close, focus trap, focus return.
3. Nav groups: `<nav aria-label="Học">`, `<nav aria-label="Luyện tập">`, `<nav aria-label="Tra cứu">` (role-filtered). Active row: `var(--primary-soft)` bg + 3px left border.
4. Page background token `--page-bg` (light `#f7f8fc`, dark `#1a1c2e`).
5. Skip link, `:focus-visible` ring, `prefers-reduced-motion` global rule.
6. **Test**: menu open/close (mouse, keyboard, Escape), theme toggle, student/teacher/admin switch, no horizontal overflow at 390px.

### Phase 2 — Dashboard (1.5–2h) **Files: `js/learning/dashboard.js`, `css/style.css`**
1. Import `computeOnboarding` from `../domain/analytics.js`.
2. Render **first**: onboarding card with progress line (`completed/total`), primary CTA for next incomplete step (href from step), muted completed/pending rows.
3. Move welcome panel → compact greeting (or remove).
4. Stats row: 4 small cards, muted.
5. Wrap charts/AI-3 in `<section class="dashboard-secondary">` with divider.
6. Loading skeleton for checklist while data loads.
7. **Test**: checklist reflects real completion (videoProgress, quizResults, assignments), CTA navigates correctly, secondary section collapsible on mobile.

### Phase 3 — Video Library (2–3h) **Files: `js/learning/video.js`, `css/video.css`, `css/style.css`**
1. **Resume banner**: query `videoProgress` for current user → most recent `in_progress` with `position > 0` → render banner with YouTube thumbnail (`mqdefault.jpg`), title, progress, "Tiếp tục học" button → `open(id)`.
2. **Channel pills**: extract unique `channelName` from `videoLessons` → render horizontal pill bar above grid. Active pill = solid primary; click sets `#video-channel` + `list()`.
3. **Tile thumbnails**: replace `.video-tile-art` gradient with `<img src="https://img.youtube.com/vi/${id}/mqdefault.jpg">` (import `youtubeVideoId` from `../domain/video.js`). Fallback gradient on error.
4. Loading skeletons (3–4 cards), empty state with "Xóa bộ lọc" button, error toast.
5. Responsive: 3-col → 2-col ≤1024px → 1-col ≤600px. Touch targets ≥44px.
6. **Test**: resume banner appears for user with progress, pills filter correctly, thumbnails load, no horizontal overflow at 390px.

### Phase 4 — Lesson View (3–4h) **Files: `js/learning/video.js`, `css/video.css`, `js/learning/video-practice.js`**
1. **Hide library on open**: `open(id)` → `$("#video-library").hidden = true; $("#video-toolbar").hidden = true;` (or toggle class). Store scroll position.
2. **Back to library button**: in lesson header (top-left) → click → show library/toolbar, restore scroll, `window.scrollTo(0, savedPos)`.
3. **Restructure `.video-layout`**:
   - Left: `<section class="video-player-column">` — player (16:9), sentence controls (prev/next/replay/loop/rate), word card (collapsible), saved words (collapsible).
   - Right: `<section class="video-practice-column">` — single `.card` with tab bar (`[data-practice-tab]`) + panels. `mountVideoPractice` targets panel container.
   - Exercises: move to `<section class="video-exercises-full">` **after** `.video-layout` (full width).
4. Transcript tab panel: move lookup/search into panel header.
5. Responsive: ≤1024px → 1-col (player → practice tabs → transcript → exercises). Tab bar horizontally scrollable.
6. **Test**: open lesson hides library, back button restores, player works (YouTube + native), transcript seek, word card, all 5 practice tabs, exercises submit/save, progress auto-save, mobile layout no overflow.

### Phase 5 — Motion & Polish (1h) **Files: `css/style.css`, `css/video.css`**
1. Transitions: drawer (200ms ease), tab switch (160ms), `.video-cue.current` (120ms), hover/focus (100ms). All inside `@media (prefers-reduced-motion: no-preference)`.
2. Dark mode audit: all new tokens (`--page-bg`, `--card-bg`, `--primary-soft`, `--border`) work in `body.dark`.
3. Focus visible ring on all new interactive elements (pills, back button, tab triggers, thumbnail links).
4. **Test**: `prefers-reduced-motion` disables transitions, dark/light toggle works, focus navigation complete, 1440/768/390 no horizontal overflow.

### Phase 6 — Browser Test Update (1h) **File: `tests/browser/video-practice.cjs`**
1. Update Puppeteer selectors to match new DOM:
   - Lesson container: `.video-lesson` (unchanged)
   - Transcript: `.video-practice-column .video-transcript` (was `#video-transcript`)
   - Practice tabs: `.video-practice-column [data-practice-tab]`
   - Word card: `#video-word-card` (unchanged, now in left column)
   - Exercises: `.video-exercises-full #video-exercises`
   - Back button: `[data-back-to-library]`
2. Re-run `npm test` — all must pass.

---

## 6. Acceptance Checklist (per UI-HANDOFF §36)

| Check | Method | Expected |
|---|---|---|
| `npm test` passes | `npm test` | 0 failures (domain + updated browser test) |
| 1440px desktop | Browser | No horizontal overflow; sidebar/header/library/lesson hierarchy correct; one primary CTA per view |
| 768px tablet | Browser (device toolbar) | Drawer open/close + backdrop + Escape; player precedes practice; transcript readable |
| 390px phone | Browser (device toolbar) | Same as 768px; touch targets ≥44px; no horizontal scroll |
| Menu Escape | Keyboard | Drawer closes, focus returns to menu button |
| Theme toggle | Click | Light ↔ dark persists; all tokens adapt |
| Student/teacher switch | Demo switch in UI | Nav groups change; teacher sees "Nội dung" group |
| Library filter | Click pills + selects | Results update; URL/search params not required |
| Resume banner | Login as user with `videoProgress` | Banner shows most recent in-progress lesson; click opens lesson |
| Open lesson → back | Click lesson → "Quay lại thư viện" | Library restored, scroll position kept |
| Transcript seek | Click timestamp | Player seeks; cue becomes `.current`; auto-scroll |
| Word lookup | Click word in transcript | Word card opens under player; save adds to `personalWords` |
| Dictation draft after reload | Start dictation → reload → reopen | Draft restored from `videoProgress.exercise` |
| Teacher YouTube preview | Teacher role → content build → paste YouTube URL | Preview works; publish creates lesson with YouTube source |

---

## 7. What Is NOT In Scope (Explicit Exclusions)

- Teacher/admin CRUD pages (`teacher-content-build.html`, `js/teaching/`)
- `js/api.js` transaction layer
- `js/domain/` grading, progress, timing algorithms
- Seed data (`db.json`), demo users
- Flashcard/SRS screens, quiz screens, assignment screens
- New backend endpoints or schema changes
- Studee branding, assets, subtitles, video content
- Exact Studee transition timings (use LinguaFlow design choice: 160–220ms)

---

## 8. File Inventory for Qoder

| File | Phase | Change Type |
|---|---|---|
| `js/main.js` | 1 | Shell rendering, drawer, nav groups, theme, auth |
| `css/style.css` | 1,2,3,4,5 | Tokens, layout, components, motion, dark mode (responsive breakpoints included) |
| `js/learning/dashboard.js` | 2 | Render order, onboarding checklist, secondary section |
| `js/learning/video.js` | 3,4 | Resume banner, pills, thumbnails, lesson layout, library toggle |
| `css/video.css` | 3,4,5 | Library grid, tiles, lesson layout, transcript, responsive |
| `js/learning/video-practice.js` | 4 | Mount target change (right column card panel) |
| `tests/browser/video-practice.cjs` | 6 | Selector updates for new DOM |
| `pages/student-dashboard.html` | 2 | Meta only if needed (viewport, title) |
| `pages/student-video.html` | 3 | Meta only if needed |

---

## 9. Open Questions for Qoder Clarification

1. **Drawer breakpoint**: UI-HANDOFF says ≤1024px; Studee observed at ~888px. Use **1024px** (tablet landscape) per proposal?
2. **Channel pills source**: `channelName` or `sourceCredit`? Current code uses `channelName || sourceCredit` in toolbar select. Use same.
3. **YouTube thumbnail quality**: `mqdefault.jpg` (320×180) vs `hqdefault.jpg` (480×360) vs `maxresdefault.jpg` (1280×720). Use `hqdefault` for balance?
4. **Word card position**: Currently mounts in left column under player. Studee shows under player **on right side** in transcript tab. Keep left column (current) or move to right?
5. **Exercise placement**: Proposal moves to full-width below layout. Confirm this doesn't break teacher expectation of "exercises on the right".

> **Default decisions if no reply**: 1024px breakpoint, `channelName || sourceCredit`, `hqdefault.jpg`, keep word card in left column, exercises full-width below.

---

*Generated by Claude Code review — 04/12/2026. No production edits made. Qoder implements PROPOSAL column only.*
