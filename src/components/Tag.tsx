import type { ReactNode } from "react";
import type { IconName } from "@/assets/icons";
import { Icon } from "@/components/Icon";

// The four areas that also color cards (project header, etc.).
export type AreaTheme = "culture" | "sport" | "education" | "citizenship";

export type TagTheme =
	"culture" | "sport" | "education" | "citizenship" | "conjuvevr" | "highlight";

const themes: Record<TagTheme, string> = {
	culture: "bg-fundo-chip-cultura text-texto-chip-cultura",
	sport: "bg-fundo-chip-esporte text-texto-principal",
	education: "bg-fundo-chip-educacao text-texto-chip-educacao",
	citizenship: "bg-fundo-chip-cidadania text-texto-chip-cidadania",
	conjuvevr: "bg-fundo-marca text-texto-inverso",
	highlight: "bg-fundo-acao text-texto-sobre-acao",
};

// sm = lists, md = top of inner pages
const sizes = {
	sm: "px-3 py-1 text-etiqueta-chip-12",
	md: "px-3.5 py-1.25 text-etiqueta-chip-13",
};

interface TagProps {
	theme: TagTheme;
	size?: keyof typeof sizes;
	icon?: IconName;
	children: ReactNode;
}

export function Tag({ theme, size = "sm", icon, children }: TagProps) {
	return (
		<span
			className={`inline-flex items-center gap-1.5 rounded-pilula uppercase ${themes[theme]} ${sizes[size]}`}
		>
			{icon && <Icon name={icon} className="size-4" />}
			{children}
		</span>
	);
}
