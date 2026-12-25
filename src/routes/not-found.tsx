import { FallbackPage } from "@/components/fallback-page";

export function NotFoundPage() {
	return (
		<FallbackPage>
			<p className="text-6xl font-bold text-gray-300">404</p>
			<h1 className="text-xl font-semibold">ページが見つかりません</h1>
		</FallbackPage>
	);
}
