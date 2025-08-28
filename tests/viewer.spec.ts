import { test, expect } from "@playwright/test";

test("viewer displays landing widget", async ({ page }) => {
	await page.goto("/");

	// Should display the viewer area and pending state message
	await expect(page.locator("text=Your flow begins with a prompt")).toBeVisible();
});
