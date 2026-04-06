# Implementation Tasks

1. Create `app/auth/login/page.tsx` with email/password form and client validation.
2. Create `app/auth/register/page.tsx` with email/password/confirm-password form and validation.
3. (frontend-only) Skip backend API; implement client-side demo handlers that set a demo `auth` cookie.
4. Add `middleware.ts` to protect routes and redirect unauthenticated users to `/auth/login`.
5. (frontend-only) Skip `next.config.ts` rewrites — no proxy needed for frontend-only demo.
6. Annotate server components with `use cache` / `cacheLife()` where safe (e.g., public pages). Ensure protected pages are not cached globally.
7. Add Playwright tests under `tests/` to check: login page renders, registration validation, and protected-route redirection.
8. Update README with usage and environment variables (`AUTH_BACKEND_URL`) — note: not required for frontend-only demo.

Mark tasks as completed in this file as they finish. (Tasks 1, 2, 4, 6, 7 updated/implemented for frontend-only demo.)
