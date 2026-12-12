import { expect, test } from "@playwright/test";
import { BOOKING_URL, CONTACT_EMAIL } from "../src/contact";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("has one h1 with the headline", async ({ page }) => {
	await page.goto("/");

	await expect(page.locator("h1")).toHaveCount(1);
	await expect(page.locator("h1")).toHaveText(
		"I automate the work you keep putting off.",
	);
});

test("offers the call in the nav, the hero and the closing block", async ({
	page,
}) => {
	await page.goto("/");

	await expect(
		page.getByRole("link", { name: "Book a call", exact: true }),
	).toHaveAttribute("href", BOOKING_URL);
	await expect(
		page.getByRole("link", { name: "Tell me your slowest task" }),
	).toHaveAttribute("href", BOOKING_URL);
	await expect(
		page.getByRole("link", { name: "Book a free call" }),
	).toHaveAttribute("href", BOOKING_URL);
	await expect(page.getByRole("link", { name: "or email me" })).toHaveAttribute(
		"href",
		`mailto:${CONTACT_EMAIL}`,
	);
	await expect(
		page.getByRole("link", { name: "email me", exact: true }),
	).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
	await expect(
		page.getByRole("link", { name: "Email", exact: true }),
	).toHaveAttribute("href", `mailto:${CONTACT_EMAIL}`);
});

test("takes the nav links to their sections", async ({ page }) => {
	await page.goto("/");

	await page.getByRole("link", { name: "What I fix" }).click();
	await expect(
		page.getByRole("heading", { name: "What I fix" }),
	).toBeInViewport();
	await page.getByRole("link", { name: "How it works" }).click();
	await expect(
		page.getByRole("heading", { name: "How it works" }),
	).toBeInViewport();
});

test("links to the CV and LinkedIn in the footer", async ({ page }) => {
	await page.goto("/");

	await expect(page.getByRole("link", { name: "CV (PDF)" })).toHaveAttribute(
		"href",
		"/cv-adam-kadar.pdf",
	);
	await expect(page.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
		"href",
		"https://www.linkedin.com/in/kadaradam/",
	);
	const cv = await page.request.get("/cv-adam-kadar.pdf");
	expect(cv.headers()["content-type"]).toBe("application/pdf");
});
