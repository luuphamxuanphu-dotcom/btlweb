# UI handoff · Claude Code and Qoder · 04/12/2026

Repository: `/Users/nguyenhoadong/Documents/ChatGPT/Web tiếng anh cho giảng viên và sinh viên`.

Read `AGENTS.md` first, then `docs/design/studee-ui-reference-2026-12-04.md`. The user wants LinguaFlow to feel like the observed Studee interface **before** adding a new visual direction. Preserve LinguaFlow branding/content and all functioning business flows. Do not copy Studee source, logo, text, imagery or subtitles.

## Current source map

| Scope | Files to inspect |
|---|---|
| Shared shell and tokens | `js/main.js`, `css/style.css`, `css/extended.css` (`css/responsive.css` is named by the coursework brief but is not present yet) |
| Student dashboard | `pages/student-dashboard.html`, `js/learning/dashboard.js`, `js/domain/analytics.js` |
| Student video library/lesson | `pages/student-video.html`, `js/learning/video.js`, `css/video.css`, `js/components/video-player.js`, `js/components/youtube-player.js` |
| Word and practice states | `js/learning/video-word-card.js`, `js/learning/video-vocabulary.js`, `js/learning/video-practice.js`, `js/learning/video-shadowing.js` |
| Teacher video publication | `pages/teacher-content-build.html`, `js/teaching/video.js`, `js/domain/video.js` |
| Data and checks | `js/api.js`, `assets/data/db.json`, `tests/video.test.mjs`, `tests/browser/video-practice.cjs`, `package.json` |

Important current behavior: teacher can paste a YouTube URL, preview it before transcript, then enter timecoded EN/VI segments and questions and publish. Student YouTube playback uses IFrame API time. Progress, dictation/cloze drafts, saved words and quiz results live in LocalStorage by account. Keep them intact.

## Claude Code task: review and concrete UI contract

Inspect the source map and reference brief. Produce `docs/ai-development/CLAUDE-UI-REVIEW-2026-12-04.md` with: (1) exact reusable components/selectors and state ownership, (2) route-by-route change list for dashboard, video library, lesson and shared shell, (3) accessibility/responsive/motion risks, (4) conflicts with existing tests and data, (5) a compact Qoder implementation order. **Do not edit production JS/CSS or data** in this review task; do not commit/push. Mark each observation as current code, direct Studee observation, or proposal. If workspace access is unavailable, return that limitation and the review in chat without pretending a file was written.

## Qoder task: implement one integrated UI slice

Inspect the same files and Claude's review if present. Implement in this order:

1. Shared shell: lighter topbar/sidebar hierarchy, role aware navigation, compact profile, tablet/mobile drawer/backdrop/Escape; preserve navigation, demo switch, theme and access guard. Scope work mainly to `js/main.js`, `css/style.css`, `css/responsive.css`.
2. Dashboard: make the real x/3 onboarding checklist the first clear action, progress line and muted completed/pending states; tuck charts/AI-3 below. Keep calculations in `js/domain/analytics.js` unchanged unless a verified bug demands a fix.
3. Video library: resume banner from current user's `videoProgress`, search/channel pills, useful thumbnail for YouTube lessons, compact cards. Loading/empty/error states. Use existing `videoLessons` only; do not add external videos automatically.
4. Lesson view: when a video opens, hide/collapse library with a Back to library action; 2-column player/practice layout; tabs and transcript card like the observed hierarchy; preserve sentence seek, repeat, word card, all practice modes, progress save and teacher-created YouTube lessons.
5. Motion: CSS transitions for menu, tabs, hover and active cue; honor `prefers-reduced-motion`; no heavy animation dependency. No exact Studee timing claim.

Files allowed: `js/main.js`, `js/learning/dashboard.js`, `js/learning/video.js`, `css/style.css`, `css/video.css`, related HTML metadata if necessary, and a focused UI test only if it catches a meaningful regression. Create `css/responsive.css` only if a separate file is needed and then link it from the affected HTML pages. Avoid changing `js/api.js`, domain grading/progress, seed JSON, teacher/admin CRUD or other modules. Coordinate file overlap with Claude: Claude's assigned output is documentation only.

Acceptance: `npm test` passes; browser checks at 1440, 768 and 390 px have no horizontal overflow; verify menu Escape, theme, student/teacher switch, library filter, resume/open/back, transcript seek, word lookup, dictation draft after reload and teacher YouTube preview. Record actual results and unresolved issues in `docs/ai-development/QODER-UI-RESULT-2026-12-04.md`. Do not claim tests that did not run. Do not commit, push or publish. Suggested branch `feature/studee-inspired-ui`; suggested commit only after review: `style: refine LinguaFlow learning workspace`.
