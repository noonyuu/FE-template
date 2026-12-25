import { QueryClientProvider } from "@tanstack/react-query";
import { type RenderOptions, render } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { MemoryRouter } from "react-router";

import { createQueryClient } from "@/lib/query-client";

function createTestQueryClient() {
	const queryClient = createQueryClient();
	// setDefaultOptions は全体を置き換えるため、アプリの既定値を引き継いで retry だけ変える
	const { queries } = queryClient.getDefaultOptions();
	queryClient.setDefaultOptions({ queries: { ...queries, retry: false } });
	return queryClient;
}

export function renderWithProviders(ui: ReactElement, options?: RenderOptions) {
	const queryClient = createTestQueryClient();

	function Wrapper({ children }: { children: ReactNode }) {
		return (
			<QueryClientProvider client={queryClient}>
				<MemoryRouter>{children}</MemoryRouter>
			</QueryClientProvider>
		);
	}

	return render(ui, { wrapper: Wrapper, ...options });
}
