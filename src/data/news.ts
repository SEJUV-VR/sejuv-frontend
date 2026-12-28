import citizenship from "@/assets/images/photos/citizenship.jpg";
import aula from "@/assets/images/photos/class.jpg";
import race from "@/assets/images/photos/race.jpg";
import roundTable from "@/assets/images/photos/round-table.jpg";
import stage from "@/assets/images/photos/stage.jpg";
import team from "@/assets/images/photos/team.jpg";
import type { NewsCardProps } from "@/types/components/card";

// shortcut: written by hand from the Figma; replace with a call in services/ when sejuv-backend has news
export const news: NewsCardProps[] = [
	{
		title: "Pré-Enem da SEJUV segue com aulas gratuitas em Volta Redonda",
		date: "6 de outubro de 2026",
		dateTime: "2026-10-06",
		theme: "education",
		themeLabel: "Educação",
		image: aula,
		imageAlt: "Estudantes em sala de aula do Pré-Enem",
		link: {
			to: "/noticias/$slug",
			params: { slug: "pre-enem-aulas-gratuitas" },
		},
	},
	{
		title:
			"ConjuveVR realiza nova reunião para discutir políticas da juventude",
		date: "21 de agosto de 2026",
		dateTime: "2026-08-21",
		theme: "conjuvevr",
		themeLabel: "ConjuveVR",
		image: roundTable,
		imageAlt: "Conselheiros sentados em roda durante reunião",
		link: { to: "/noticias/$slug", params: { slug: "conjuvevr-reuniao" } },
	},
	{
		title: "SEJUV leva ação da cidadania à Vila Americana",
		date: "25 de setembro de 2025",
		dateTime: "2025-09-25",
		theme: "citizenship",
		themeLabel: "Cidadania",
		image: citizenship,
		imageAlt: "Equipe da SEJUV posa com banner durante ação na Vila Americana",
		link: {
			to: "/noticias/$slug",
			params: { slug: "acao-da-cidadania-vila-americana" },
		},
	},
	{
		title: "Time de Volta Redonda conquista vaga em campeonato estadual",
		date: "28 de abril de 2025",
		dateTime: "2025-04-28",
		theme: "sport",
		themeLabel: "Esporte",
		image: team,
		imageAlt: "Time de futebol posado em campo gramado",
		link: { to: "/noticias/$slug", params: { slug: "vaga-no-estadual" } },
	},
	{
		title:
			"Mês da Juventude: Volta Redonda encerra programação com Conexão Consciente",
		date: "13 de abril de 2025",
		dateTime: "2025-04-13",
		theme: "culture",
		themeLabel: "Cultura",
		image: stage,
		imageAlt: "Apresentação no palco com painel da SEJUV ao fundo",
		link: { to: "/noticias/$slug", params: { slug: "conexao-consciente" } },
	},
	{
		title: "SEJUV realiza Corrida da Juventude",
		date: "1º de abril de 2025",
		dateTime: "2025-04-01",
		theme: "sport",
		themeLabel: "Esporte",
		image: race,
		imageAlt: "Atleta cruza a linha de chegada da Corrida da Juventude",
		link: { to: "/noticias/$slug", params: { slug: "corrida-da-juventude" } },
	},
];
