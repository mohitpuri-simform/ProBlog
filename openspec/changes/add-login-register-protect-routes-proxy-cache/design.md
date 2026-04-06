# Design: Login/Register + Protected Routes + Proxy + Cache

## Routes & Files

- `app/auth/login/page.tsx` — Login page (client component for form).
- `app/auth/register/page.tsx` — Register page (client component for form).
- `app/(protected)/...` — All app routes under the main application layout are considered protected.
- `middleware.ts` — Edge middleware to check auth cookie/session and redirect.
- `next.config.ts` — Add `rewrites` to proxy `/api/auth/:path*` to the auth backend.

## Frontend

- Use client components for forms (`'use client'`).
- Forms submit to server actions or to proxied API endpoints (`/api/auth/login`, `/api/auth/register`).
- Use simple HTML form validation and lightweight client checks (confirm password matching).

## Auth State

- Rely on HttpOnly cookie `session` or JWT set by backend proxied requests.
- Middleware reads cookie and validates basic presence; full token validation can be delegated to backend via server call.

## Middleware Behavior

- Exclude paths: `/auth/*`, `/_next/*`, `/public/*`, `/api/public/*`, static assets.
- For other paths, if no valid session cookie found → redirect to `/auth/login` with `redirectTo` param.
- For API routes under `/api/*` that require auth, middleware can let requests pass and backend will enforce.

## Proxy Configuration

- `next.config.ts` rewrites:
  - `/api/auth/:path*` -> `https://auth-backend.internal/:path*` (example)
- Use environment variables for backend URL (`AUTH_BACKEND_URL`).

## Caching

- Use cache components for server-rendered pages that are safe to cache (e.g., marketing/public pages).
- On server components that fetch public data, add `use cache` or `cache()` wrappers and `cacheLife()` where appropriate.
- Ensure auth-protected pages do not use shared CDN cache unless per-user caching is implemented.

## Testing

- Add Playwright tests to verify redirect for unauthenticated access, and that login/register pages render and validate inputs.

## Implementation Notes

- Keep each new file <200 lines.
- No inline CSS; use Tailwind classes.
- Keep server actions minimal; prefer proxying to backend.
