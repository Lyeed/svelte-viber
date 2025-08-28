import { test, expect } from "@playwright/test";

test("chat interface displays basic structure", async ({ page }) => {
	await page.goto("/");

	// Should show chat messages container
	await expect(page.locator(".messages")).toBeVisible();

	// Should show the default greeting message
	await expect(page.locator("text=Hello 👋")).toBeVisible();

	// Should show ChatGPT label
	await expect(page.locator("text=ChatGPT")).toBeVisible();
});
