import { Icon } from "@/components/Icon";
import { areaTint } from "@/helpers/card";
import type { IconBadgeProps, IconBadgeSize } from "@/types/components/icon";

// md = 56 px, sm = 48 px (the Contato cards)
const sizes = {
	md: { box: "size-14", icon: "size-7" },
	sm: { box: "size-12", icon: "size-6" },
} satisfies Record<IconBadgeSize, { box: string; icon: string }>;

const tints = {
	...areaTint,
	conjuvevr: "bg-fundo-marca",
	current: "bg-current/15",
};

// Round icon holder at the start of most cards. Decorative: the card's text carries the meaning.
export function IconBadge({
	icon,
	theme = "sport",
	size = "md",
	iconClassName,
}: IconBadgeProps) {
	const iconColor =
		theme === "conjuvevr" ? "text-texto-destaque" : "text-texto-principal";

	return (
		<span
			aria-hidden="true"
			className={`grid shrink-0 place-items-center rounded-full ${theme === "current" ? "" : iconColor} ${sizes[size].box} ${tints[theme]}`}
		>
			<Icon name={icon} className={iconClassName ?? sizes[size].icon} />
		</span>
	);
}
