# Proposal: Add Create Button + Upgrade Modal Flow

Summary

- Add a `Create` button shown on the blogs listing with a small tier icon indicating the user is on the Free tier.
- Clicking the button opens an upgrade modal flow: an initial Upgrade prompt (shows Free vs Pro at $20 with benefits), a confirmation modal that $20 will be charged (dummy), then a Congratulations modal. After successful upgrade the user may create a blog via a rich-text editor (React Quill).

Why

- Provide a clear upsell path for free users to upgrade to a Pro plan and enable content creation.
- Improve conversion by making upgrade and immediate creation seamless.

Acceptance criteria

- `Create` button appears on the blogs list and shows a tier icon when user is Free.
- Clicking it opens the Upgrade modal flow.
- The Upgrade modal lists current plan and Pro plan with price `$20` and benefits.
- Confirming upgrade shows a charge confirmation, then a congratulations modal on success.
- After upgrade the user can open a `Create Blog` modal with a rich-text editor and save a blog.
- Saved blogs appear in the blogs list; blogs authored by the logged-in user are visually highlighted and editable/deletable only by the author.
- Playwright tests cover the modal flow, blog creation, highlight, edit/delete permissions.
