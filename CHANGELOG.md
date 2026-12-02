# Changelog

## Student Learning Portal

- Expanded `/dashboard-preview` into a responsive DEMO / LOCAL PREVIEW with all 12 student areas, including an interactive Learning Room, linked course/batch schedule, assignments/resources, certificate/achievement previews, notifications, and profile/settings.
- Reused the Admin CMS course, module, lecture, enrollment, instructor, and batch model. Student interactions stay temporary in page state and do not create authentication sessions or persist progress/profile changes.
- Added searchable/filterable/sortable course cards, lesson completion and navigation, sample video/notes, schedule list/calendar controls, certificate preview, and responsive keyboard-aware mobile navigation.
- Kept `/dashboard` protected and `/admin-preview` operational. No backend, database, auth provider, API, or dependency was added; public pages, Navbar, and Footer were not changed.
- Verified lint and production build. Browser-checked all 12 student sections at 390, 768, 1024, and 1440 px without horizontal overflow, plus the portal interactions and dialog behavior.
- Remaining backend requirements and interactive-test/accessibility limitations are recorded in `PROJECT_AUDIT_AND_ROADMAP.md`, `IMPLEMENTATION_CHANGELOG.md`, and `runtime-validation-report.md`.

## Admin CMS preview workspace

- Expanded `/admin-preview` into a responsive 19-section CMS/LMS workspace for courses and curriculum, media previews, schedules, categories, instructors, students, enrollments, engagement, website content, and settings.
- Added searchable, filterable, sortable, paginated demo collections, local-only CRUD previews, guarded record relationships, curriculum editing, schedule views, and a fictional placement application pipeline.
- Clearly labels sample people, records, metrics, and edits as frontend-only preview data. CMS edits persist only in this browser; selected media previews are temporary and are not uploaded.
- Added a safe local schema migration that preserves prior demo edits while adding application samples. Settings provide a confirmation-based local demo-data reset.
- Verified lint and production build. Browser-checked all 19 sections at 390, 768, 1024, and 1440 px, with no horizontal overflow or captured console/page errors.
- No backend, database, authentication provider, server API, real administrator permissions, payment/email integration, dependency, commit, or push was added.
- Backend-dependent work and remaining frontend validation are recorded in `PROJECT_AUDIT_AND_ROADMAP.md`, `IMPLEMENTATION_CHANGELOG.md`, and `runtime-validation-report.md`.

## Latest continuation

- Corrected unsupported training-module links to use the course catalogue fallback.
- Clarified local-only/demo behavior for login, registration, profile saves, password changes, and admin coupon state.
- Verified the production build and lint; lint exits successfully with 9 warnings and no errors.
- Rechecked 18 routes across four viewport widths (72 checks) and refreshed Home, Courses, and Login screenshots.
- No backend, secure authentication, payment, form delivery, or server persistence was added or claimed.

See [IMPLEMENTATION_CHANGELOG.md](./IMPLEMENTATION_CHANGELOG.md) for the full implementation and verification record, and [PROJECT_AUDIT_AND_ROADMAP.md](./PROJECT_AUDIT_AND_ROADMAP.md) for limitations and pending work.

## Phase 3 — Authentication and dashboards

- Removed insecure browser-only login/registration, plaintext password storage, and client-controlled admin/session handling.
- Protected dashboard routes now fail closed; student and admin screens show explicit backend-required states instead of fabricated data or local admin controls.
- Login, registration, and password recovery clearly report that no account service is configured; no successful authentication, registration, reset, logout, or admin action is claimed.
- Legacy browser-auth keys are cleared on app startup. Navbar public navigation remains; Footer and public page functionality were not changed.
- Validation: production build passed; lint passed with 7 existing warnings and no errors. Browser checks confirmed login/register do not persist auth state, fake admin keys cannot bypass protected routes, and both forms have no horizontal overflow at 390, 768, 1024, and 1440 px.
- Detailed verification evidence and backend-dependent gaps are recorded in `runtime-validation-report.md`.
- Backend authentication, secure logout/session expiry, server-side role authorization, and authenticated dashboard flows remain pending. Phase 3 changes are uncommitted on `main`.

## Frontend dashboard previews

- Added independent `/dashboard-preview` and `/admin-preview` routes. They do not create or accept an authentication session; `/dashboard` and `/admin` remain guarded.
- Completed the student preview with fictional learning cards, progress, activity, reminders, sample certificates, profile details, and temporary settings controls.
- Completed the admin preview with fictional overview metrics, course/student/application/coupon records, searchable and filterable tables, pagination, and temporary preview actions.
- Added responsive sidebar navigation and labelled preview links on Login and Register. Login/Register now include password confirmation, show/hide controls, frontend-only loading/validation notices, and a password-recovery form that never claims a reset was sent.
- Sample content and metrics are explicitly marked. No backend, account provider, persistence, or real administrative access was added.
- Verification: `npm run lint` passed with 7 existing warnings and no errors; `npm run build` passed. Browser checks covered 390, 768, 1024, and 1440 px, all dashboard sections, search/filter/pagination, auth form behavior, storage, and guarded routes. Footer content and behavior were not changed.
- No commit or push was performed; all changes remain uncommitted on `main`.
