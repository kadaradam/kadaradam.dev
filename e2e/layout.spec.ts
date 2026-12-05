import { expect, test } from "@playwright/test";

// phones upright and on their side, tablets, laptops, then a 1280 px window at 200% and 400% zoom
const SCREENS = [
	[320, 568],
	[360, 640],
	[375, 667],
	[390, 844],
	[430, 932],
	[667, 375],
	[844, 390],
	[932, 430],
	[640, 900],
	[768, 1024],
	[1024, 768],
	[1366, 650],
	[1440, 900],
	[1920, 1080],
	[2560, 1440],
	[640, 360],
	[320, 180],
] as const;

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("shows the first button on a 375 by 667 screen", async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 667 });
	await page.goto("/");

	await expect(
		page.getByRole("link", { name: "Tell me your slowest task" }),
	).toBeInViewport({ ratio: 1 });
});

for (const [width, height] of SCREENS) {
	test(`fits a ${width} by ${height} screen`, async ({ page }) => {
		await page.setViewportSize({ width, height });
		await page.goto("/");

		const fit = await page.evaluate(() => {
			const chores = [...document.querySelectorAll(".chores s")];
			return {
				overflow:
					document.documentElement.scrollWidth -
					document.documentElement.clientWidth,
				choreRight: Math.max(
					...chores.map((chore) => chore.getBoundingClientRect().right),
				),
				highlight:
					document.querySelector(".hl")?.getBoundingClientRect().height ?? 0,
				headline: Number.parseFloat(
					getComputedStyle(document.querySelector("h1") ?? document.body)
						.fontSize,
				),
			};
		});
		expect(fit.overflow).toBe(0);
		expect(fit.choreRight).toBeLessThanOrEqual(width);
		// the highlighted words must stay on one line
		expect(fit.highlight).toBeLessThan(fit.headline * 1.6);
	});
}
