import type { ReactNode } from "react";
import type { IconName } from "@/assets/icons";
import type { AreaTheme } from "@/types/area";

export type TagTheme = AreaTheme | "conjuvevr" | "highlight";

// sm = lists, md = top of inner pages
export type TagSize = "sm" | "md";

export interface TagProps {
	theme: TagTheme;
	size?: TagSize;
	icon?: IconName;
	children: ReactNode;
}
