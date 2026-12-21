import { Icon } from "@/components/Icon";
import { cardClass } from "@/helpers/card";
import type { AccordionProps } from "@/types/components/accordion";

// Native <details>: Enter and Space, the open/closed state for screen readers and Ctrl+F finding
// hidden answers all come with the browser. Items open on their own (several can be open).
// shortcut: the height animation needs ::details-content (Chrome 131+, Safari 18.4+);
// elsewhere the answer just appears, which is fine.
export function Accordion({ items }: AccordionProps) {
	return (
		<div className="flex flex-col gap-3">
			{items.map((item) => (
				<details
					key={item.id}
					open={item.defaultOpen}
					className={`${cardClass} group [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete open:details-content:h-auto`}
				>
					<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5.5 py-4.75 font-sans text-texto-botao-16 text-texto-principal focus-visible:outline-hidden [&::-webkit-details-marker]:hidden">
						{item.question}
						<Icon
							name="chevron-down"
							className="size-5 shrink-0 text-texto-marca transition-transform group-open:rotate-180"
						/>
					</summary>
					<div className="px-5.5 pt-0.5 pb-4.25 text-texto-corpo-15">
						{item.answer}
					</div>
				</details>
			))}
		</div>
	);
}
