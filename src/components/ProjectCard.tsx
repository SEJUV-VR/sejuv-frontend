import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { buttonClass } from "@/helpers/button";
import { areaTint, cardClass, stretchedLink } from "@/helpers/card";
import type { ProjectCardProps } from "@/types/components/card";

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
				className={`flex items-center gap-4 px-6.5 py-5.5 text-texto-principal ${areaTint[theme]}`}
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
						<dd className="min-w-0 wrap-anywhere">{audience}</dd>
					</div>
					<div className="flex gap-3">
						<dt className="w-25 shrink-0 font-semibold">Inscrições</dt>
						<dd className="min-w-0 wrap-anywhere">{enrollment}</dd>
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
