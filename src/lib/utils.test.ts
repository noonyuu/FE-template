import { describe, expect, it } from "vite-plus/test";

import { cn } from "./utils";

describe("cn", () => {
	it("merges class names", () => {
		expect(cn("px-2", "py-1")).toBe("px-2 py-1");
	});

	it("resolves conflicting tailwind classes with the last one winning", () => {
		expect(cn("px-2", "px-4")).toBe("px-4");
	});

	it("supports conditional classes", () => {
		expect(cn("base", false, { hidden: false }, "visible")).toBe(
			"base visible",
		);
	});
});
