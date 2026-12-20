import type { NavItem, SkipLink } from "@/types/navigation";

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

// Targets: id="conteudo" is the <main> in routes/__root.tsx, id="menu" is the desktop nav in the Header,
// id="rodape" is the Footer.
export const skipLinks = [
	{ label: "Ir para o conteúdo", href: "#conteudo", key: "1" },
	{ label: "Ir para o menu", href: "#menu", key: "2" },
	{ label: "Ir para o rodapé", href: "#rodape", key: "3" },
] as const satisfies readonly SkipLink[];
