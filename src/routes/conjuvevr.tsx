import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/conjuvevr")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/conjuvevr"!</div>;
}
