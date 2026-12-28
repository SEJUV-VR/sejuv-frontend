import type { LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

// Where the section sits: light = creme page, mint = highlight band, dark = teal band.
export type SectionTone = "light" | "mint" | "dark";

// Title on desktop: lg = 46 px, md = 40 px, sm = 32 px (about the same on phones).
export type SectionSize = "lg" | "md" | "sm";

export interface SectionHeaderProps {
	// Some sections have none ("Recursos do site").
	eyebrow?: string;
	title: ReactNode;
	description?: string;
	// Usually a link styled with buttonClass(): it goes to the right on desktop.
	action?: ReactNode;
	tone?: SectionTone;
	size?: SectionSize;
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
	// Same place as the photo, for other content (the three steps of the Agenda).
	aside?: ReactNode;
}
