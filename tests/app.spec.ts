import { test, expect } from "@playwright/test";

test("homepage loads with core elements", async ({ page }) => {
	await page.goto("/");

	// Check main page structure
	await expect(page.locator("main")).toBeVisible();
	await expect(page.locator("form")).toBeVisible();
});

test("header displays correctly", async ({ page }) => {
	await page.goto("/");

	// Check header content
	await expect(page.getByRole("heading")).toContainText("SvelteViber");
	await expect(page.locator("text=Where AI meets")).toBeVisible();
	await expect(page.getByRole("link", { name: "Svelte" })).toBeVisible();
});
