import type { LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { IconName } from "@/assets/icons";
import type { AreaTheme } from "@/types/area";
import type { TagTheme } from "@/types/components/tag";

// vertical = grid on the home page, horizontal = list on the Agenda
// (the horizontal card stacks like the vertical one below the lg breakpoint)
export type EventCardLayout = "vertical" | "horizontal";

export interface EventCardProps {
	title: string;
	day: string;
	month: string;
	theme: AreaTheme;
	themeLabel: string;
	image: string;
	imageAlt: string;
	location: string;
	time: string;
	registration: string;
	link: LinkProps;
	layout?: EventCardLayout;
}

export interface NewsCardProps {
	title: string;
	// Shown as written ("6 de outubro de 2026"); dateTime is the same day as YYYY-MM-DD.
	date: string;
	dateTime: string;
	theme: TagTheme;
	themeLabel: string;
	image: string;
	imageAlt: string;
	link: LinkProps;
}

export interface FeaturedNewsCardProps {
	title: string;
	excerpt: string;
	image: string;
	imageAlt: string;
	link: LinkProps;
}

export interface ProjectCardProps {
	title: string;
	subtitle: string;
	description: string;
	audience: string;
	enrollment: string;
	theme: AreaTheme;
	icon: IconName;
	link: LinkProps;
}

export interface StatCardProps {
	value: string;
	children: ReactNode;
}
