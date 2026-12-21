import { IconBadge } from "@/components/IconBadge";
import { staticCardClass } from "@/helpers/card";
import type { FeatureCardProps } from "@/types/components/card";

// Icon, title and a short text. Not a link, so no hover ("O que o conselho faz" in ConjuveVR).
export function FeatureCard({
	icon,
	title,
	children,
	theme,
}: FeatureCardProps) {
	return (
		<article className={`${staticCardClass} flex flex-col gap-4 p-6.5`}>
			<IconBadge icon={icon} theme={theme} />
			<div>
				<h3 className="text-titulo-card-25 text-texto-principal">{title}</h3>
				<p className="text-texto-corpo-15 text-texto-secundario">{children}</p>
			</div>
		</article>
	);
}
