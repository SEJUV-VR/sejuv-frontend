import { useEffect } from "react";
import { skipLinks } from "@/components/navigation";

function focusTarget(href: string) {
	const target = document.querySelector<HTMLElement>(href);
	// Below the desktop layout the nav is hidden: the Menu button is the way in.
	const element = target?.checkVisibility()
		? target
		: document.getElementById("menu-button");
	(element?.matches("nav") ? element.querySelector("a") : element)?.focus();
}

// Alt+1, Alt+2 and Alt+3 do what the three skip links do. The browser or the system may keep some
// Alt+number combinations for itself (Firefox on Linux switches tabs): the links stay as the fallback.
export function useSkipShortcuts() {
	useEffect(() => {
		function onKeyDown(event: KeyboardEvent) {
			if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
				return;
			}
			// event.code, not event.key: on a Mac Alt+1 types "¡".
			const link = skipLinks.find((item) => event.code === `Digit${item.key}`);
			if (!link) return;
			event.preventDefault();
			focusTarget(link.href);
		}
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, []);
}
