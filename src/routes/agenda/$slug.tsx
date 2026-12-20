import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/agenda/$slug")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/agenda/$slug"!</div>;
}
