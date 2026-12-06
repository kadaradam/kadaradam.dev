import { expect, test } from "@playwright/test";
import { CONTACT_EMAIL } from "../src/contact";

test("privacy page shows its heading and the contact email", async ({
	page,
}) => {
	const response = await page.goto("/privacy/");

	expect(response?.ok()).toBe(true);
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy");
	await expect(
		page.getByRole("link", { name: CONTACT_EMAIL }).first(),
	).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
});

test("footer links the home page to the privacy page", async ({ page }) => {
	await page.goto("/");

	await page
		.getByRole("contentinfo")
		.getByRole("link", { name: "Privacy" })
		.click();

	await expect(page).toHaveURL(/\/privacy\/$/);
	await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy");
});
