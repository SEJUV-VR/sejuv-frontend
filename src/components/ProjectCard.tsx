import { Link, type LinkProps } from "@tanstack/react-router";
import type { IconName } from "@/assets/icons";
import { buttonClass } from "@/components/Button";
import { cardClass, stretchedLink } from "@/components/cardStyles";
import { Icon } from "@/components/Icon";
import type { AreaTheme } from "@/components/Tag";

// Header band color follows the project's area.
const bands: Record<AreaTheme, string> = {
	culture: "bg-fundo-chip-cultura",
	sport: "bg-fundo-chip-esporte",
	education: "bg-fundo-chip-educacao",
	citizenship: "bg-fundo-chip-cidadania",
};

interface ProjectCardProps {
	title: string;
	subtitle: string;
	description: string;
	audience: string;
	enrollment: string;
	theme: AreaTheme;
	icon: IconName;
	link: LinkProps;
}

export function ProjectCard({
	title,
	subtitle,
	description,
	audience,
	enrollment,
	theme,
	icon,
	link,
}: ProjectCardProps) {
	return (
		<article className={`${cardClass} flex flex-col`}>
			<div
				className={`flex items-center gap-4 px-6.5 py-5.5 text-texto-principal ${bands[theme]}`}
			>
				<span
					aria-hidden="true"
					className="grid size-14 shrink-0 place-items-center rounded-full bg-fundo-superficie"
				>
					<Icon name={icon} className="size-7.5" />
				</span>
				<div>
					<h3 className="text-titulo-h3-30">{title}</h3>
					<p className="text-texto-corpo-15">{subtitle}</p>
				</div>
			</div>
			<div className="flex flex-1 flex-col items-start gap-4 p-6.5">
				<p className="text-texto-corpo-16">{description}</p>
				<dl className="flex flex-col gap-2 text-texto-corpo-15">
					<div className="flex gap-3">
						<dt className="w-25 shrink-0 font-semibold">Para quem</dt>
						<dd>{audience}</dd>
					</div>
					<div className="flex gap-3">
						<dt className="w-25 shrink-0 font-semibold">Inscrições</dt>
						<dd>{enrollment}</dd>
					</div>
				</dl>
				<Link
					{...link}
					className={`${buttonClass("primary")} ${stretchedLink} mt-auto`}
				>
					Ver projeto e inscrever-se
					<Icon name="arrow-right" className="size-5" />
				</Link>
			</div>
		</article>
	);
}
