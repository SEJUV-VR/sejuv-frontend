import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComponentsPreviewPage } from "@/pages/ComponentsPreviewPage";

// Only in the "development" mode (pnpm dev, or vite build --mode development).
// Anywhere else this URL is a 404 and the page is left out of the bundle.
const isDevelopment = import.meta.env.MODE === "development";

export const Route = createFileRoute("/dev/components")({
	beforeLoad: () => {
		if (!isDevelopment) throw notFound();
	},
	component: isDevelopment ? ComponentsPreviewPage : undefined,
});
