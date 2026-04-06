# Proposal: Theme integration with system-default on auth pages

## What

Add a site-wide theme system that supports light and dark modes with these rules:

- Before login (on `/auth/login` and `/auth/register`) the visual theme follows the user's OS/browser preference (system default) and the user cannot change it.
- After login, show a theme toggle in the navbar allowing users to switch between light and dark.
- Persist the user's theme choice after login (localStorage and/or cookie) and apply it on subsequent visits.
- Ensure no inline CSS; use Tailwind utility classes and a small `ThemeProvider` client component to toggle the `dark` class on `document.documentElement`.

## Why

- Improves UX by respecting system preferences for unauthenticated flows (consistent with many apps).
- Gives users control over appearance once authenticated.
- Keeps theme logic isolated and testable.

## Acceptance Criteria

- Theme follows system preference on `/auth/login` and `/auth/register` and toggle is not visible there.
- After authentication (demo `auth` cookie set), a theme toggle appears in the navbar and switching updates the UI immediately.
- Selected theme preference persists between reloads for authenticated users.
- Implementation uses a client `ThemeProvider` and a small `ThemeToggle` component.
- All new files are <= 200 lines and use Tailwind classes only.
- Playwright tests verify system-default on auth pages, toggle visibility after login, and persistence.
