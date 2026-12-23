import type { IconName } from "@/assets/icons";
import type { AreaTheme } from "@/types/area";

export interface IconProps {
	name: IconName;
	// Sets the size (default 24 px, the icon's own grid).
	className?: string;
}

// md = 56 px, sm = 48 px
export type IconBadgeSize = "md" | "sm";

export interface IconBadgeProps {
	icon: IconName;
	// "current": a tint of the text color, for cards with a colored fill.
	// "conjuvevr": the teal of the ConjuveVR tag, for what is about the council.
	theme?: AreaTheme | "conjuvevr" | "current";
	size?: IconBadgeSize;
	// Overrides the icon size (default: 28 px in md, 24 px in sm).
	iconClassName?: string;
}
