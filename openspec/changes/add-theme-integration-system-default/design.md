# Design: ThemeProvider, Toggle, and Navbar integration

## High level

- Add a client `ThemeProvider` component that:
  - Detects system preference using `window.matchMedia('(prefers-color-scheme: dark)')`.
  - Reads a persisted preference (localStorage or cookie) for authenticated users.
  - Sets/removes the `dark` class on `document.documentElement` accordingly.
  - Exposes a `useTheme()` hook and a `ThemeToggle` client component.

- Update `app/layout.tsx` to include `ThemeProvider` at the top level so theme applies to the whole app.

- Navbar changes:
  - Show `ThemeToggle` only when a demo `auth` cookie is present (i.e., the user is considered authenticated).
  - Keep the navbar markup small and use Tailwind utility classes.

## Auth pages behavior

- On `app/auth/login/page.tsx` and `app/auth/register/page.tsx` (already created in previous change), enforce system-default behavior by:
  - Rendering the `ThemeProvider` in a mode that ignores persisted preference and uses system only; or
  - Avoid rendering the toggle and ensure the provider falls back to system preference when no persisted value exists.

## Persistence

- For authenticated users, persist preference under `localStorage.setItem('theme', 'dark'|'light')` and optionally mirror into a non-HttpOnly cookie `theme` so server code can read if needed.

## Implementation notes

- All theme UI must use Tailwind utilities; avoid inline styles.
- `ThemeProvider` must be a client component (`"use client"`) and small (<200 lines).
- `ThemeToggle` will render a single button that toggles between icons/text; keep accessibility with `aria-label`.

## Testing

- Playwright tests to verify:
  - Visiting `/auth/login` with a forced system preference leads to the matching theme and no toggle shown.
  - After setting demo `auth` cookie (as used by the auth demo), navbar shows toggle and toggling persists value across reloads.

## Files to add/modify

- `components/ThemeProvider.tsx` (client)
- `components/ThemeToggle.tsx` (client)
- Update `app/layout.tsx` to mount provider and navbar toggle
- Update Playwright tests (add a new `tests/theme.spec.ts`)
