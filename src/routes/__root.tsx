import {
	createRootRoute,
	Outlet,
	useRouterState,
} from "@tanstack/react-router";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

function RootLayout() {
	// A 404 is a page on its own: no header, no footer. A URL no route matches leaves only the
	// root match; a notFound() thrown by a route marks that match instead.
	const isNotFound = useRouterState({
		select: (state) =>
			state.matches.length === 1 ||
			state.matches.some((match) => match.status === "notFound"),
	});
	if (isNotFound) {
		return (
			<main id="conteudo">
				<Outlet />
			</main>
		);
	}

	// Every other page sits between the header and the footer. The <main> is the target of
	// the header's "skip to content" link, so pages must not render their own <main>.
	return (
		<div className="flex min-h-screen flex-col">
			<Header />
			<main id="conteudo" tabIndex={-1} className="flex-1 focus:outline-hidden">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}

export const Route = createRootRoute({ component: RootLayout });
