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
		rules: { "vite-plus/prefer-vite-plus-imports": "error" },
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
