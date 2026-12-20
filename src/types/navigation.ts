import type { LinkProps } from "@tanstack/react-router";

export interface NavItem {
	label: string;
	// Checked against the real routes.
	to: LinkProps["to"];
}

export interface SkipLink {
	label: string;
	// Id of the content, the menu or the footer on the same page.
	href: `#${string}`;
	// Alt + this key does what the link does.
	key: "1" | "2" | "3";
}
