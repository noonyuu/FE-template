import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge は index.css の @theme を読まないため、色以外のトークンを
 * 追加したら名前をここに登録する（漏れは utils.test.ts が検出する）。
 */
const twMerge = extendTailwindMerge({
	extend: {
		theme: {
			animate: [],
			text: [],
		},
		classGroups: {
			"bg-image": [{ bg: [] }],
		},
	},
});

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}
