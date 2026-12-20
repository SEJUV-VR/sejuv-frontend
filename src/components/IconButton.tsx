import type { ButtonHTMLAttributes, ReactNode } from "react";

export type IconButtonVariant =
	"light" | "highlight" | "outline-light" | "white";

const variants: Record<IconButtonVariant, string> = {
	light:
		"bg-fundo-pagina text-texto-principal not-disabled:hover:bg-fundo-superficie",
	highlight:
		"bg-fundo-atencao text-texto-principal not-disabled:hover:bg-fundo-atencao-hover",
	"outline-light":
		"border-2 border-borda-inversa text-texto-inverso not-disabled:hover:bg-fundo-pagina not-disabled:hover:text-texto-principal",
	white:
		"bg-fundo-superficie text-texto-principal not-disabled:hover:bg-fundo-pagina",
};

// Also use this on links: <a className={iconButtonClass("light")}>
export function iconButtonClass(variant: IconButtonVariant = "light") {
	return `inline-flex size-12 items-center justify-center rounded-full transition-colors disabled:opacity-50 ${variants[variant]}`;
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: IconButtonVariant;
	// Required: an icon alone has no text for screen readers.
	"aria-label": string;
	children: ReactNode;
}

export function IconButton({
	variant = "light",
	type = "button",
	className = "",
	...props
}: IconButtonProps) {
	return (
		<button
			type={type}
			className={`${iconButtonClass(variant)} ${className}`}
			{...props}
		/>
	);
}
