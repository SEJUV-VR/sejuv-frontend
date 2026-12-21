import { Link } from "@tanstack/react-router";
import { IconBadge } from "@/components/IconBadge";
import { cardClass, staticCardClass, stretchedLink } from "@/helpers/card";
import type { InfoRowCardProps } from "@/types/components/card";

// Icon + label + value in a row. Three uses in the Figma:
// - "Use os dados" (Juventude em Dados): size md, `href` to the file
// - "Canais de atendimento" (Contato): size sm, no link (or `href="tel:..."`)
// - "Como os dados são feitos": size md, `link` to a page
export function InfoRowCard({
	icon,
	title,
	children,
	size = "md",
	theme,
	link,
	href,
}: InfoRowCardProps) {
	const linkClass = `${stretchedLink} text-texto-principal`;

	return (
		<article
			className={`${link || href ? cardClass : staticCardClass} flex items-center gap-4 p-5.5`}
		>
			<IconBadge icon={icon} theme={theme} size={size} />
			<div className="min-w-0">
				<h3 className="font-sans text-texto-botao-16 text-texto-principal">
					{link ? (
						<Link {...link} className={linkClass}>
							{title}
						</Link>
					) : href ? (
						<a href={href} className={linkClass}>
							{title}
						</a>
					) : (
						title
					)}
				</h3>
				<p
					className={`text-texto-secundario ${size === "sm" ? "text-texto-corpo-15" : "text-texto-legenda-13"}`}
				>
					{children}
				</p>
			</div>
		</article>
	);
}
