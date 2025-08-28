import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
	testDir: "./tests",
	reporter: "html",
	use: {
		baseURL: "http://localhost:4173",
		trace: "on-first-retry"
	},
	projects: [
		{
			name: "chromium",
			use: { ...devices["Desktop Chrome"] }
		},
		{
			name: "firefox",
			use: { ...devices["Desktop Firefox"] }
		},
		{
			name: "webkit",
			use: { ...devices["Desktop Safari"] }
		}
	],
	webServer: {
		command: "npm run build && npm run preview",
		port: 4173,
		env: {
			MOCK_API: "true"
		}
	}
});
