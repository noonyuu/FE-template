import { describe, expect, it } from "vite-plus/test";

import indexCss from "./index.css?raw";

// 文字列とコメントの中の記号を構文として数えないよう、先に取り除く
const css = indexCss.replace(/"[^"]*"|'[^']*'|\/\*[\s\S]*?\*\//g, "");

describe("index.css", () => {
	it("is the only stylesheet", () => {
		const stylesheets = import.meta.glob("/src/**/*.{css,scss,sass,less}");
		expect(Object.keys(stylesheets)).toEqual(["/src/index.css"]);
		expect(indexCss).not.toMatch(/@import\s+["'][./]/);
	});

	it("defines tokens and utilities without writing selectors", () => {
		const blocks = [...css.matchAll(/([^{};]+)\{/g)].map(([, prelude = ""]) =>
			prelude.trim(),
		);
		expect(blocks).toContain("@theme");

		// 許可: at-rule、@utility 内の擬似クラス・擬似要素、@keyframes のステップ
		const allowed = /^(@|&:|from\b|to\b|[\d.]+%)/;
		expect(blocks.filter((block) => !allowed.test(block))).toEqual([]);
	});

	it("does not use !important or @apply", () => {
		expect(css).not.toMatch(/!\s*important|@apply\b/);
	});
});
