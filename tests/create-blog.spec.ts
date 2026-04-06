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

test.describe("Create blog flow", () => {
  test("upgrade then create blog appears and is highlighted", async ({
    page,
  }) => {
    await signIn(page);
    // ensure pro plan
    await page.evaluate(() => localStorage.setItem("plan", "pro"));
    await page.reload();

    await page.getByRole("button", { name: "Create" }).click();
    await expect(page).toHaveURL(/\/blogs\/create$/);
    await expect(
      page.getByRole("heading", { name: "Create Blog" }),
    ).toBeVisible();

    await page
      .getByPlaceholder("A headline worth opening")
      .fill("E2E Created Post");
    await page.getByLabel("Category").selectOption("educational");
    await page.locator(".ql-editor").fill("This is test content");

    await page.getByRole("button", { name: "Publish blog" }).click();
    await expect(page).toHaveURL(`${baseURL}/`);
    await expect(
      page.getByRole("heading", { name: "E2E Created Post" }),
    ).toBeVisible();
    const card = page.locator("article", {
      has: page.getByRole("heading", { name: "E2E Created Post" }),
    });
    await expect(card).toHaveClass(/ring-2/);

    await card.locator("h3 a").click();
    await expect(page).toHaveURL(/\/blogs\//);
    await expect(
      page.getByRole("heading", { name: "E2E Created Post" }),
    ).toBeVisible();
    await expect(page.getByText("This is test content")).toBeVisible();
  });
});
