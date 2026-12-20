import { Link, type LinkProps } from "@tanstack/react-router";
import type { IconName } from "@/assets/icons";
import { buttonClass } from "@/components/Button";
import { cardClass, stretchedLink } from "@/components/cardStyles";
import { Icon } from "@/components/Icon";
import { type AreaTheme, Tag } from "@/components/Tag";

interface EventCardProps {
	title: string;
	day: string;
	month: string;
	theme: AreaTheme;
	themeLabel: string;
	image: string;
	imageAlt: string;
	location: string;
	time: string;
	registration: string;
	link: LinkProps;
	// vertical = grid on the home page, horizontal = list on the Agenda
	// (the horizontal card stacks like the vertical one below the lg breakpoint)
	layout?: "vertical" | "horizontal";
}

export function EventCard({
	title,
	day,
	month,
	theme,
	themeLabel,
	image,
	imageAlt,
	location,
	time,
	registration,
	link,
	layout = "vertical",
}: EventCardProps) {
	const horizontal = layout === "horizontal";
	const meta: [IconName, string][] = [
		["location", location],
		["clock", time],
		["registration", registration],
	];

	return (
		<article
			className={`${cardClass} flex flex-col ${horizontal ? "lg:flex-row" : ""}`}
		>
			{horizontal && (
				<div className="hidden w-28 shrink-0 flex-col items-center justify-center bg-fundo-marca text-texto-inverso lg:flex">
					<span className="font-titulo text-titulo-h2-40">{day}</span>
					<span className="text-etiqueta-chip-13 uppercase">{month}</span>
				</div>
			)}

			<div
				className={`relative aspect-3/2 bg-fundo-imagem ${horizontal ? "lg:aspect-auto lg:w-90 lg:shrink-0" : ""}`}
			>
				<img
					src={image}
					alt={imageAlt}
					loading="lazy"
					className="size-full object-cover"
				/>
				<div
					className={`absolute top-3.5 left-3.5 grid h-13 w-12.5 place-content-center rounded-campo bg-fundo-marca text-center text-texto-inverso ${horizontal ? "lg:hidden" : ""}`}
				>
					<span className="font-titulo text-titulo-card-25 leading-none">
						{day}
					</span>
					<span className="text-etiqueta-chip-12 uppercase">{month}</span>
				</div>
			</div>

			<div
				className={`flex flex-1 flex-col gap-3 p-5.5 ${horizontal ? "lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-7" : ""}`}
			>
				<div className="flex flex-col items-start gap-3">
					<Tag theme={theme}>{themeLabel}</Tag>
					<h3
						className={`${horizontal ? "text-titulo-card-25" : "text-titulo-card-22"} text-texto-principal`}
					>
						{title}
					</h3>
					<ul
						className={`flex gap-2 text-texto-corpo-15 ${horizontal ? "flex-col lg:flex-row lg:flex-wrap lg:gap-x-6" : "flex-col"}`}
					>
						{meta.map(([icon, text]) => (
							<li key={icon} className="flex items-center gap-2">
								<Icon name={icon} className="size-4.5 shrink-0" />
								{text}
							</li>
						))}
					</ul>
				</div>

				{horizontal ? (
					<Link
						{...link}
						className={`${buttonClass("primary")} ${stretchedLink} self-start lg:shrink-0 lg:self-center`}
					>
						Inscrever-se
						<Icon name="arrow-right" className="size-5" />
					</Link>
				) : (
					<Link
						{...link}
						className={`${stretchedLink} mt-auto pt-2 text-texto-link-15 text-texto-marca underline underline-offset-4`}
					>
						Ver detalhes e inscrever-se
					</Link>
				)}
			</div>
		</article>
	);
}
