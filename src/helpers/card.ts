import type { AreaTheme } from "@/types/area";

// Base of every card: flat with a thin border. Use it alone for cards that are not links.
export const staticCardClass =
	"relative overflow-hidden rounded-card border border-borda-card bg-fundo-superficie";

// Elevated on hover (style guide). The ring shows when the card's link has keyboard focus.
const interactiveCardClass =
	"transition-[box-shadow,background-color,translate] hover:shadow-elevacao has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-borda-foco";

// Flat at rest, elevated on hover.
export const cardClass = `${staticCardClass} ${interactiveCardClass}`;

// Same, for a card that brings its own background color (no white fill or border).
export const filledCardClass = `relative overflow-hidden rounded-card ${interactiveCardClass}`;

// Put on the card's link: it stretches over the whole card, so the card is one
// click target with a single link for screen readers.
export const stretchedLink =
	"after:absolute after:inset-0 focus-visible:outline-hidden";

// Soft background of each area (project header band, icon circle).
export const areaTint: Record<AreaTheme, string> = {
	culture: "bg-fundo-chip-cultura",
	sport: "bg-fundo-chip-esporte",
	education: "bg-fundo-chip-educacao",
	citizenship: "bg-fundo-chip-cidadania",
};
