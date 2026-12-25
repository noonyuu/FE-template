import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	vi,
} from "vite-plus/test";

import { RouteError } from "./route-error";

function renderWithLoaderError(error: unknown) {
	const router = createMemoryRouter([
		{
			path: "/",
			loader: () => {
				throw error;
			},
			Component: () => null,
			ErrorBoundary: RouteError,
			HydrateFallback: () => null,
		},
	]);
	render(<RouterProvider router={router} />);
}

describe("RouteError", () => {
	beforeEach(() => {
		// React Router が捕捉したエラーを console.error に出すため、テスト出力から除く
		vi.spyOn(console, "error").mockImplementation(() => {});
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("shows the message of a thrown Error and a link to home", async () => {
		renderWithLoaderError(new Error("test error"));

		expect(
			await screen.findByRole("heading", { name: "エラーが発生しました" }),
		).toBeInTheDocument();
		expect(screen.getByText("test error")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "トップに戻る" })).toHaveAttribute(
			"href",
			"/",
		);
	});

	it("shows the status of a thrown Response", async () => {
		renderWithLoaderError(
			new Response(null, { status: 403, statusText: "Forbidden" }),
		);

		expect(
			await screen.findByRole("heading", { name: "403 Forbidden" }),
		).toBeInTheDocument();
	});
});
