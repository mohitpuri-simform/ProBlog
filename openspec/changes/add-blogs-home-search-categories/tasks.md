# Tasks: Implement blogs listing, search, and categories

1. Create change scaffold
   - Add `openspec/changes/add-blogs-home-search-categories/` (done).

2. Add data fixture
   - Create `data/blogs.json` or `lib/fixtures/blogs.ts` with 6 sample blog entries across categories (Educational, SciFi, Opinion).

   - [x] Fixture added at `lib/fixtures/blogs.ts`

3. Implement components
   - `components/BlogCard.tsx` — presentational card with image, title (link), description, and author footer.
   - `components/SearchBar.tsx` — input with debounce and accessible label.
   - `components/CategoriesNav.tsx` — navbar menu with dropdown items.

   - [x] `components/BlogCard.tsx` added
   - [x] `components/SearchBar.tsx` added
   - [x] `components/CategoriesNav.tsx` added

4. Pages
   - `app/blogs/page.tsx` (or update `app/page.tsx`) — compose `BlogList` + `SearchBar` + `CategoriesNav`.
   - `app/blogs/[id]/page.tsx` — render full blog content and author by id.

   - [x] `app/blogs/page.tsx` added
   - [x] `app/blogs/[id]/page.tsx` added

5. Client-side search & filtering
   - Wire `SearchBar` to filter the `BlogList` (title, description, author).
   - Wire `CategoriesNav` to filter by category.

6. Caching & performance
   - If using fixtures from server, mark static caches using `use cache` or `cache()` helpers where appropriate.

7. Tests
   - Add Playwright tests: listing loads, search narrows results, categories filter, blog page accessible.

   - [x] `tests/blogs.spec.ts` added

8. Docs & OpenSpec
   - Update README with a short usage note and list created files.
   - Mark artifacts as complete and ready for `/opsx:apply`.
