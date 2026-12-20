import type { ButtonHTMLAttributes } from "react";
import type { IconName } from "@/assets/icons";
import { Icon } from "@/components/Icon";

export type ButtonVariant =
	"primary" | "secondary" | "outline" | "outline-light" | "highlight" | "light";

const variants: Record<ButtonVariant, string> = {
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

// Also use this on links: <Link to="/agenda" className={buttonClass("primary")}>
export function buttonClass(variant: ButtonVariant = "primary") {
	return `inline-flex h-12 items-center justify-center gap-2 rounded-pilula px-6 text-texto-botao-16 transition-colors disabled:opacity-50 ${variants[variant]}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	icon?: IconName;
}

export function Button({
	variant,
	icon,
	type = "button",
	className = "",
	children,
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={`${buttonClass(variant)} ${className}`}
			{...props}
		>
			{children}
			{icon && <Icon name={icon} className="size-5" />}
		</button>
	);
}
