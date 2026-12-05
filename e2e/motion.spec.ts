import { expect, type Page, test } from "@playwright/test";

// every mark, mask and settle animates from a hidden state, so none of them may be animated or faded
function countUnfinished(page: Page) {
	return page.evaluate(() => {
		const styles = [
			...document.querySelectorAll(".hero, .closing, footer"),
		].flatMap((block) => [
			getComputedStyle(block, "::before"),
			...[...block.querySelectorAll("*")].map((element) =>
				getComputedStyle(element),
			),
		]);
		return styles.filter(
			(style) => style.animationName !== "none" || style.opacity !== "1",
		).length;
	});
}

test.describe("with reduced motion", () => {
	test.use({ contextOptions: { reducedMotion: "reduce" } });

	test("shows everything at once", async ({ page }) => {
		await page.goto("/");

		expect(await countUnfinished(page)).toBe(0);
	});
});

test.describe("with motion", () => {
	test.use({ contextOptions: { reducedMotion: "no-preference" } });

	test("plays the opening sequence through to the button", async ({ page }) => {
		await page.goto("/");

		await expect(page.locator("html")).toHaveClass(/\bgo\b/);
		await expect(page.locator(".hero .act")).toHaveCSS("opacity", "1");
	});

	test("shows a focused control at once", async ({ page }) => {
		await page.goto("/");
		await page.getByRole("link", { name: "Tell me your slowest task" }).focus();

		await expect(page.locator(".hero .act")).toHaveCSS(
			"animation-name",
			"none",
		);
	});

	test("brings in the closing block when it is scrolled to", async ({
		page,
	}) => {
		await page.goto("/");
		const closing = page.locator(".closing");
		await closing.scrollIntoViewIfNeeded();

		await expect(closing).toHaveClass(/\bin\b/);
		await expect(closing.locator(".ask")).toHaveCSS("opacity", "1");
		await page.locator("footer").scrollIntoViewIfNeeded();
		await expect(page.locator("footer")).toHaveClass(/\bin\b/);
	});
});

test.describe("without JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("shows everything at once", async ({ page }) => {
		await page.goto("/");

		await expect(page.locator("h1")).toBeVisible();
		expect(await countUnfinished(page)).toBe(0);
	});
});
