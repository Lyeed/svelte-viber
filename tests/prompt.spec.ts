import { test, expect } from "@playwright/test";

test("form elements are present with correct attributes", async ({ page }) => {
	await page.goto("/");

	const apiKeyInput = page.getByPlaceholder("OpenAI API key");
	const promptInput = page.getByPlaceholder("Type a feeling, get a page.");
	const submitButton = page.getByRole("button", { name: "Send" });

	// Check all form elements exist
	await expect(apiKeyInput).toBeVisible();
	await expect(promptInput).toBeVisible();
	await expect(submitButton).toBeVisible();

	// Check validation attributes
	await expect(apiKeyInput).toHaveAttribute("required");
	await expect(promptInput).toHaveAttribute("required");
});

test("valid input triggers form submission with loading state", async ({ page }) => {
	await page.goto("/");

	const apiKeyInput = page.getByPlaceholder("OpenAI API key");
	const promptInput = page.getByPlaceholder("Type a feeling, get a page.");
	const submitButton = page.locator("button[type='submit']");

	// Fill form with valid data
	await apiKeyInput.fill("sk-test123456789");
	await promptInput.fill("Create a simple store application");

	// Check initial state
	await expect(submitButton).not.toBeDisabled();
	await expect(submitButton).toContainText("Send");

	// Submit form
	await submitButton.click();

	// Should show loading state quickly (disabled button)
	await expect(submitButton).toBeDisabled({ timeout: 1000 });

	// Prompt should be cleared (as per form logic)
	await expect(promptInput).toHaveValue("");

	// Should eventually recover from loading state
	await expect(submitButton).not.toBeDisabled({ timeout: 10000 });

	// Should show "Send" text again when not loading
	await expect(submitButton).toContainText("Send");
});

test("successful form submission creates new chat message", async ({ page }) => {
	await page.goto("/");

	const apiKeyInput = page.getByPlaceholder("OpenAI API key");
	const promptInput = page.getByPlaceholder("Type a feeling, get a page.");
	const submitButton = page.locator("button[type='submit']"); // Use stable selector

	// Submit form with valid data
	await apiKeyInput.fill("sk-test123456789");
	await promptInput.fill("Make me a lovable counter");
	await submitButton.click();

	// Wait for loading to complete
	await expect(submitButton).not.toBeDisabled({ timeout: 10000 });

	// Should see the prompt we submitted in the chat
	await expect(page.locator("text=Make me a lovable counter")).toBeVisible({ timeout: 3000 });

	// Should see mock response text from our fixed mock response
	await expect(page.locator("text=I've created a modern button component")).toBeVisible({
		timeout: 3000
	});
});
