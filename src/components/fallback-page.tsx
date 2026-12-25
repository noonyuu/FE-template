import type { ReactNode } from "react";
import { Link } from "react-router";

export function FallbackPage({ children }: { children: ReactNode }) {
	return (
		<div className="flex flex-col items-center gap-4 py-16 text-center">
			{children}
			<Link to="/" className="text-blue-600 underline">
				トップに戻る
			</Link>
		</div>
	);
}
