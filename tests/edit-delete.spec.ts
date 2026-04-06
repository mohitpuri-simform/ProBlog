import { test, expect } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_TEST_BASE_URL ?? "http://localhost:3000";

async function signIn(page: import("@playwright/test").Page, redirectTo = "/") {
  await page.goto(
    `${baseURL}/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`,
  );
  await page.fill("#email", "demo@example.com");
  await page.fill("#password", "secret123");
  await page.click('button:has-text("Sign in")');
  await page.waitForURL(`${baseURL}${redirectTo}`, { timeout: 15000 });
}

test.describe("Edit/Delete flows", () => {
  test("author can edit and delete their blog", async ({ page }) => {
    await signIn(page);
    // Seed a blog authored by user-1
    const blog = [
      {
        id: "ed1",
        title: "Editable Post",
        description: "desc",
        content: "content",
        image: "/next.svg",
        author: "You",
        authorId: "user-1",
        category: "Test",
        createdAt: new Date().toISOString(),
      },
    ];
    await page.evaluate(
      (b) => localStorage.setItem("app.blogs.v1", JSON.stringify(b)),
      blog,
    );
    await page.evaluate(() => localStorage.setItem("plan", "pro"));
    await page.reload();

    const card = page.locator("article", {
      has: page.getByRole("heading", { name: "Editable Post" }),
    });
    await expect(card).toBeVisible();

    // Edit
    await card.getByRole("link", { name: "Edit", exact: true }).click();
    await expect(page).toHaveURL(/\/blogs\/ed1\/edit$/);
    await expect(
      page.getByRole("heading", { name: "Edit blog" }),
    ).toBeVisible();
    await page.getByPlaceholder("A headline worth opening").fill("Edited Post");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("heading", { name: "Edited Post" }),
    ).toBeVisible();

    // Delete
    const editedCard = page.locator("article", {
      has: page.getByRole("heading", { name: "Edited Post" }),
    });
    await editedCard.getByRole("button", { name: "Delete" }).click();
    await expect(page.getByText("Delete blog")).toBeVisible();
    const confirmDialog = page.locator("div", {
      has: page.getByRole("heading", { name: "Delete blog" }),
    });
    await confirmDialog.getByRole("button", { name: "Delete" }).click();
    await expect(
      page.getByRole("heading", { name: "Edited Post" }),
    ).not.toBeVisible();
  });

  test("non-author cannot see edit/delete actions", async ({ page }) => {
    await signIn(page);
    const blog = [
      {
        id: "na1",
        title: "Not Yours",
        description: "desc",
        content: "content",
        image: "/next.svg",
        author: "Someone",
        authorId: "user-2",
        category: "Test",
        createdAt: new Date().toISOString(),
      },
    ];
    await page.evaluate(
      (b) => localStorage.setItem("app.blogs.v1", JSON.stringify(b)),
      blog,
    );
    await page.evaluate(() => localStorage.removeItem("plan"));
    await page.reload();

    const card = page.locator("article", {
      has: page.getByRole("heading", { name: "Not Yours" }),
    });
    await expect(card).toBeVisible();
    // should not have Edit or Delete buttons inside this card
    await expect(card.getByRole("link", { name: "Edit" })).toHaveCount(0);
    await expect(card.getByRole("button", { name: "Delete" })).toHaveCount(0);
  });
});
