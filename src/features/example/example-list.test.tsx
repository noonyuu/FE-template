import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";

import { renderWithProviders } from "@/test/utils";

import { ExampleList } from "./example-list";

const { queryFn } = vi.hoisted(() => ({ queryFn: vi.fn() }));

vi.mock("./api", () => ({
	exampleQueryOptions: {
		queryKey: ["example", "items"],
		queryFn,
	},
}));

describe("ExampleList", () => {
	beforeEach(() => {
		queryFn.mockResolvedValue([{ id: 1, title: "Example 1" }]);
	});

	it("shows items after the loading state", async () => {
		renderWithProviders(<ExampleList />);

		expect(screen.getByText("読み込み中...")).toBeInTheDocument();
		expect(await screen.findByText("Example 1")).toBeInTheDocument();
		expect(screen.queryByText("読み込み中...")).not.toBeInTheDocument();
	});

	it("shows an error message when the query fails", async () => {
		queryFn.mockRejectedValue(new Error("test error"));
		renderWithProviders(<ExampleList />);

		expect(await screen.findByText(/取得に失敗しました/)).toBeInTheDocument();
	});

	it("refetches when the refetch button is clicked", async () => {
		const user = userEvent.setup();
		renderWithProviders(<ExampleList />);
		await screen.findByText("Example 1");
		const callsBefore = queryFn.mock.calls.length;

		await user.click(screen.getByRole("button", { name: "refetch" }));

		expect(queryFn.mock.calls.length).toBeGreaterThan(callsBefore);
	});
});
