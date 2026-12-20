import { icons } from "@/assets/icons";
import type { IconProps } from "@/types/components/icon";

// Decorative: the text or aria-label next to it carries the meaning.
// Drawn as a CSS mask, so it takes the current text color (bg-current).
export function Icon({ name, className = "size-6" }: IconProps) {
	return (
		<span
			aria-hidden="true"
			className={`inline-block shrink-0 bg-current mask-contain mask-center mask-no-repeat ${className}`}
			style={{ maskImage: `url("${icons[name]}")` }}
		/>
	);
}
