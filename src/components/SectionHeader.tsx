import type {
	SectionHeaderProps,
	SectionSize,
	SectionTone,
} from "@/types/components/section";

const eyebrowTone: Record<SectionTone, string> = {
	light: "text-texto-eyebrow",
	// Orange does not reach 4.5:1 on mint.
	mint: "text-texto-principal",
	dark: "text-texto-destaque",
};

const sizes: Record<
	SectionSize,
	{ title: string; text: string; width: string }
> = {
	lg: {
		title: "lg:text-titulo-h2-46",
		text: "text-texto-lead-18",
		width: "max-w-xl",
	},
	md: {
		title: "lg:text-titulo-h2-40",
		text: "text-texto-corpo-16",
		width: "max-w-3xl",
	},
	sm: { title: "", text: "text-texto-corpo-16", width: "max-w-3xl" },
};

// Eyebrow, title and short text that open a page section; the h2 of the section.
export function SectionHeader({
	eyebrow,
	title,
	description,
	action,
	tone = "light",
	size = "lg",
}: SectionHeaderProps) {
	const textTone =
		tone === "dark" ? "text-texto-inverso" : "text-texto-principal";

	return (
		<div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div className={`flex flex-col gap-2 ${sizes[size].width}`}>
				{eyebrow && (
					<p
						className={`text-etiqueta-sobretitulo-14 uppercase ${eyebrowTone[tone]}`}
					>
						{eyebrow}
					</p>
				)}
				<h2 className={`text-titulo-h3-32 ${sizes[size].title} ${textTone}`}>
					{title}
				</h2>
				{description && (
					<p className={`${sizes[size].text} ${textTone}`}>{description}</p>
				)}
			</div>
			{action}
		</div>
	);
}
