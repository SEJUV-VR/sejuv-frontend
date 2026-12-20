import { type KeyboardEvent, useId, useState } from "react";
import type { TabsProps } from "@/types/components/tabs";

const tabClass =
	"inline-flex min-h-12 items-center rounded-pilula border-2 border-borda-marca bg-fundo-superficie px-6 text-texto-link-15 text-texto-marca transition-colors not-aria-selected:hover:bg-fundo-pagina aria-selected:bg-fundo-marca aria-selected:text-texto-inverso focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-borda-foco";

// ARIA tabs pattern: only the selected tab is in the Tab order, the arrow keys, Home and End move
// between tabs and select them.
export function Tabs({ label, tabs, defaultTabId }: TabsProps) {
	const baseId = useId();
	const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id);

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
		const buttons = [
			...event.currentTarget.querySelectorAll<HTMLButtonElement>(
				'[role="tab"]',
			),
		];
		let next = buttons.indexOf(document.activeElement as HTMLButtonElement);
		if (event.key === "Home") next = 0;
		else if (event.key === "End") next = buttons.length - 1;
		else next += event.key === "ArrowRight" ? 1 : -1;
		event.preventDefault();
		const button = buttons[(next + buttons.length) % buttons.length];
		button?.focus();
		button?.click();
	}

	return (
		<div>
			<div
				role="tablist"
				aria-label={label}
				onKeyDown={onKeyDown}
				className="flex flex-wrap gap-3"
			>
				{tabs.map((tab) => (
					<button
						key={tab.id}
						type="button"
						role="tab"
						id={`${baseId}-tab-${tab.id}`}
						aria-selected={tab.id === activeId}
						aria-controls={`${baseId}-panel-${tab.id}`}
						tabIndex={tab.id === activeId ? 0 : -1}
						onClick={() => setActiveId(tab.id)}
						className={tabClass}
					>
						{tab.label}
					</button>
				))}
			</div>
			{tabs.map((tab) => (
				<div
					key={tab.id}
					role="tabpanel"
					id={`${baseId}-panel-${tab.id}`}
					aria-labelledby={`${baseId}-tab-${tab.id}`}
					hidden={tab.id !== activeId}
					// biome-ignore lint/a11y/noNoninteractiveTabindex: ARIA tabs pattern: a panel without focusable content gets tabindex 0
					tabIndex={0}
					className="mt-6 rounded-card focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-borda-foco"
				>
					{tab.content}
				</div>
			))}
		</div>
	);
}
