import { test, expect } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_TEST_BASE_URL ?? "http://localhost:3000";

test("unauthenticated users are redirected to /auth/login", async ({
  page,
}) => {
  await page.goto(`${baseURL}/`);
  await expect(page).toHaveURL(/\/auth\/login/);
});

test("cookie without local token is redirected back to login", async ({
  page,
  context,
}) => {
  const host = new URL(baseURL).hostname;

  await context.addCookies([
    { name: "auth", value: "1", domain: host, path: "/" },
  ]);
  await page.goto(`${baseURL}/`);
  await expect(page).toHaveURL(/\/auth\/login/);
});

test("register page validates confirm password", async ({ page }) => {
  await page.goto(`${baseURL}/auth/register`);
  await page.fill("#email", "a@b.com");
  await page.fill("#password", "pass1");
  await page.fill("#confirm", "pass2");
  await page.click('button:has-text("Register")');
  await expect(page.getByText("Passwords do not match")).toBeVisible();
});

test("logout clears the token and returns to login", async ({ page }) => {
  await page.goto(`${baseURL}/auth/login`);
  await page.fill("#email", "demo@example.com");
  await page.fill("#password", "secret123");
  await page.click('button:has-text("Sign in")');
  await page.waitForURL(`${baseURL}/`, { timeout: 15000 });

  await page.getByRole("button", { name: "Logout" }).click();
  await page.waitForURL(/\/auth\/login$/, { timeout: 15000 });

  const token = await page.evaluate(() => localStorage.getItem("accessToken"));
  expect(token).toBeNull();
});
