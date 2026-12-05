import { expect, test } from "@playwright/test";

test.describe("home", () => {
	test("displays the heading", async ({ page }) => {
		await page.goto("/");
		await expect(
			page.getByRole("heading", { name: "FE Template" }),
		).toBeVisible();
	});

	test("increments the counter on click", async ({ page }) => {
		await page.goto("/");
		const button = page.getByRole("button", { name: /count is/ });

		await expect(button).toHaveText("count is 0");
		await button.click();
		await expect(button).toHaveText("count is 1");
	});

	test("resets the counter", async ({ page }) => {
		await page.goto("/");
		const counter = page.getByRole("button", { name: /count is/ });
		const reset = page.getByRole("button", { name: "reset" });

		await expect(reset).toBeDisabled();
		await counter.click();
		await expect(reset).toBeEnabled();
		await reset.click();
		await expect(counter).toHaveText("count is 0");
	});

	test("loads example items asynchronously", async ({ page }) => {
		await page.goto("/");
		await expect(page.getByText("読み込み中...")).toBeVisible();
		await expect(page.getByText("Example 1")).toBeVisible();
	});
});
