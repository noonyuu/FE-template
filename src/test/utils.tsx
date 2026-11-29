import { QueryClientProvider } from "@tanstack/react-query";
import { type RenderOptions, render } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { createQueryClient } from "@/lib/query-client";

function createTestQueryClient() {
	const queryClient = createQueryClient();
	queryClient.setDefaultOptions({
		queries: { retry: false },
	});
	return queryClient;
}

export function renderWithProviders(ui: ReactElement, options?: RenderOptions) {
	const queryClient = createTestQueryClient();

	// biome-ignore lint/correctness/noComponentHookFactories: テスト用 wrapper は render 呼び出しごとに1度だけ生成され、その生存期間内では同一インスタンスなので状態は失われない
	function Wrapper({ children }: { children: ReactNode }) {
		return (
			<QueryClientProvider client={queryClient}>
				<MemoryRouter>{children}</MemoryRouter>
			</QueryClientProvider>
		);
	}

	return render(ui, { wrapper: Wrapper, ...options });
}
