import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/acessibilidade")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/acessibilidade"!</div>;
}
