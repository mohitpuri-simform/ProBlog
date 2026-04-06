## Copilot Instructions — Project Conventions and Automation

1. General project facts

- Frontend: Next.js 16 (MCP-enabled). Always prefer server components and follow Next.js MCP docs for authoritative guidance.
- Styling: Tailwind CSS + shadcn components. DO NOT write inline CSS; use Tailwind utility classes or shadcn component props.
- Testing: Playwright + Playwright MCP for automated E2E and visual checks. Tests live under `tests/`.

2. Documentation-first (Next.js MCP) workflow

- For any Next.js design, API, or migration question: consult Next.js docs via the MCP `nextjs_docs` flow. Use `nextjs-docs://llms-index` to locate authoritative paths and always cite the exact doc path.
- Use `nextjs_index` to discover running dev servers and available MCP tools before runtime debugging.
- Use `nextjs_call` to fetch runtime diagnostics (`get_errors`, `get_routes`, `get_project_metadata`, etc.). Prefer these runtime queries over answering from memory.

3. Source code rules

- Maximum file length: 200 lines. If a component grows beyond 200 lines, split it into smaller files (presentational + container, or child components).
- No inline CSS. Use Tailwind classes or shadcn component theming. If a custom style is required, add it to a CSS module or the global Tailwind config.
- Keep React Server Components (`.server` or `use server`) for server-rendered logic; keep client components minimal (`'use client'` only where necessary).
- Add explicit `generateStaticParams` / data fetching docs when creating dynamic routes to ensure correct caching behavior.

4. shadcn + Tailwind guidelines

- Use the shadcn component primitives and extend via Tailwind utility classes for layout and spacing.
- Avoid custom CSS unless it's a new utility; add to `globals.css` or Tailwind config and document the reason.

5. Playwright MCP testing guidance (what to generate)

- Create tests for the following feature set (one logical feature per test file):
  - Routing & nested layouts (app router): route rendering, default params, dynamic segments
  - Server Components & caching: verify `use cache`, `cacheLife()`, `cacheTag()` behavior where applicable
  - Streaming SSR / Suspense boundaries: verify content streams and fallbacks
  - Server Actions: call and validate server action responses
  - Edge runtime: verify edge functions respond and caching rules apply
  - Image/Asset handling: verify optimized images, srcset, and responsive behavior
  - Accessibility: keyboard navigation, ARIA roles for interactive components
  - shadcn components: visual/functional checks for primary UI components (forms, modals, navs)
  - Tailwind integration: verify responsive breakpoints and layout changes
  - API routes: functional tests for `/api/*` endpoints

6. Playwright test file rules

- Place tests in `tests/` and name files `feature-name.spec.ts`.
- Keep each test file under 200 lines. If longer, split into helper modules under `tests/helpers/`.
- Use Playwright's test fixtures; assert on DOM, network, and visual snapshots.
- Use `playwright-mcp` / browser-eval tooling when integrating with MCP for remote/dev-server checks. When running locally, prefer `npx playwright test`.

7. Example Playwright test template (concise)

```ts
import { test, expect } from "@playwright/test";

test("feature: example smoke", async ({ page }) => {
  await page.goto("https://example");
  await expect(page).toHaveTitle(/Example/);
});
```

8. Developer ergonomics

- When asked to change Next.js behavior, prefer making minimal, focused changes and include a short rationale in the PR body referencing Next.js docs (via MCP doc path).
- For migrations (e.g., to new caching APIs), create codemods where reasonable and include tests that prove the migrated behavior.

9. When authoring tests via Playwright MCP

- Use MCP browser automation for pages that require runtime instrumentation (console messages, runtime errors). Use `browser_eval` actions to capture console and screenshot artifacts.
- For runtime server diagnostics use `nextjs_call` tools (`get_errors`, `get_routes`, `get_project_metadata`) before and after tests as needed.

10. PR / Review checklist for pull requests

- All new files are <= 200 lines.
- No inline CSS present.
- Tests added/updated for new behavior under `tests/` and pass locally.
- Documentation or MCP doc paths referenced for any Next.js API or pattern change.
