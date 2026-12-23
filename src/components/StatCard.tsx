import type { StatCardProps, StatCardTone } from "@/types/components/card";

const tones = {
	light: {
		card: "border-borda-card bg-fundo-superficie",
		value: "text-titulo-h2-42 text-texto-marca",
	},
	dark: {
		card: "border-borda-inversa/20 bg-texto-inverso/8",
		value: "text-titulo-h2-46 text-texto-destaque",
	},
} satisfies Record<StatCardTone, unknown>;

// One number and what it means. Not a link, so it has no hover state.
export function StatCard({ value, children, tone = "light" }: StatCardProps) {
	return (
		<div
			className={`flex flex-col gap-1 rounded-card border p-6 ${tones[tone].card}`}
		>
			<p className={`font-titulo ${tones[tone].value}`}>{value}</p>
			<p className="text-texto-corpo-15">{children}</p>
		</div>
	);
}
