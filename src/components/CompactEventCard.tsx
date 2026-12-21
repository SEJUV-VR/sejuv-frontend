import { Link } from "@tanstack/react-router";
import { cardClass, stretchedLink } from "@/helpers/card";
import type { CompactEventCardProps } from "@/types/components/card";

// "Outros eventos" at the bottom of an event page: thumbnail on the left, no button.
export function CompactEventCard({
	title,
	date,
	time,
	place,
	image,
	imageAlt,
	link,
}: CompactEventCardProps) {
	return (
		<article className={`${cardClass} flex items-center gap-4.5 p-4`}>
			<div className="h-20 w-30 shrink-0 overflow-hidden rounded-icone bg-fundo-imagem">
				<img
					src={image}
					alt={imageAlt}
					loading="lazy"
					className="size-full object-cover"
				/>
			</div>
			<div className="min-w-0">
				<p className="text-etiqueta-chip-12 text-texto-eyebrow uppercase">
					{date} · {time}
				</p>
				<h3 className="text-titulo-card-22 text-texto-principal">
					<Link {...link} className={stretchedLink}>
						{title}
					</Link>
				</h3>
				<p className="text-texto-legenda-13 text-texto-secundario">{place}</p>
			</div>
		</article>
	);
}
