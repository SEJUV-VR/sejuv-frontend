import type { LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

// Where the section sits: light = creme page, mint = highlight band, dark = teal band.
export type SectionTone = "light" | "mint" | "dark";

export interface SectionHeaderProps {
	// Some sections have none ("Recursos do site").
	eyebrow?: string;
	title: ReactNode;
	description?: string;
	// Usually a link styled with buttonClass(): it goes to the right on desktop.
	action?: ReactNode;
	tone?: SectionTone;
}

export interface Crumb {
	label: string;
	// Left out on the last one: it is the current page.
	link?: LinkProps;
}

export interface PageHeaderProps {
	crumbs: Crumb[];
	// The h1 of the page.
	title: ReactNode;
	// Yellow line under the title ("Secretaria Municipal da Juventude").
	subtitle?: string;
	description?: string;
	// Usually links styled with buttonClass(), in a row under the text.
	action?: ReactNode;
	// Goes to the right on desktop and below the text on smaller screens.
	photo?: { src: string; alt: string };
}
