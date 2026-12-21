import type { KbdProps } from "@/types/components/kbd";

// A key on the keyboard, for the shortcuts: <Kbd>Alt</Kbd> + <Kbd>1</Kbd>.
export function Kbd({ children }: KbdProps) {
	return (
		<kbd className="inline-block min-w-12 rounded-controle border border-borda-campo bg-fundo-pagina px-2.5 py-0.75 text-center font-sans text-texto-pequeno-14 font-semibold text-texto-principal">
			{children}
		</kbd>
	);
}
