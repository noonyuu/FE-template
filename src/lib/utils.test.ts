import { describe, expect, it } from "vite-plus/test";

import { cn } from "./utils";

import indexCss from "../index.css?raw";

// @theme の名前空間 → [ユーティリティ, 同じグループの標準クラス]
const themeNamespaces = {
	animate: ["animate", "animate-spin"],
	aspect: ["aspect", "aspect-video"],
	"background-image": ["bg", "bg-none"],
	blur: ["blur", "blur-sm"],
	"border-width": ["border", "border-2"],
	container: ["max-w", "max-w-md"],
	"drop-shadow": ["drop-shadow", "drop-shadow-sm"],
	ease: ["ease", "ease-in"],
	"font-weight": ["font", "font-bold"],
	"grid-template-columns": ["grid-cols", "grid-cols-2"],
	"grid-template-rows": ["grid-rows", "grid-rows-2"],
	"inset-shadow": ["inset-shadow", "inset-shadow-sm"],
	leading: ["leading", "leading-none"],
	opacity: ["opacity", "opacity-50"],
	perspective: ["perspective", "perspective-near"],
	radius: ["rounded", "rounded-md"],
	"ring-width": ["ring", "ring-2"],
	shadow: ["shadow", "shadow-sm"],
	spacing: ["p", "p-4"],
	"text-shadow": ["text-shadow", "text-shadow-sm"],
	text: ["text", "text-sm"],
	tracking: ["tracking", "tracking-wide"],
	"transition-duration": ["duration", "duration-150"],
	"z-index": ["z", "z-10"],
} as const;

describe("cn", () => {
	it("merges class names", () => {
		expect(cn("px-2", "py-1")).toBe("px-2 py-1");
	});

	it("resolves conflicting tailwind classes with the last one winning", () => {
		expect(cn("px-2", "px-4")).toBe("px-4");
	});

	it("supports conditional classes", () => {
		expect(cn("flex", false, { hidden: false }, "visible")).toBe(
			"flex visible",
		);
	});

	it("knows every custom token defined in index.css", () => {
		const tokens = [...indexCss.matchAll(/(?:^|[{;])\s*--([a-z][\w-]*)\s*:/gm)]
			.map(([, token = ""]) => token)
			.filter((token) => !token.includes("--"));
		expect(tokens).toContain("color-brand-600");

		const unregistered = tokens.filter((token) => {
			const namespace = Object.entries(themeNamespaces)
				// text-shadow を text より先に判定するため、長い名前から照合する
				.sort(([a], [b]) => b.length - a.length)
				.find(([name]) => token.startsWith(`${name}-`));
			if (!namespace) return false;

			const [name, [utility, standardClass]] = namespace;
			const customClass = `${utility}-${token.slice(name.length + 1)}`;
			return cn(customClass, standardClass) !== standardClass;
		});
		expect(unregistered).toEqual([]);
	});
});
