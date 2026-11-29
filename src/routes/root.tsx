import { Link, Outlet } from "react-router";

export function RootLayout() {
	return (
		<div className="flex min-h-svh flex-col">
			<header className="border-b border-gray-200">
				<nav className="mx-auto flex h-14 max-w-5xl items-center px-4">
					<Link to="/" className="font-semibold">
						FE Template
					</Link>
				</nav>
			</header>
			<main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
				<Outlet />
			</main>
		</div>
	);
}
