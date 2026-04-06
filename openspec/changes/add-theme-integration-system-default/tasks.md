# Implementation Tasks

1. Add `components/ThemeProvider.tsx` (client) implementing system detection, persistence, and applying the `dark` class.
2. Add `components/ThemeToggle.tsx` (client) used to switch theme for authenticated users.
3. Update `app/layout.tsx` to include `ThemeProvider` and show `ThemeToggle` in the navbar when `auth` cookie present.
4. Ensure `app/auth/login` and `app/auth/register` use system-default theme and do not show the toggle.
5. Add Playwright tests `tests/theme.spec.ts` to validate system-default behavior, toggle visibility, and persistence after login.
6. Update `openspec` change `tasks.md` to mark completed tasks as implemented after `/opsx:apply`.
7. Update README with a short note about theme behavior and where to find the toggle (post-login).

Completed: tasks 1–7 implemented (ThemeProvider + ThemeToggle bug fixes, layout/header route-aware toggle visibility, auth-page system lock, updated tests, README notes).

Notes:

- Keep new files under 200 lines and use Tailwind utilities only.
- This change is frontend-only; no backend changes required.
