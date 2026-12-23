import type { LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { IconName } from "@/assets/icons";
import type { AreaTheme } from "@/types/area";
import type { IconBadgeProps, IconBadgeSize } from "@/types/components/icon";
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
	// Defaults to "Ver detalhes e inscrever-se" (vertical) or "Inscrever-se" (horizontal). Use "Ver detalhes" when there is no registration.
	linkLabel?: string;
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

// light = white card, dark = translucent card for the teal band
export type StatCardTone = "light" | "dark";

export interface StatCardProps {
	value: string;
	children: ReactNode;
	tone?: StatCardTone;
}

// Fill of the quick access card: laranja, amarelo, menta or teal of the palette.
export type QuickAccessTone = "orange" | "yellow" | "mint" | "teal";

export interface QuickAccessCardProps {
	title: string;
	// Left out in the "Qual é o seu objetivo?" variant.
	description?: string;
	icon: IconName;
	tone: QuickAccessTone;
	link: LinkProps;
}

export interface NoticeCardProps {
	title: string;
	description: string;
	icon: IconName;
	theme: AreaTheme;
	link: LinkProps;
}

export interface InfoRowCardProps {
	icon: IconName;
	title: string;
	children: ReactNode;
	size?: IconBadgeSize;
	theme?: IconBadgeProps["theme"];
	// One of the two makes the card clickable: `link` for a page, `href` for a file, tel: or mailto:.
	link?: LinkProps;
	href?: string;
}

export interface FeatureCardProps {
	icon: IconName;
	title: string;
	children: ReactNode;
	theme: AreaTheme;
}

export interface AreaCardProps {
	title: string;
	description: string;
	image: string;
	imageAlt: string;
	linkLabel: string;
	link: LinkProps;
}

export interface ProjectSummaryCardProps {
	title: string;
	description: string;
	icon: IconName;
	theme: AreaTheme;
	// Defaults to "Saiba mais".
	linkLabel?: string;
	link: LinkProps;
}

export interface CompactEventCardProps {
	title: string;
	// "20 MAI" and "14h às 17h"
	date: string;
	time: string;
	place: string;
	image: string;
	imageAlt: string;
	link: LinkProps;
}

export interface LinkCardProps {
	link: LinkProps;
	children: ReactNode;
}
