import { expect, test } from "@playwright/test";

test("an unknown URL shows the not found page", async ({ page }) => {
	const response = await page.goto("/no-such-page/");

	expect(response?.status()).toBe(404);
	await expect(
		page.getByRole("heading", {
			level: 1,
			name: "There is no page at this address.",
		}),
	).toBeVisible();

	await page.getByRole("link", { name: "Go to the home page" }).click();
	await expect(page).toHaveURL("/");
});
