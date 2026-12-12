import { defineConfig, devices } from "@playwright/test";

// Not 4321, so a running `astro dev` is never mistaken for the build.
const port = 4322;

export default defineConfig({
	testDir: "e2e",
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? "github" : "list",
	use: {
		baseURL: `http://localhost:${port}`,
		trace: "on-first-retry",
	},
	projects: [
		{ name: "chromium", use: { ...devices["Desktop Chrome"] } },
		{ name: "webkit", use: { ...devices["Desktop Safari"] } },
	],
	webServer: {
		// --ignore-lock keeps it in the foreground, even when Astro detects an AI agent.
		command: `pnpm astro preview --port ${port} --ignore-lock`,
		url: `http://localhost:${port}`,
	},
});
