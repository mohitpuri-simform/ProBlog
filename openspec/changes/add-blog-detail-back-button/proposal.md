# Proposal: Blog detail layout and back button

What: Improve the blog detail page UX so the blog image appears at the top, followed by the title and the full description. Add a back button near the top of the page that returns the user to the previous page (using router.back() or a link to the listing).

Why: A clear reading layout (hero image, title, content) improves readability and aligns with common blog patterns. A prominent back button improves navigation discoverability, especially for mobile users.

Goals:

- Render the blog image as a hero element at the top of `/blogs/[id]`.
- Display title and description below the image with sensible spacing and typography.
- Add an accessible back button in the header area that navigates back to the previous page.
- Ensure the back button is keyboard accessible and has an ARIA label.
- Add a Playwright test to verify navigation and that the page shows image, title, author, and description.

Non-goals:

- No backend changes; continue using existing fixtures.
