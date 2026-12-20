import type { LinkProps } from "@tanstack/react-router";

type NavItem = { label: string; to: LinkProps["to"] };

// Same order in the header menu and the footer. `to` is checked against the real routes.
export const mainNav = [
	{ label: "Início", to: "/" },
	{ label: "Quem somos", to: "/quem-somos" },
	{ label: "Agenda", to: "/agenda" },
	{ label: "Projetos", to: "/projetos" },
	{ label: "Notícias", to: "/noticias" },
	{ label: "Juventude em Dados", to: "/juventude-em-dados" },
	{ label: "ConjuveVR", to: "/conjuvevr" },
] as const satisfies readonly NavItem[];

export const footerNav = [
	...mainNav,
	{ label: "Contato", to: "/contato" },
	{ label: "Acessibilidade", to: "/acessibilidade" },
] as const satisfies readonly NavItem[];
