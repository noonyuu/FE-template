import { queryOptions } from "@tanstack/react-query";

export type ExampleItem = {
	id: number;
	title: string;
};

async function fetchExampleItems(): Promise<ExampleItem[]> {
	// 実際の API に接続する場合は fetcher 経由に置き換える（parseExampleItems の書き方は README の Data Fetching を参照）:
	// return parseExampleItems(await fetcher("/example"));
	await new Promise((resolve) => setTimeout(resolve, 800));
	return [
		{ id: 1, title: "Example 1" },
		{ id: 2, title: "Example 2" },
		{ id: 3, title: "Example 3" },
	];
}

export const exampleQueryOptions = queryOptions({
	queryKey: ["example", "items"],
	queryFn: fetchExampleItems,
});
