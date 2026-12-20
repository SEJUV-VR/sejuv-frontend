import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { IconButton } from "@/components/IconButton";
import type { CarouselProps } from "@/types/components/carousel";

const SLIDE_MS = 6000;

// Photo carousel of the home page, drawn for a dark (teal) background. Style guide / WCAG 2.2.2:
// it has a pause button, it stops while the keyboard focus is on it, and it starts paused for
// people who asked their system for less motion. A mouse click does not stop it.
export function Carousel({ label, slides }: CarouselProps) {
	const count = slides.length;
	const [index, setIndex] = useState(0);
	const [playing, setPlaying] = useState(
		() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);
	const [focused, setFocused] = useState(false);

	// `index` is a dependency so a manual change restarts the countdown.
	// biome-ignore lint/correctness/useExhaustiveDependencies: see above
	useEffect(() => {
		if (!playing || focused) return;
		const timer = setInterval(
			() => setIndex((current) => (current + 1) % count),
			SLIDE_MS,
		);
		return () => clearInterval(timer);
	}, [playing, focused, count, index]);

	const go = (to: number) => setIndex((to + count) % count);

	return (
		<section
			aria-roledescription="carousel"
			aria-label={label}
			// :focus-visible is only true for keyboard focus: a clicked button keeps focus but must not stop the rotation
			onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
			onBlur={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget))
					setFocused(false);
			}}
		>
			<div
				aria-live={playing ? "off" : "polite"}
				className="grid aspect-4/3 overflow-hidden rounded-imagem bg-fundo-imagem"
			>
				{slides.map((slide, i) => (
					// biome-ignore lint/a11y/useSemanticElements: ARIA carousel pattern: each slide is a group, and fieldset is for form controls
					<div
						role="group"
						key={slide.image}
						aria-roledescription="slide"
						aria-label={`${i + 1} de ${count}`}
						aria-hidden={i !== index}
						className={`relative col-start-1 row-start-1 transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
					>
						<img
							src={slide.image}
							alt={slide.imageAlt}
							loading={i === 0 ? "eager" : "lazy"}
							className="size-full object-cover"
						/>
						<div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-fundo-marca-escuro/90 to-transparent px-5 pt-16 pb-4.5 text-texto-inverso">
							<span className="rounded-pilula bg-fundo-atencao px-2.5 py-0.5 text-etiqueta-chip-12 text-texto-principal">
								{i + 1}/{count}
							</span>
							<span className="text-texto-botao-16">{slide.caption}</span>
						</div>
					</div>
				))}
			</div>

			<div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
				<div className="-ml-2 flex">
					{slides.map((slide, i) => (
						<button
							key={slide.image}
							type="button"
							aria-label={`Ir para o slide ${i + 1} de ${count}`}
							aria-current={i === index}
							onClick={() => setIndex(i)}
							className="grid size-12 place-items-center rounded-full"
						>
							<span
								className={`h-2.5 rounded-pilula transition-all ${i === index ? "w-7.5 bg-fundo-atencao" : "w-2.5 bg-texto-inverso/60"}`}
							/>
						</button>
					))}
				</div>
				<div className="flex gap-3">
					<IconButton
						variant="outline-light"
						aria-label="Slide anterior"
						onClick={() => go(index - 1)}
					>
						<Icon name="chevron-left" className="size-5" />
					</IconButton>
					<IconButton
						variant="outline-light"
						aria-label={
							playing
								? "Pausar a troca automática de slides"
								: "Iniciar a troca automática de slides"
						}
						onClick={() => setPlaying(!playing)}
					>
						<Icon name={playing ? "pause" : "play"} className="size-5" />
					</IconButton>
					<IconButton
						variant="highlight"
						aria-label="Próximo slide"
						onClick={() => go(index + 1)}
					>
						<Icon name="chevron-right" className="size-5" />
					</IconButton>
				</div>
			</div>
		</section>
	);
}
