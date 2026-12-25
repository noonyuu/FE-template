import { useState } from "react";
import { Link } from "react-router";

import { Button } from "@/components/button";
import { ExampleList } from "@/features/example/example-list";

export function HomePage() {
	const [count, setCount] = useState(0);

	return (
		<div className="space-y-6">
			<h1 className="text-3xl font-bold">FE Template</h1>
			<p className="text-gray-600">
				React + Vite + Tailwind CSS のフロントエンドテンプレートです。
			</p>
			<div className="flex items-center gap-4">
				<Button onClick={() => setCount((c) => c + 1)}>count is {count}</Button>
				<Button
					variant="secondary"
					onClick={() => setCount(0)}
					disabled={count === 0}
				>
					reset
				</Button>
			</div>
			<p>
				<Link to="/no-such-page" className="text-brand-600 underline">
					存在しないページ
				</Link>
				へアクセスすると 404 ページが表示されます。
			</p>
			<ExampleList />
		</div>
	);
}
