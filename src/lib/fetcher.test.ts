import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	vi,
} from "vite-plus/test";

import { fetcher } from "./fetcher";

const fetchMock = vi.fn<typeof fetch>();

function sentHeaders() {
	return new Headers(fetchMock.mock.lastCall?.[1]?.headers);
}

describe("fetcher", () => {
	beforeEach(() => {
		vi.stubEnv("VITE_API_BASE_URL", "http://localhost:8787");
		vi.stubGlobal("fetch", fetchMock);
	});

	afterEach(() => {
		vi.unstubAllEnvs();
		vi.unstubAllGlobals();
		fetchMock.mockReset();
	});

	it("requests the path under the base URL and returns the body", async () => {
		fetchMock.mockResolvedValue(Response.json([{ id: 1 }]));

		await expect(fetcher("/items")).resolves.toEqual([{ id: 1 }]);
		expect(fetchMock).toHaveBeenCalledWith(
			"http://localhost:8787/items",
			expect.anything(),
		);
	});

	it("forwards the request options", async () => {
		fetchMock.mockResolvedValue(Response.json({}));
		const { signal } = new AbortController();

		await fetcher("/items", { method: "POST", body: "{}", signal });

		expect(fetchMock).toHaveBeenCalledWith(
			"http://localhost:8787/items",
			expect.objectContaining({ method: "POST", body: "{}", signal }),
		);
	});

	it("rejects with FetchError when the response is not ok", async () => {
		fetchMock.mockResolvedValue(
			new Response(null, { status: 404, statusText: "Not Found" }),
		);

		await expect(fetcher("/items")).rejects.toMatchObject({
			name: "FetchError",
			status: 404,
			message: "Request failed: 404 Not Found",
		});
	});

	it("returns undefined for 204 No Content", async () => {
		fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

		await expect(
			fetcher("/items/1", { method: "DELETE" }),
		).resolves.toBeUndefined();
	});

	it.each([
		{ name: "no body", init: undefined, expected: null },
		{
			name: "a string body",
			init: { method: "POST", body: "{}" },
			expected: "application/json",
		},
		{
			name: "a FormData body",
			init: { method: "POST", body: new FormData() },
			expected: null,
		},
		{
			name: "an explicit header",
			init: {
				method: "POST",
				body: "a",
				headers: { "Content-Type": "text/plain" },
			},
			expected: "text/plain",
		},
	])("sets Content-Type to $expected for $name", async ({ init, expected }) => {
		fetchMock.mockResolvedValue(Response.json([]));

		await fetcher("/items", init);

		expect(sentHeaders().get("Content-Type")).toBe(expected);
	});
});
