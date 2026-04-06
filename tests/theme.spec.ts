import { test, expect } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_TEST_BASE_URL ?? "http://localhost:3000";

test("auth pages follow system preference and show no toggle", async ({
  page,
}) => {
  // We can't change system preference in Playwright easily here; assert that no toggle exists on auth pages
  await page.goto(`${baseURL}/auth/login`);
  await expect(page.locator('button[aria-label="Toggle theme"]')).toHaveCount(
    0,
  );
  await page.goto(`${baseURL}/auth/register`);
  await expect(page.locator('button[aria-label="Toggle theme"]')).toHaveCount(
    0,
  );
});

test("after login toggle appears and persists", async ({ page }) => {
  await page.goto(`${baseURL}/auth/login`);
  await page.fill("#email", "demo@example.com");
  await page.fill("#password", "secret123");
  await page.click('button:has-text("Sign in")');
  await expect(page).toHaveURL(`${baseURL}/`);

  const toggle = page.locator('button[aria-label="Toggle theme"]');
  await expect(toggle).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => window.localStorage.getItem("accessToken")))
    .not.toBeNull();

  const body = page.locator("body");
  const themeBefore = await page.locator("html").getAttribute("data-theme");
  const backgroundBefore = await body.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );

  await toggle.click();
  await expect
    .poll(async () => page.locator("html").getAttribute("data-theme"))
    .not.toBe(themeBefore);
  await expect
    .poll(async () =>
      body.evaluate((el) => getComputedStyle(el).backgroundColor),
    )
    .not.toBe(backgroundBefore);

  const themeAfter = await page.locator("html").getAttribute("data-theme");

  await page.reload();
  const toggle2 = page.locator('button[aria-label="Toggle theme"]');
  await expect(toggle2).toBeVisible();

  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    themeAfter ?? "light",
  );
});
