import { createBrowserRouter } from "react-router";

import { RouteError } from "@/components/route-error";
import { RootLayout } from "@/routes/root";

export const router = createBrowserRouter([
	{
		path: "/",
		Component: RootLayout,
		ErrorBoundary: RouteError,
		children: [
			{
				index: true,
				lazy: async () => {
					const { HomePage } = await import("@/routes/home");
					return { Component: HomePage };
				},
			},
			{
				path: "*",
				lazy: async () => {
					const { NotFoundPage } = await import("@/routes/not-found");
					return { Component: NotFoundPage };
				},
			},
		],
	},
]);
