# Tasks: Implement blog detail layout and back button

1. Update `app/blogs/[id]/page.tsx`
   - Move the blog image to the top as a hero image.
   - Add a back button near the top that calls `router.back()` with a `/blogs` fallback.
   - Render title, author, and description in the new layout.
   - [x] `app/blogs/[id]/page.tsx` updated

2. Accessibility & styling
   - Ensure the back button has `aria-label="Go back"` and visible focus styles.
   - Use existing design tokens for colors (no new CSS files required).
   - [x] `components/BackButton.tsx` added

3. Tests
   - Add/modify Playwright test to click a blog from `/blogs`, verify detail shows image/title/author/description, click back button, verify return to `/blogs`.
   - [x] `tests/blogs.spec.ts` updated to assert back navigation

4. Update OpenSpec tasks.md to mark these tasks complete when implemented.
   - [x] tasks marked complete in this file
