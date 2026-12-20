import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/juventude-em-dados")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/juventude-em-dados"!</div>;
}
