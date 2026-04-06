# Implementation Tasks

1. Create change scaffold
   - Path: `openspec/changes/add-create-button-upgrade-modal/` (done)

2. UI: Add components
   - [x] `components/CreateButton.tsx` (client) — shows tier icon and opens modal.
   - [x] `components/UpgradePromptModal.tsx` (client) — shows plans and benefits.
   - [x] `components/ConfirmChargeModal.tsx` (client) — confirmation of $20 charge.
   - [x] `components/CongratulationsModal.tsx` (client) — success state and CTA to create.
   - [x] `components/CreateBlogModal.tsx` (client) — form + React Quill editor.
   - [x] `components/BlogActions.tsx` — edit/delete menu shown only to author.

3. API endpoints (minimal/demo-safe)
   - [x] Switched to client-only storage; removed server API routes.
   - [x] `lib/localBlogs.ts` — client helper persisted to `localStorage`.

4. Integration
   - [x] Add `CreateButton` to `/blogs` page header (or [file] that renders blog list).
   - [ ] Wire full modal flow server-side billing persistence; client demos flow (mock billing used).
   - [x] After `Publish`, `POST /api/blogs` is called and created blog returned (client hooks into onCreated callback).

5. Editor
   - [x] Add `react-quill` dependency and a small wrapper client component for the editor.

6. UI polish & highlight
   - [x] Mark created blogs where `blog.authorId === user.id` with highlight CSS and show `BlogActions`.

7. Tests
   - [ ] `tests/upgrade-modal.spec.ts` — modal flow and billing confirmation.
   - [ ] `tests/create-blog.spec.ts` — publish flow, highlight verification, edit/delete by author, prevention for other users.

8. Docs & OpenSpec update
   - Update README with how the demo billing works and how to run tests.

Estimated effort: 3–5 dev hours (demo/stubbed backend), additional time if wiring to production backend.
