import { Icon } from "@/components/Icon";
import { buttonClass } from "@/helpers/button";
import type { ButtonProps } from "@/types/components/button";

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
