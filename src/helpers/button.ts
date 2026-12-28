import type {
	ButtonVariant,
	IconButtonVariant,
} from "@/types/components/button";

const buttonVariants: Record<ButtonVariant, string> = {
	primary:
		"bg-fundo-acao text-texto-sobre-acao not-disabled:hover:bg-fundo-acao-hover",
	secondary:
		"bg-fundo-marca text-texto-inverso not-disabled:hover:bg-fundo-marca-escuro",
	outline:
		"border-2 border-borda-marca text-texto-marca not-disabled:hover:bg-fundo-marca not-disabled:hover:text-texto-inverso",
	"outline-light":
		"border-2 border-borda-inversa text-texto-inverso not-disabled:hover:bg-fundo-pagina not-disabled:hover:text-texto-principal",
	highlight:
		"bg-fundo-atencao text-texto-principal not-disabled:hover:bg-fundo-atencao-hover",
	light:
		"bg-fundo-pagina text-texto-principal not-disabled:hover:bg-fundo-superficie",
};

const iconButtonVariants: Record<IconButtonVariant, string> = {
	light:
		"bg-fundo-pagina text-texto-principal not-disabled:hover:bg-fundo-superficie",
	highlight:
		"bg-fundo-atencao text-texto-principal not-disabled:hover:bg-fundo-atencao-hover",
	"outline-light":
		"border-2 border-borda-inversa text-texto-inverso not-disabled:hover:bg-fundo-pagina not-disabled:hover:text-texto-principal",
	white:
		"bg-fundo-superficie text-texto-principal not-disabled:hover:bg-fundo-pagina",
};

// min-h and not h: with big text on a phone the label takes two lines.
// Also use these on links: <Link to="/agenda" className={buttonClass("primary")}>
export function buttonClass(variant: ButtonVariant = "primary") {
	return `inline-flex min-h-12 items-center justify-center gap-2 rounded-pilula px-6 py-2 text-center text-texto-botao-16 transition-colors disabled:opacity-50 ${buttonVariants[variant]}`;
}

export function iconButtonClass(variant: IconButtonVariant = "light") {
	return `inline-flex size-12 items-center justify-center rounded-full transition-colors disabled:opacity-50 ${iconButtonVariants[variant]}`;
}
