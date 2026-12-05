import { expect, test } from "@playwright/test";

test.describe("not-found", () => {
	test("shows the 404 page for unknown routes", async ({ page }) => {
		await page.goto("/no-such-page");
		await expect(
			page.getByRole("heading", { name: "ページが見つかりません" }),
		).toBeVisible();
	});

	test("navigates back to home", async ({ page }) => {
		await page.goto("/no-such-page");
		await page.getByRole("link", { name: "トップに戻る" }).click();
		await expect(
			page.getByRole("heading", { name: "FE Template" }),
		).toBeVisible();
	});
});
