export interface CarouselSlide {
	image: string;
	imageAlt: string;
	caption: string;
}

export interface CarouselProps {
	// Names the carousel for screen readers ("Destaques da SEJUV").
	label: string;
	slides: CarouselSlide[];
}
