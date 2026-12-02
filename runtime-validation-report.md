# Runtime Validation Report

**Target:** `D:\skillup-npm-start-ready\course selling pro`  
**Scope:** Phase 3 authentication and dashboard safety

## Summary

| Check | Result | Evidence |
|---|---|---|
| Startup | PASS | `npm start -- --port 4173`; Vite ready in 0.969s and browser opened `http://localhost:4173/` |
| Production build | PASS (exit code 0) | `npm run build` |
| Lint | PASS (exit code 0) | `npm run lint`; 7 warnings, 0 errors |
| Browser auth flows | PASS | Dummy `.invalid` login/register, password recovery, local-storage checks |
| Protected routes | PASS | Fake admin/session keys did not bypass `/dashboard` or `/admin` |
| Responsive checks | PASS | Login/Register and protected-route redirects at 390, 768, 1024, and 1440 px |
| Backend authentication | NOT VERIFIED | No auth provider, backend, or test account is configured |

**Overall:** NEEDS SIGN-OFF — frontend safety behavior passed; production authentication, server authorization, logout, and expiry remain blocked on backend configuration.

## Environment

- Node.js: available, `v22.23.1`
- Docker: unavailable; command is not installed. No Docker-managed service was required for these frontend checks.
- Browser: integrated Playwright browser available. The project has no Playwright dependency or automated test script.
- App: Vite dev server started at `http://localhost:4173/`.

## Browser journeys

1. **Login unavailable path:** submitted a dummy `.invalid` email and dummy password. The page stayed on Login, reported that authentication is unavailable, cleared the password field, and created no recognized auth storage keys.
2. **Password recovery unavailable path:** opened Forgot Password; the page reported that no password service is connected and that nothing changed.
3. **Registration unavailable path:** submitted dummy values. The page stayed on Register, reported no account was created and no credentials were saved, cleared the password field, and created no recognized auth storage keys.
4. **Legacy-key cleanup:** seeded all five recognized legacy auth keys and reloaded the app; startup removed them.
5. **Authorization bypass attempt:** seeded fake admin/session keys, then opened `/dashboard` and `/admin`. Both redirected to Login at all four tested viewport widths (8 route/viewport checks).
6. **Responsive layout:** `/login` and `/register` had no horizontal overflow at 390, 768, 1024, and 1440 px (8 page/viewport checks).

No browser console or page errors were captured during the auth-form flows. No real credentials were used. The dashboard component screens were not rendered because the route guard intentionally redirects all access until a trusted backend exists.

## Limitations and pending validation

- No integration/API tests could run because no backend is configured.
- Real authentication, invalid provider credentials, logout, expired sessions, password reset, server-side role enforcement, and authenticated student/admin journeys are NOT VERIFIED.
- No persistent automated test files were added; browser assertions were run interactively with the integrated Playwright tool.
- No screenshots were refreshed for this phase.
- The lint warnings are in existing unrelated files: `src/components/Footer.jsx`, `src/pages/About.jsx`, `src/pages/OpportunityDetail.jsx`, `src/pages/FollowUs.jsx`, `src/pages/CourseDetail.jsx`, and `src/pages/InternshipsAndPlacements.jsx`.

## Phase 4 — Frontend dashboard preview validation

This phase adds non-production display routes while keeping the real dashboard routes guarded. It supersedes the Phase 3 statement above that dashboard components were not rendered.

| Check | Result | Evidence |
|---|---|---|
| Production build | PASS | `npm run build` exited 0 |
| Lint | PASS with existing warnings | `npm run lint` exited 0; 7 warnings and 0 errors, all in unrelated existing files |
| Preview routes | PASS | `/dashboard-preview` and `/admin-preview` render without sign-in or session creation |
| Responsive layout | PASS | Login, Register, and both previews checked at 390, 768, 1024, and 1440 px; no horizontal overflow |
| Dashboard sections | PASS | All 6 student and 6 admin sections navigated at all four widths (48 section/viewport checks) |
| Search/filter/pagination | PASS | Course/student/application/coupon lists; application status filter options and empty state checked |
| Auth UI | PASS | Password visibility, password confirmation mismatch, unavailable login/register, password clearing, and recovery-unavailable message |
| Storage and authorization | PASS | No password/session persisted; seeded fake admin/session keys did not bypass `/dashboard` or `/admin` |
| Browser console/page errors | PASS | No errors in final dashboard navigation and search/filter checks |
| Backend authentication/actions | NOT VERIFIED | No backend, identity provider, secure test account, or server contracts are configured |

### Demo-only limitations and remaining work

- Preview names, records, activity, course progress, certificates, reminders, metrics, and coupons are fictional.
- Settings and coupon controls affect only temporary in-memory preview state. Nothing is saved or sent to a server.
- `/admin-preview` is publicly reachable and is not authorization. Real account, student, placement, course, certificate, and coupon operations need a future backend with server-side authorization.
- No real authentication, registration, password reset, server-side session, admin authorization, or persisted account changes were tested or claimed.
- Browser flows were interactive; the project has no configured automated test script or Playwright dependency. Full screen-reader/keyboard accessibility review remains.
- No backend, database, authentication provider, dependency, or environment configuration was added. Footer content and functionality were preserved.
- No commit or push was performed; changes remain uncommitted on branch `main`.

## Admin CMS/LMS preview validation

### Build and lint

- **PASS** — `npm run lint` exited 0 with 7 warnings and no errors. Existing warnings remain in Footer, About, OpportunityDetail, InternshipsAndPlacements, FollowUs, and CourseDetail; no CMS source emitted a warning.
- **PASS** — `npm run build` exited 0. Vite emitted `AdminDashboard-CO7OjUmz.js` at 119.63 kB and the main JavaScript chunk at 448.13 kB. No chunk-size warning was emitted.

### Browser behavior and responsive checks

- **PASS** — Visited all 19 CMS sections at 390, 768, 1024, and 1440 px (76 checks). No horizontal overflow, browser console error, or page error was observed.
- **PASS** — Application search returned the matching fictional candidate; the Interview filter returned two sample records. Attempting to delete an opportunity referenced by an application was blocked with a clear relationship message.
- **PASS** — Created six FAQ preview entries to exercise pagination: eight records appeared on page one and one on page two. Search still returned the intended record after changing pages.
- **PASS** — Reloading after schema migration retained five sample applications and preserved existing course/settings edits.
- **PASS** — Confirmed Settings → Demo data reset restores the original sample records and INR setting, removes temporary browser-test records, and retains the default data after reload.
- **PASS** — `/admin` redirected to Login. Browser storage contained only `skillup_admin_cms_preview_v1`; no password, auth, session, or token key was present.
- **PASS** — The modal remained operable above the shared Footer during the previously validated CRUD/curriculum/media flows. Application and FAQ dialogs also opened and completed as expected.

### Scope and remaining limitations

- All admin records, applicants, metrics, schedules, content, and operations are fictional frontend previews. CMS edits persist only in this browser; they do not publish or update a server. Selected media previews are temporary and are not uploaded.
- No backend, database, authentication provider, server API, payment/email integration, or real admin authorization was added. `/admin-preview` is publicly reachable and is not a secure role gate; `/admin` remains guarded.
- No automated test runner is configured. Browser validation was interactive; a full screen-reader and keyboard accessibility audit remains pending.
- No commit or push was performed. Existing worktree changes remain on `main`.

## Student Learning Portal validation

### Build and lint

| Check | Result | Evidence |
|---|---|---|
| Lint | PASS | `npm run lint` exited 0; 7 existing warnings and 0 errors, all in unrelated public files |
| Production build | PASS | `npm run build` exited 0; student dashboard chunk 99.33 kB, admin dashboard chunk 107.50 kB, main JavaScript chunk 426.10 kB; no chunk-size warning |
| Automated test suite | NOT CONFIGURED | No project `test` script or installed Playwright test runner; browser checks were interactive |

### Browser behavior and responsive checks

- **PASS** — Navigated all 12 student sections at 390, 768, 1024, and 1440 px (48 section/viewport checks). No horizontal overflow was measured.
- **PASS** — Course search, status/progress filtering, sorting, course details, and entry to the Learning Room behaved as expected.
- **PASS** — Learning Room module expand/collapse, lesson selection, previous/next lesson navigation, mark complete/incomplete, progress indicator, and sample notes download were exercised. The configured local sample video loaded (`readyState=4`, no media error); it is disclosed as a sample clip, not a lesson recording.
- **PASS** — Batch and schedule list/calendar switching, filters/date selection, linked course context, and meeting-link preview disclosures were checked.
- **PASS** — Assignment/resource availability disclosures, demo certificate preview, certificate-dialog close and Escape behavior, achievements, notification interactions, profile preview/edit controls, preferences, and help navigation were exercised.
- **PASS** — Mobile sidebar keyboard focus handling, Escape close, and trigger focus restoration worked. Certificate and course-detail dialogs computed to a white background; the course-detail action closed and opened the Learning Room.
- **PASS** — Login/Register validation and password clearing; `/dashboard` redirect/guard; `/dashboard-preview` access without a fake session; and `/admin-preview` operation were rechecked. No entered password or auth session was persisted, and student actions did not write storage.
- **PASS** — No browser console or page errors were captured during the final portal checks. Earlier `ERR_ABORTED` video requests occurred when navigating away during loading; an isolated playback check subsequently reached `readyState=4`.

### Scope and remaining limitations

- Student names, enrollment, modules/lectures, class schedule, progress, assignments, notifications, certificates, and achievements are fictional/sample data linked to the existing Admin CMS preview model. `/dashboard-preview` is a public, non-production display demo—not a secure access boundary.
- Student progress, profile/preferences, notification actions, and assignment-preview status are temporary in-memory state. They do not persist, update CMS records, or reach a server. Existing CMS preview data retains its separate browser-local behavior.
- Real authentication, learner records, persistent progress/settings, live classes, assignment submission/uploads, notification delivery, and official/verified certificates require a future backend with server-side authorization.
- A full screen-reader and manual accessibility audit remains pending. Browser checks were interactive; no automated test runner is configured. No new screenshots were captured for this student portal phase.
- No backend, database, authentication provider, server API, dependency, commit, or push was added. Existing public pages, Navbar, Footer, and protected `/dashboard` behavior were preserved.
- Work remains uncommitted on `main`; the unrelated pre-existing ZIP deletions in the worktree were not touched.
