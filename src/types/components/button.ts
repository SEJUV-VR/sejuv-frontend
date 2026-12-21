import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { IconName } from "@/assets/icons";

export type ButtonVariant =
	"primary" | "secondary" | "outline" | "outline-light" | "highlight" | "light";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	icon?: IconName;
}

export type IconButtonVariant =
	"light" | "highlight" | "outline-light" | "white";

export interface IconButtonProps
	extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: IconButtonVariant;
	// Required: an icon alone has no text for screen readers.
	"aria-label": string;
	children: ReactNode;
}
