import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export function RouteError() {
	const error = useRouteError();

	let title = "エラーが発生しました";
	let detail: string | undefined;

	if (isRouteErrorResponse(error)) {
		title = `${error.status} ${error.statusText}`;
	} else if (error instanceof Error) {
		detail = error.message;
	}

	return (
		<div className="flex flex-col items-center gap-4 py-16 text-center">
			<h1 className="text-xl font-semibold">{title}</h1>
			{detail && <p className="text-gray-600">{detail}</p>}
			{import.meta.env.DEV && error instanceof Error && error.stack && (
				<pre className="max-w-full overflow-auto rounded-md bg-gray-100 p-4 text-left text-xs">
					{error.stack}
				</pre>
			)}
			<Link to="/" className="text-brand-600 underline">
				トップに戻る
			</Link>
		</div>
	);
}
