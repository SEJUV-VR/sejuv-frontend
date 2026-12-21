import type { ReactNode } from "react";

// dark = on teal, light = on mint or cream
export type StepBackground = "dark" | "light";

export interface StepProps {
	number: number;
	title: string;
	children: ReactNode;
	background?: StepBackground;
	// The last step of a list has no connector.
	last?: boolean;
}
