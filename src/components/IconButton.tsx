import { iconButtonClass } from "@/helpers/button";
import type { IconButtonProps } from "@/types/components/button";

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
