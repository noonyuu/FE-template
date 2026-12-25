import { env } from "./env";

export class FetchError extends Error {
	readonly status: number;

	constructor(response: Response) {
		super(`Request failed: ${response.status} ${response.statusText}`);
		this.name = "FetchError";
		this.status = response.status;
	}
}

/** レスポンスの中身は実行時まで分からないため unknown で返す。呼び出し側で検証して型を付ける。 */
export async function fetcher(
	path: `/${string}`,
	init?: RequestInit,
): Promise<unknown> {
	const headers = new Headers(init?.headers);
	// FormData などの Content-Type はブラウザに任せ、文字列の body だけを JSON とみなす
	if (typeof init?.body === "string" && !headers.has("Content-Type")) {
		headers.set("Content-Type", "application/json");
	}

	const response = await fetch(`${env.apiBaseUrl}${path}`, {
		...init,
		headers,
	});

	if (!response.ok) {
		throw new FetchError(response);
	}
	if (response.status === 204) {
		return undefined;
	}
	return response.json();
}
