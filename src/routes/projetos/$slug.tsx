import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/projetos/$slug")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/projetos/$slug"!</div>;
}
