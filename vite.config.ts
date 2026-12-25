import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, lazyPlugins } from "vite-plus";

// cardClass / toneClassNames / BADGE_CLASSES のような名前の変数と prop を lint の対象にする。
// selectStyles などはライブラリに渡す CSS の値と区別できないため含めない
const classNamePattern = "([cC]lass(Names?|es)?|CLASS(_?NAMES?|ES)?)$";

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
		jsPlugins: [
			{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
			{ name: "tailwindcss", specifier: "oxlint-tailwindcss" },
		],
		settings: {
			tailwindcss: {
				entryPoint: "./src/index.css",
				attributePatterns: [classNamePattern],
				variablePatterns: [classNamePattern],
				lookupTablePatterns: [classNamePattern],
			},
		},
		rules: {
			"vite-plus/prefer-vite-plus-imports": "error",

			// スタイリング規約。理由と書き換え方は docs/styling.md を参照
			"tailwindcss/no-unknown-classes": "error",
			"tailwindcss/no-conflicting-classes": "error",
			"tailwindcss/no-contradicting-variants": "error",
			"tailwindcss/no-duplicate-classes": "error",
			"tailwindcss/no-dynamic-classes": "error",
			"tailwindcss/no-deprecated-classes": "error",
			"tailwindcss/enforce-canonical": "error",
			"tailwindcss/enforce-shorthand": "error",
			"tailwindcss/no-restricted-classes": [
				"error",
				{
					patterns: [
						{
							pattern: "[[(]",
							message:
								"arbitrary value は禁止。標準スケールか、src/index.css に定義したトークンを使う",
						},
						{
							pattern:
								"(^|:)-?(bg-(linear|gradient)-(to-|\\d)|bg-(radial|conic)(-\\d|/|$)|(from|via|to)-)",
							message:
								"グラデーションは src/index.css の @theme に --background-image-* として定義する",
						},
						{
							pattern: "!",
							message: "!（important）は禁止。競合しているクラスを見直す",
						},
						{
							pattern: "\\d\\.\\d",
							message:
								"小数ステップは禁止。最寄りの整数ステップ（4px 単位）に丸める",
						},
						{
							pattern:
								"(^|:)(not-)?@?max-[^:]+:|(^|:)not-@?(min-[^:]+|sm|md|lg|\\d?xl)(/[^:]+)?:",
							message:
								"モバイルファーストで書く。無印を最小幅のスタイルにし、sm: や md: で上書きする",
						},
					],
				},
			],
			"react/forbid-dom-props": ["error", { forbid: ["style"] }],
			"react/forbid-component-props": ["error", { forbid: ["style"] }],
			"react/forbid-elements": ["error", { forbid: ["style"] }],
			// ルール名のない disable コメントで規約全体が無効になるのを防ぐ
			"unicorn/no-abusive-eslint-disable": "error",
			"no-restricted-imports": [
				"error",
				{
					patterns: [
						{
							regex: "\\.(css|scss|sass|less)$",
							message: "CSS は src/index.css だけに置く",
						},
					],
				},
			],
		},
		overrides: [
			{
				// src/index.css を読み込むエントリポイント
				files: ["src/main.tsx", ".storybook/preview.tsx"],
				rules: { "no-restricted-imports": "off" },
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
		// 既定では CSS が空文字に置き換わり、index.css を検査するテストが機能しない
		css: true,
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
