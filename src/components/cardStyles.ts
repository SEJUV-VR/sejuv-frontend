// Flat with a thin border at rest, elevated on hover (style guide).
// The ring shows when the card's link has keyboard focus.
export const cardClass =
	"relative overflow-hidden rounded-card border border-borda-card bg-fundo-superficie transition-shadow hover:shadow-elevacao has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-borda-foco";

// Put on the card's link: it stretches over the whole card, so the card is one
// click target with a single link for screen readers.
export const stretchedLink =
	"after:absolute after:inset-0 focus-visible:outline-hidden";
