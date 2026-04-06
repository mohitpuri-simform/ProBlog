# Design: Blog detail layout and back button

Layout:

- Hero area: full-width image (max width constrained to the article container) at the top.
- Header: overlay or above the image area a compact header row with a left-aligned back button and right-aligned metadata if needed.
- Content: title (h1), author line, then the description/content section.

Back button:

- Implement as a client-side button using `useRouter().back()` for history navigation.
- Fallback: if history length is 0, link back to `/blogs`.
- Accessibility: `aria-label="Go back"`, visible focus ring, and at least 44x44 tappable area on mobile.

Implementation details:

- Edit `app/blogs/[id]/page.tsx` to:
  - Move the `<Image />` to the top and ensure it uses Next/Image correctly (pass width/height or `fill` with parent relative container).
  - Add a small header above or overlapping the image containing the back button.
  - Ensure classes use the existing token palette so theme switching remains consistent.
- No new global CSS required; use existing utility classes and tokens (`bg-card`, `text-card-foreground`, `border-border`, `hover:bg-muted`).

Testing:

- Playwright test: from `/blogs` click a blog card, assert the blog `/blogs/:id` shows the hero image (check `<img>` src or computed background), title text, and author; click the back button and assert navigation returns to `/blogs`.
