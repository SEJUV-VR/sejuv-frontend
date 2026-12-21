import { Link } from "@tanstack/react-router";
import { IconBadge } from "@/components/IconBadge";
import { cardClass, stretchedLink } from "@/helpers/card";
import type { ProjectSummaryCardProps } from "@/types/components/card";

// Short project card of the home page. The full one (with "Para quem" and dates) is ProjectCard.
export function ProjectSummaryCard({
	title,
	description,
	icon,
	theme,
	linkLabel = "Saiba mais",
	link,
}: ProjectSummaryCardProps) {
	return (
		<article
			className={`${cardClass} flex flex-col items-start gap-3 p-6 hover:-translate-y-0.5`}
		>
			<IconBadge icon={icon} theme={theme} iconClassName="size-6.5" />
			<h3 className="text-titulo-card-25 text-texto-principal">{title}</h3>
			<p className="text-texto-pequeno-14">{description}</p>
			<Link
				{...link}
				className={`${stretchedLink} mt-auto pt-2 text-texto-link-15 text-texto-marca underline underline-offset-4`}
			>
				{linkLabel}
			</Link>
		</article>
	);
}
