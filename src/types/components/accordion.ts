import type { ReactNode } from "react";

export interface AccordionItem {
	id: string;
	question: string;
	answer: ReactNode;
	defaultOpen?: boolean;
}

export interface AccordionProps {
	items: AccordionItem[];
}
