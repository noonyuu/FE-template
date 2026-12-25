import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

// https://vite.dev/config/
export default defineConfig({
	staged: { "*": "vp check --fix" },
	fmt: {
		useTabs: true,
		printWidth: 80,
		sortImports: {},
		sortTailwindcss: {
			stylesheet: "./src/index.css",
			functions: ["cn", "cva", "clsx"],
		},
		ignorePatterns: ["pnpm-lock.yaml"],
	},
	lint: {
		plugins: ["typescript", "react", "unicorn", "oxc", "jsx-a11y"],
		jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
		// 既定の warn では検査が失敗せず CI を通ってしまう
		categories: { correctness: "error" },
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",
			eqeqeq: "error",
			"no-restricted-properties": [
				"error",
				{
					object: "document",
					property: "addEventListener",
					message:
						"React のイベントハンドラを使う。外部の状態を購読する場合は useSyncExternalStore を検討する。",
				},
			],
			"react/rules-of-hooks": "error",
			"typescript/no-explicit-any": "error",
			"typescript/no-non-null-assertion": "error",
			"typescript/no-unsafe-type-assertion": "error",
		},
		overrides: [
			{
				files: ["src/{components,features,hooks,lib}/**"],
				rules: {
					"no-restricted-imports": [
						"error",
						{
							patterns: [
								{
									group: [
										"@/app/**",
										"@/routes/**",
										"@/features/**",
										"../**/app/**",
										"../**/routes/**",
										"../**/features/**",
									],
									message:
										"共通部品や feature から app / routes / 他の feature は参照しない。組み合わせは routes で行い、同じ feature 内は相対パスで import する。",
								},
							],
						},
					],
				},
			},
		],
		options: { typeAware: true, typeCheck: true },
	},
	plugins: lazyPlugins(() => [react(), tailwindcss()]),
	resolve: {
		alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
	},
	test: {
		environment: "jsdom",
		setupFiles: ["./src/test/setup.ts"],
		include: ["src/**/*.test.{ts,tsx}"],
		coverage: {
			provider: "v8",
			reporter: ["text", "html"],
			include: ["src/**"],
			exclude: [
				"src/**/*.test.{ts,tsx}",
				"src/**/*.stories.{ts,tsx}",
				"src/test/**",
				"src/main.tsx",
			],
		},
	},
});
