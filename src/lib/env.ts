function required(key: string): string {
	const value: unknown = import.meta.env[key];
	if (typeof value !== "string" || value === "") {
		throw new Error(
			`Missing required environment variable: ${key}. See .env.sample`,
		);
	}
	return value;
}

/**
 * 型安全な環境変数アクセス。
 * getter で遅延評価するため、使用しない環境では未設定でもエラーにならない。
 * 必須変数を追加する場合はここに getter を追加し、.env.sample と vite-env.d.ts も更新する。
 */
export const env = {
	get apiBaseUrl() {
		return required("VITE_API_BASE_URL");
	},
} as const;
