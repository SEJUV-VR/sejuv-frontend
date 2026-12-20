import type { ReactNode } from "react";

interface StatCardProps {
	value: string;
	children: ReactNode;
}

// One number and what it means. Not a link, so it has no hover state.
export function StatCard({ value, children }: StatCardProps) {
	return (
		<div className="flex flex-col gap-1 rounded-card border border-borda-card bg-fundo-superficie p-6">
			<p className="font-titulo text-titulo-h2-42 text-texto-marca">{value}</p>
			<p className="text-texto-corpo-15">{children}</p>
		</div>
	);
}
