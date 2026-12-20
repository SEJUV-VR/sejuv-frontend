import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { cardClass } from "@/helpers/card";
import type { LinkCardProps } from "@/types/components/card";

// A whole row that is one link: "Talvez você encontre a resposta aqui" (Contato) and
// "Outros projetos" (project page).
export function LinkCard({ link, children }: LinkCardProps) {
	return (
		<Link
			{...link}
			className={`${cardClass} flex items-center justify-between gap-4 px-5.5 py-5 text-texto-link-15 text-texto-principal focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-borda-foco`}
		>
			{children}
			<Icon name="arrow-right" className="size-5 shrink-0 text-texto-marca" />
		</Link>
	);
}
