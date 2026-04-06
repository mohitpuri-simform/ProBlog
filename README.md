# ProBlog

A modern blogging workspace built with Next.js 16. Write, edit, and manage blog posts with a rich-text editor, category filtering, theme switching, and a free/pro plan gate.

---

## Features

- **Authentication** — Demo login/register flow with session persisted in `localStorage` and a `auth` cookie. Routes are protected via middleware-level proxy and a client `AuthGate` component.
- **Blog dashboard** — Browse all blogs with search, category filter tabs, and a responsive card grid.
- **Rich-text editor** — [Quill v2](https://quilljs.com/) via `react-quill-new` (React 19 compatible). Toolbar includes headings, bold/italic/underline/strikethrough, color picker, sub/superscript, ordered/bullet lists, indent, alignment, blockquote, code block, and table insertion.
- **Create & Edit** — Full blog creation form with title, category, cover image URL, and rich-text content. Editing is available to the blog author only.
- **Delete** — Author can delete their own blog from the detail page via a confirmation modal.
- **Plan tiers** — Free plan allows up to 3 blogs. Attempting to exceed the limit shows an upgrade prompt modal. Upgrading to Pro stores the tier in `localStorage`.
- **Dark / Light / System theme** — Theme toggle available in the header after login. Auth pages always follow the system theme.

---

## Tech Stack

| Layer     | Technology                                                     |
| --------- | -------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router)                  |
| Language  | TypeScript 5                                                   |
| Styling   | [Tailwind CSS v4](https://tailwindcss.com) + shadcn primitives |
| Rich Text | [Quill v2](https://quilljs.com) via `react-quill-new`          |
| Icons     | [react-icons](https://react-icons.github.io/react-icons/)      |
| Font      | Geist & Geist Mono (via `next/font`)                           |
| Testing   | [Playwright](https://playwright.dev)                           |

---

## Project Structure

```
app/
  page.tsx                  # Blog dashboard (home)
  layout.tsx                # Root layout with AuthGate + AppHeader
  globals.css               # Global styles + Quill overrides
  auth/login/               # Login page
  auth/register/            # Register page
  blogs/
    page.tsx                # Blog list
    [id]/page.tsx           # Blog detail
    [id]/edit/page.tsx      # Edit blog
    create/page.tsx         # Create blog
  api/
    blogs/[id]/             # Blog API routes
    mock-billing/           # Mock plan upgrade endpoint
components/                 # All React components
lib/
  auth-client.ts            # Session helpers (persist/clear token + cookie)
  plan.ts                   # Free/Pro plan tier helpers
  localBlogs.ts             # Client-side blog storage
  fixtures/blogs.ts         # Seed data + Blog type
tests/                      # Playwright E2E test suite
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
npm run build       # Production build
npm run start       # Start production server
npm run lint        # ESLint
npx playwright test # Run E2E tests (requires dev server running)
```

---

## Authentication

The app uses a **demo auth flow** — no real backend. Any email + password combination works on the register page. The session is stored as a token in `localStorage` and mirrored to an `auth` cookie for middleware-level route protection.

---

## Plan Tiers

| Tier | Blog limit |
| ---- | ---------- |
| Free | 3 blogs    |
| Pro  | Unlimited  |

The active tier is stored in `localStorage`. A mock billing endpoint at `/api/mock-billing` simulates the upgrade flow.

---

## Theme

- Auth pages (`/auth/login`, `/auth/register`) always use the system theme.
- After login, a toggle in the header lets users switch between Light, Dark, and System.
- The chosen theme is persisted in `localStorage`.

---

## Testing

E2E tests live in `tests/` and are written with Playwright.

| File                    | Coverage                          |
| ----------------------- | --------------------------------- |
| `auth.spec.ts`          | Login, register, route protection |
| `blogs.spec.ts`         | Blog listing, search, categories  |
| `create-blog.spec.ts`   | Create flow, plan gate            |
| `edit-delete.spec.ts`   | Edit and delete a blog            |
| `theme.spec.ts`         | Theme toggle behaviour            |
| `upgrade-modal.spec.ts` | Upgrade prompt and modal          |

```bash
# Run all tests
npx playwright test

# Run a specific file
npx playwright test tests/auth.spec.ts

# Open interactive UI mode
npx playwright test --ui
```
