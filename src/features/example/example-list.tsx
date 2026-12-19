import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/button";

import { exampleQueryOptions } from "./api";

export function ExampleList() {
	const { data, isPending, isError, error, refetch, isFetching } =
		useQuery(exampleQueryOptions);

	return (
		<section className="space-y-3 rounded-md border border-gray-200 p-4">
			<div className="flex items-center justify-between">
				<h2 className="text-lg font-semibold">Example Feature</h2>
				<Button
					variant="secondary"
					size="sm"
					onClick={() => refetch()}
					disabled={isFetching}
				>
					{isFetching ? "loading..." : "refetch"}
				</Button>
			</div>
			{isPending && <p className="text-gray-600">読み込み中...</p>}
			{isError && (
				<p className="text-red-600">取得に失敗しました: {error.message}</p>
			)}
			{data && (
				<ul className="list-inside list-disc space-y-1">
					{data.map((item) => (
						<li key={item.id}>{item.title}</li>
					))}
				</ul>
			)}
		</section>
	);
}
