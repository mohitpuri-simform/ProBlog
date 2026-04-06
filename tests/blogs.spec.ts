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

test("blogs listing loads and shows cards", async ({ page }) => {
  await signIn(page);
  await page.evaluate(() => localStorage.removeItem("app.blogs.v1"));
  await page.reload();
  await expect(page.locator("article")).toHaveCount(6);
});

test("search filters results", async ({ page }) => {
  await signIn(page);
  await page.evaluate(() => localStorage.removeItem("app.blogs.v1"));
  await page.reload();
  await page.fill('input[aria-label="Search blogs"]', "spaceborne");
  await expect(page.locator("article")).toHaveCount(1);
});

test("category filter works and blog page shows author", async ({ page }) => {
  await signIn(page);
  await page.evaluate(() => localStorage.removeItem("app.blogs.v1"));
  await page.reload();
  await page.click('button:has-text("Categories")');
  await page.getByRole("button", { name: "SciFi" }).click({ force: true });
  await expect(page.locator("article")).toHaveCount(2);
  await page
    .getByRole("heading", { name: "Spaceborne Dreams" })
    .getByRole("link")
    .click();
  await expect(page).toHaveURL(/\/blogs\/2/);
  await expect(page.locator("text=By S. Writer")).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Spaceborne Dreams" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Spaceborne Dreams" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Short sci-fi tale about a colony ship and unexpected cargo.",
    ),
  ).toBeVisible();
  await page.click('button[aria-label="Go back"]');
  await expect(page).toHaveURL(/\/$/);
});
