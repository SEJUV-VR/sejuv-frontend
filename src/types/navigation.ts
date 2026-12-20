import type { LinkProps } from "@tanstack/react-router";

export interface NavItem {
	label: string;
	// Checked against the real routes.
	to: LinkProps["to"];
}
