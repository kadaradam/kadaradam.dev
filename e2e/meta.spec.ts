import { expect, test } from "@playwright/test";

test("home page has a canonical URL and a link preview", async ({ page }) => {
	await page.goto("/");

	await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
		"href",
		"https://kadaradam.dev/",
	);
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
		"content",
		"https://kadaradam.dev/og.png",
	);
	await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
		"content",
		"summary_large_image",
	);
});

for (const path of [
	"/og.png",
	"/favicon.svg",
	"/favicon.ico",
	"/apple-touch-icon.png",
]) {
	test(`${path} is served`, async ({ request }) => {
		expect((await request.get(path)).ok()).toBe(true);
	});
}
