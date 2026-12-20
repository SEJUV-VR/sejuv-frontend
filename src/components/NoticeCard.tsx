import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { IconBadge } from "@/components/IconBadge";
import { cardClass, stretchedLink } from "@/helpers/card";
import type { NoticeCardProps } from "@/types/components/card";

// "Avisos / Oportunidades abertas" band of the Agenda page.
export function NoticeCard({
	title,
	description,
	icon,
	theme,
	link,
}: NoticeCardProps) {
	return (
		<article
			className={`${cardClass} group flex items-center gap-4.5 p-5.5 hover:-translate-y-0.5 hover:bg-fundo-pagina`}
		>
			<IconBadge icon={icon} theme={theme} />
			<div className="min-w-0 flex-1">
				<h3 className="text-titulo-card-21">
					<Link {...link} className={`${stretchedLink} text-texto-principal`}>
						{title}
					</Link>
				</h3>
				<p className="text-texto-legenda-13 text-texto-secundario">
					{description}
				</p>
			</div>
			<Icon
				name="arrow-right"
				className="size-5.5 shrink-0 text-texto-marca transition-transform group-hover:translate-x-1"
			/>
		</article>
	);
}
