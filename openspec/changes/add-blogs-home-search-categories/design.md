# Design: Blogs Home, Search, Categories

Pages & Routes:

- `/blogs` (or `/`) — Blogs listing with search and category filters.
- `/blogs/[id]` — Single blog view.

Components:

- `BlogCard` — image, title, description, author line (bottom).
- `SearchBar` — input with debounced client-side filtering; accessible label and placeholder.
- `CategoriesNav` — navbar menu showing category items; each category reveals a dropdown list of subcategories or example tags.
- `BlogList` — composes `BlogCard`s and integrates search + filters.

Data Model (frontend fixture):

- Blog {
  id: string;
  title: string;
  description: string;
  image: string;
  author: string;
  category: string;
  }

Caching & Rendering:

- Listing page: use Next.js cache components for any static fixture via `use cache` where appropriate to enable server caching and client interactivity.
- Single blog page: static render from fixtures.

Search Behavior:

- Simple client-side filter over the in-memory list (title + description + author). Debounce to 200ms.
- For future scalability, note where to swap in an indexed search or server endpoint.

Accessibility:

- Search input labeled; cards use headings and landmarks; category dropdown is keyboard-navigable.

Testing:

- Add Playwright tests: listing renders; search filters results; categories filter; blog page shows author and content.
