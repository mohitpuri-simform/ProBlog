# Proposal: Add blogs home, search, and categories navigation

What: Add a Blogs Home page that lists blog summaries (image, title, description, author). Add a searchable search bar (client-side search) and a categories navigation in the navbar with dropdowns (e.g. Educational, Sci‑Fi, Opinion). Each blog must be viewable on its own page.

Why: Improve content discoverability and present blog content in a simple, scannable layout. Search and categories let users filter quickly; an individual blog page allows full reads and metadata.

Goals:

- Implement a responsive `app/page` or `app/blogs/page.tsx` showing cards with image, title, description, and author footer.
- Add `app/blogs/[id]/page.tsx` to view a single blog.
- Provide a search component that filters the blog list.
- Add categories dropdowns to the site navbar.
- Maintain frontend-only behavior (mock data or static JSON) and use Next.js app-router caching where appropriate.

Non-goals:

- No backend APIs or database migrations in this change. Data can be mocked or stored in local JSON fixtures.
