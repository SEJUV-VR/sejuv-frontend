import battle from "@/assets/images/photos/battle.jpg";
import skate from "@/assets/images/photos/skate.jpg";
import workshop from "@/assets/images/photos/workshop.jpg";
import type { EventCardProps } from "@/types/components/card";

// shortcut: written by hand from the Figma; replace with a call in services/ when sejuv-backend has events
export const events: EventCardProps[] = [
	{
		title: "Torneio de skate",
		day: "15",
		month: "MAI",
		theme: "sport",
		themeLabel: "Esporte",
		image: skate,
		imageAlt: "Skatista fazendo manobra em pista coberta",
		location: "Playground – Volta Redonda",
		time: "9h às 12h",
		registration: "Inscrição por formulário",
		link: { to: "/agenda/$slug", params: { slug: "torneio-de-skate" } },
	},
	{
		title: "Oficina de marketing",
		day: "20",
		month: "MAI",
		theme: "education",
		themeLabel: "Educação",
		image: workshop,
		imageAlt: "Jovens assistindo a uma palestra em sala ampla",
		location: "CDL Volta Redonda",
		time: "14h às 17h",
		registration: "Entrada livre, sem inscrição",
		linkLabel: "Ver detalhes",
		link: { to: "/agenda/$slug", params: { slug: "oficina-de-marketing" } },
	},
	{
		title: "Batalha de rima",
		day: "25",
		month: "MAI",
		theme: "culture",
		themeLabel: "Cultura",
		image: battle,
		imageAlt: "Público reunido em batalha de rima diante de um mural colorido",
		location: "Biblioteca Municipal",
		time: "18h às 22h",
		registration: "Inscrição pelo link do evento",
		link: { to: "/agenda/$slug", params: { slug: "batalha-de-rima" } },
	},
];
