import { env } from "@/lib/env";

export class FetchError extends Error {
	readonly status: number;

	constructor(response: Response) {
		super(`Request failed: ${response.status} ${response.statusText}`);
		this.name = "FetchError";
		this.status = response.status;
	}
}

export async function fetcher<T>(
	path: `/${string}`,
	init?: RequestInit,
): Promise<T> {
	const headers = new Headers(init?.headers);
	if (!headers.has("Content-Type")) {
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
		return undefined as T;
	}
	return (await response.json()) as T;
}
