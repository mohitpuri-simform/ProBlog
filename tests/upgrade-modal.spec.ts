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

test.describe("Upgrade modal flow", () => {
  test("shows upgrade flow and persists plan", async ({ page }) => {
    await signIn(page);
    // Ensure local plan reset
    await page.evaluate(() => localStorage.removeItem("plan"));
    await page.reload();

    await page.getByRole("button", { name: "Create" }).click();
    // Upgrade prompt visible
    await expect(page.getByText("Upgrade to Pro")).toBeVisible();
    await page.getByRole("button", { name: "Upgrade" }).click();
    // Confirm charge
    await expect(page.getByText("Confirm charge")).toBeVisible();
    await page.getByRole("button", { name: "Confirm" }).click();
    // Congratulations
    await expect(page.getByText("Congratulations!")).toBeVisible();
    // After confirming, plan should be stored
    const plan = await page.evaluate(() => localStorage.getItem("plan"));
    expect(plan).toBe("pro");
  });

  test("pro user can move back to free tier", async ({ page }) => {
    await signIn(page);
    await page.evaluate(() => localStorage.setItem("plan", "pro"));
    await page.reload();

    await expect(
      page.getByRole("button", { name: "Move to free tier" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Move to free tier" }).click();

    const plan = await page.evaluate(() => localStorage.getItem("plan"));
    expect(plan).toBeNull();
    await expect(page.getByText("Free tier")).toBeVisible();
  });
});
