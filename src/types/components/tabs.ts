import type { ReactNode } from "react";

export interface TabItem {
	id: string;
	label: string;
	content: ReactNode;
}

export interface TabsProps {
	// Names the group for screen readers ("Dados por tema").
	label: string;
	tabs: TabItem[];
	// Defaults to the first tab.
	defaultTabId?: string;
}
