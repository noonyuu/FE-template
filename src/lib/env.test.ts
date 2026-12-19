import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import { env } from "./env";

describe("env", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it("returns the value when the variable is set", () => {
		vi.stubEnv("VITE_API_BASE_URL", "http://localhost:8787");
		expect(env.apiBaseUrl).toBe("http://localhost:8787");
	});

	it("throws when the variable is empty", () => {
		vi.stubEnv("VITE_API_BASE_URL", "");
		expect(() => env.apiBaseUrl).toThrow("VITE_API_BASE_URL");
	});
});
