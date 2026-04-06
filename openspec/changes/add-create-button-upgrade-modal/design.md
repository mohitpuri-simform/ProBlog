# Design: Create Button + Upgrade Flow

Overview

- Add UI components and a small API surface to support a modal-driven upgrade flow and client-side blog creation using React Quill.

UI Components

- `CreateButton` (client): placed on `/blogs` page header. Shows an icon (e.g., star/bolt) with a badge or subtle label indicating `Free` or `Pro` depending on user's plan.
- `UpgradePromptModal` (client): lists current plan and Pro plan at `$20` with bullet benefits (e.g., unlimited posts, priority support, featured placement). Primary actions: `Upgrade` and `Cancel`.
- `ConfirmChargeModal` (client): informs the user `$20` (dummy) will be charged and asks to confirm. Actions: `Confirm` and `Cancel`.
- `CongratulationsModal` (client): shows upgrade success and a CTA `Create Blog`.
- `CreateBlogModal` (client): shows a form with `title`, `category`, `cover image` (optional URL/upload placeholder), and a rich-text editor area using `react-quill`. Actions: `Publish` and `Cancel`.
- Small `BlogActions` menu on each blog card: `Edit`, `Delete` visible only to the author.

Data & APIs

- Server API endpoints (minimal stubs or integrate with existing backend):
  - `POST /api/blogs` — create blog; requires auth and `plan === 'pro'` check server-side (or allow client-side gating but server must enforce author id).
  - `PUT /api/blogs/:id` — edit blog; requires author verification.
  - `DELETE /api/blogs/:id` — delete blog; requires author verification.

Authentication & Billing (simplified)

- Billing is mocked: confirmation modal simulates $20 charge and then updates the user's plan locally (and optionally via a `POST /api/mock-billing/upgrade`).
- The app must persist the upgraded plan for the session (cookie/localStorage) so the UI updates to Pro.

Client state

- Use React state/context or existing `Auth`/`Session` utilities to expose `user` with `id` and `plan`.
- After successful creation, update local blog list (optimistic append) and persist to server (or in-memory store for demo).

Permissions

- Enforce edit/delete on the server by checking `req.user.id === blog.authorId`.
- UI shows edit/delete buttons only for the blog's author.

Editor

- Use `react-quill` for rich text editor to support formatting and file-like content (images embedded via URL). Keep this in a client component.

Highlighting

- Blogs authored by the logged-in user receive an extra CSS class (e.g., `ring-2 ring-accent/30 bg-accent/5`) to visually distinguish them.

Testing

- Playwright tests for upgrade modal flow, billing confirmation, create blog flow, highlight verification, edit/delete permission negative tests.

Fallbacks & Accessibility

- All modals must be accessible (focus trap, aria labels). Provide keyboard shortcuts where reasonable.
