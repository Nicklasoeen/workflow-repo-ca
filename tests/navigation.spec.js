import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("Navigates to venue details page", async ({ page }) => {
    await page.goto("/");
    await page.waitForSelector('a[href^="/venue/"]');
    await page.locator('a[href^="/venue/"]').first().click();
    await expect(page.locator("h1")).toContainText("Venue details");
  });
});
