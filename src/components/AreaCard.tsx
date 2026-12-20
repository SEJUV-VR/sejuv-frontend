import { Link } from "@tanstack/react-router";
import { cardClass, stretchedLink } from "@/helpers/card";
import type { AreaCardProps } from "@/types/components/card";

// "Explore por área" of the Agenda page: Cultura, Esporte, Ensino.
export function AreaCard({
	title,
	description,
	image,
	imageAlt,
	linkLabel,
	link,
}: AreaCardProps) {
	return (
		<article className={`${cardClass} flex flex-col`}>
			<div className="aspect-3/2 overflow-hidden bg-fundo-imagem">
				<img
					src={image}
					alt={imageAlt}
					loading="lazy"
					className="size-full object-cover"
				/>
			</div>
			<div className="flex flex-1 flex-col items-start gap-2 p-6">
				<h3 className="text-titulo-h3-30 text-texto-principal">{title}</h3>
				<p className="text-texto-pequeno-14">{description}</p>
				<Link
					{...link}
					className={`${stretchedLink} mt-auto pt-2 text-texto-link-15 text-texto-marca underline underline-offset-4`}
				>
					{linkLabel}
				</Link>
			</div>
		</article>
	);
}
