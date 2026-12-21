import { Link } from "@tanstack/react-router";
import { IconBadge } from "@/components/IconBadge";
import { filledCardClass, stretchedLink } from "@/helpers/card";
import type {
	QuickAccessCardProps,
	QuickAccessTone,
} from "@/types/components/card";

// Fill and text color of each tone (the text stays at least 4.5:1 on its fill).
const tones: Record<QuickAccessTone, string> = {
	orange: "bg-fundo-acao text-texto-sobre-acao",
	yellow: "bg-fundo-atencao text-texto-principal",
	mint: "bg-fundo-destaque text-texto-principal",
	teal: "bg-fundo-marca text-texto-inverso",
};

// "Acesso rápido" on the home page. Without a description it is the "Qual é o seu objetivo?"
// card of the Projetos page (smaller icon, title in Poppins).
export function QuickAccessCard({
	title,
	description,
	icon,
	tone,
	link,
}: QuickAccessCardProps) {
	return (
		<article
			className={`${filledCardClass} ${tones[tone]} flex flex-col items-start gap-3 p-5.5`}
		>
			<IconBadge
				icon={icon}
				theme="current"
				iconClassName={description ? "size-8" : "size-7"}
			/>
			<div>
				<h3
					className={
						description
							? "text-titulo-card-21"
							: "font-sans text-texto-botao-16"
					}
				>
					<Link {...link} className={stretchedLink}>
						{title}
					</Link>
				</h3>
				{description && <p className="text-texto-legenda-13">{description}</p>}
			</div>
		</article>
	);
}
