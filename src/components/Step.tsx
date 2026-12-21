import type { StepBackground, StepProps } from "@/types/components/step";

const backgrounds = {
	dark: {
		title: "text-texto-inverso",
		text: "text-texto-inverso",
		line: "bg-borda-inversa/20",
	},
	light: {
		title: "text-texto-principal",
		text: "text-texto-secundario",
		line: "bg-borda-marca/20",
	},
} satisfies Record<StepBackground, unknown>;

// Always stacked: render inside an <ol>.
export function Step({
	number,
	title,
	children,
	background = "dark",
	last = false,
}: StepProps) {
	const style = backgrounds[background];

	return (
		<li className="flex gap-4">
			<div className="flex flex-col items-center gap-2">
				<span className="grid size-11 shrink-0 place-items-center rounded-full bg-fundo-atencao font-titulo text-numero-passo-22 text-texto-principal">
					{number}
				</span>
				{!last && (
					<span
						aria-hidden="true"
						className={`w-0.5 grow rounded-full ${style.line}`}
					/>
				)}
			</div>
			<div className={last ? "pt-1" : "pt-1 pb-6"}>
				<h3 className={`text-texto-titulo-passo-17 ${style.title}`}>{title}</h3>
				<p className={`text-texto-pequeno-14 ${style.text}`}>{children}</p>
			</div>
		</li>
	);
}
