import { createFileRoute } from "@tanstack/react-router";
import { YouthDataPage } from "@/pages/YouthDataPage";

export const Route = createFileRoute("/juventude-em-dados")({
	component: YouthDataPage,
});
