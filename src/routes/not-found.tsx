import { Link } from "react-router";

export function NotFoundPage() {
	return (
		<div className="flex flex-col items-center gap-4 py-16 text-center">
			<p className="text-4xl font-bold text-gray-300">404</p>
			<h1 className="text-xl font-semibold">ページが見つかりません</h1>
			<Link to="/" className="text-brand-600 underline">
				トップに戻る
			</Link>
		</div>
	);
}
