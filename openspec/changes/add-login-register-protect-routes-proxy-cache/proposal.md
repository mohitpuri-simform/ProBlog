# Proposal: Add Login & Register Pages, Protect Routes, Enable Proxy & Cache

## What

Add an authentication flow to the app with:

- A `login` page that accepts email and password.
- A `register` page that accepts email, password, and confirm password.
- Protect all other routes so only authenticated users can access them.
- Configure Next.js proxy (rewrites) for auth/API requests so the same host proxies to the backend.
- Use Next.js cache components / caching directives where appropriate for public or semi-static pages.

## Why

- Provide a standard email/password authentication experience for users.
- Enforce access control across the app by protecting routes at the edge (middleware).
- Proxying auth requests makes deployment and local dev simpler (single origin).
- Use cache components to improve SSR and CDN caching behavior for safe-to-cache responses.

## Acceptance Criteria

- `app/auth/login` and `app/auth/register` pages exist and render forms.
- Form validation for required fields and matching passwords on register.
- Successful server action or API call for login/register (stub or real API).
- All other routes are protected by middleware that redirects unauthenticated users to `/auth/login`.
- `next.config.ts` contains rewrites/proxy rules for auth API endpoints.
- Cache usage annotated on server components or fetch calls where appropriate.

## Risks / Notes

- This change focuses on pages and route protection; full auth backend integration is out of scope — provide stubs or proxy to backend.
- Ensure middleware logic is performant and avoids protecting static assets and public routes.
