import { Link, type LinkProps } from "@tanstack/react-router";
import { buttonClass } from "@/components/Button";
import { cardClass, stretchedLink } from "@/components/cardStyles";
import { Icon } from "@/components/Icon";
import { Tag, type TagTheme } from "@/components/Tag";

interface NewsCardProps {
	title: string;
	// Shown as written ("6 de outubro de 2026"); dateTime is the same day as YYYY-MM-DD.
	date: string;
	dateTime: string;
	theme: TagTheme;
	themeLabel: string;
	image: string;
	imageAlt: string;
	link: LinkProps;
}

// List item of the Notícias page.
export function NewsCard({
	title,
	date,
	dateTime,
	theme,
	themeLabel,
	image,
	imageAlt,
	link,
}: NewsCardProps) {
	return (
		<article className={`${cardClass} flex flex-col md:flex-row`}>
			<div className="aspect-3/2 bg-fundo-imagem md:aspect-auto md:min-h-60 md:w-90 md:shrink-0">
				<img
					src={image}
					alt={imageAlt}
					loading="lazy"
					className="size-full object-cover"
				/>
			</div>
			<div className="flex flex-1 flex-col items-start gap-3 p-6 md:justify-center md:px-7">
				<Tag theme={theme}>{themeLabel}</Tag>
				<h3 className="text-titulo-card-25 text-texto-principal">{title}</h3>
				<div className="flex w-full items-center justify-between gap-4 text-texto-pequeno-14 text-texto-secundario">
					<time dateTime={dateTime}>{date}</time>
					<Link
						{...link}
						className={`${stretchedLink} inline-flex items-center gap-1.5 text-texto-link-15 text-texto-marca`}
					>
						Ler notícia
						<Icon name="arrow-right" className="size-4.5" />
					</Link>
				</div>
			</div>
		</article>
	);
}

interface FeaturedNewsCardProps {
	title: string;
	excerpt: string;
	image: string;
	imageAlt: string;
	link: LinkProps;
}

// Big card at the top of the Notícias page.
export function FeaturedNewsCard({
	title,
	excerpt,
	image,
	imageAlt,
	link,
}: FeaturedNewsCardProps) {
	return (
		<article className={`${cardClass} flex flex-col lg:flex-row`}>
			<div className="aspect-4/3 bg-fundo-imagem lg:aspect-auto lg:w-1/2 lg:shrink-0">
				<img src={image} alt={imageAlt} className="size-full object-cover" />
			</div>
			<div className="flex flex-col items-start justify-center gap-5 p-6 lg:px-11 lg:py-10">
				<Tag theme="highlight" size="md" icon="star">
					Destaque
				</Tag>
				<h3 className="text-titulo-h2-40 text-texto-principal">{title}</h3>
				<p className="text-texto-lead-18">{excerpt}</p>
				<Link
					{...link}
					className={`${buttonClass("primary")} ${stretchedLink}`}
				>
					Ler notícia completa
					<Icon name="arrow-right" className="size-5" />
				</Link>
			</div>
		</article>
	);
}
