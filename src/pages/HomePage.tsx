import { Link } from "@tanstack/react-router";
import battle from "@/assets/images/photos/battle.jpg";
import capoeira from "@/assets/images/photos/capoeira.jpg";
import aula from "@/assets/images/photos/class.jpg";
import futsal from "@/assets/images/photos/futsal.jpg";
import hero from "@/assets/images/photos/hero.jpg";
import destaque from "@/assets/images/photos/highlight.jpg";
import race from "@/assets/images/photos/race.jpg";
import roundTable from "@/assets/images/photos/round-table.jpg";
import skate from "@/assets/images/photos/skate.jpg";
import stage from "@/assets/images/photos/stage.jpg";
import workshop from "@/assets/images/photos/workshop.jpg";
import { Carousel } from "@/components/Carousel";
import { EventCard } from "@/components/EventCard";
import { Icon } from "@/components/Icon";
import { NewsCard } from "@/components/NewsCard";
import { ProjectSummaryCard } from "@/components/ProjectSummaryCard";
import { QuickAccessCard } from "@/components/QuickAccessCard";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { buttonClass } from "@/helpers/button";
import { container } from "@/helpers/layout";
import type {
	EventCardProps,
	NewsCardProps,
	ProjectSummaryCardProps,
	QuickAccessCardProps,
} from "@/types/components/card";
import type { CarouselSlide } from "@/types/components/carousel";

const section = "py-20 lg:py-22";

// The Figma only draws the first slide ("1/5"): slides 2 to 5 and their captions are ours, swap them when the SEJUV sends the real ones.
const slides: CarouselSlide[] = [
	{
		image: hero,
		imageAlt:
			"Grupo de jovens sorrindo dentro de um ônibus durante atividade da SEJUV",
		caption: "Juventude em movimento",
	},
	{
		image: race,
		imageAlt: "Atleta cruza a linha de chegada da Corrida da Juventude",
		caption: "Corrida da Juventude",
	},
	{
		image: capoeira,
		imageAlt: "Roda de capoeira com público ao redor",
		caption: "Cultura em roda",
	},
	{
		image: stage,
		imageAlt: "Apresentação no palco com painel da SEJUV ao fundo",
		caption: "Juventude no palco",
	},
	{
		image: futsal,
		imageAlt: "Partida de futsal entre jovens em quadra coberta",
		caption: "Esporte em quadra",
	},
];

const quickAccess: QuickAccessCardProps[] = [
	{
		title: "Agenda de eventos",
		description: "Eventos, oficinas e atividades",
		icon: "calendar",
		tone: "orange",
		link: { to: "/agenda" },
	},
	{
		title: "Projetos",
		description: "Conheça e faça sua inscrição",
		icon: "work",
		tone: "yellow",
		link: { to: "/projetos" },
	},
	{
		title: "Juventude em Dados",
		description: "Indicadores do município",
		icon: "chart",
		tone: "mint",
		link: { to: "/juventude-em-dados" },
	},
	{
		title: "ConjuveVR",
		description: "Conselho Municipal da Juventude",
		icon: "group",
		tone: "teal",
		link: { to: "/conjuvevr" },
	},
];

const events: EventCardProps[] = [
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

// The icon colors of the project cards are not in the Figma: confirm with design.
const projects: ProjectSummaryCardProps[] = [
	{
		title: "Pré-Enem",
		description: "Preparação para o Enem com foco na sua aprovação.",
		icon: "education",
		theme: "education",
		link: { to: "/projetos/$slug", params: { slug: "pre-enem" } },
	},
	{
		title: "Trampo-Jovem",
		description: "Conectando você ao mercado de trabalho.",
		icon: "work",
		theme: "sport",
		link: { to: "/projetos/$slug", params: { slug: "trampo-jovem" } },
	},
	{
		title: "Oportunizar",
		description: "Cursos e capacitações para o seu futuro.",
		icon: "idea",
		theme: "culture",
		link: { to: "/projetos/$slug", params: { slug: "oportunizar" } },
	},
	{
		title: "Mentoria",
		description: "Apoio para quem quer empreender.",
		icon: "growth",
		theme: "citizenship",
		link: { to: "/projetos/$slug", params: { slug: "mentoria" } },
	},
];

const news: NewsCardProps[] = [
	{
		title: "Semana da Juventude 2026 movimenta Volta Redonda",
		date: "20 de outubro de 2026",
		dateTime: "2026-10-20",
		theme: "highlight",
		themeLabel: "Destaque",
		image: destaque,
		imageAlt: "Homenagem entregue durante a Semana da Juventude 2026",
		link: {
			to: "/noticias/$slug",
			params: { slug: "semana-da-juventude-2026" },
		},
	},
	{
		title: "Pré-Enem da SEJUV segue com aulas gratuitas",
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
		title: "ConjuveVR se reúne para discutir políticas da juventude",
		date: "21 de agosto de 2026",
		dateTime: "2026-08-21",
		theme: "conjuvevr",
		themeLabel: "ConjuveVR",
		image: roundTable,
		imageAlt: "Conselheiros sentados em roda durante reunião do ConjuveVR",
		link: { to: "/noticias/$slug", params: { slug: "conjuvevr-reuniao" } },
	},
];

// shortcut: numbers come from the Figma sample and the source line is invented; replace both with the real data and its source before launch
const stats = [
	{ value: "32.548", text: "jovens de 15 a 29 anos em Volta Redonda" },
	{ value: "78%", text: "matriculados no ensino médio ou superior" },
	{ value: "12.436", text: "jovens em programas de estágio e aprendizagem" },
	{
		value: "+52%",
		text: "de crescimento em projetos de qualificação profissional",
	},
];

export function HomePage() {
	return (
		<>
			<section className="overflow-x-clip bg-fundo-marca text-texto-inverso">
				<div
					className={`${container} grid gap-12 py-12 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-14`}
				>
					<div className="flex min-w-0 flex-col items-start gap-6">
						<p className="text-etiqueta-sobretitulo-14 text-texto-destaque uppercase">
							Secretaria Municipal da Juventude
						</p>
						<h1 className="text-titulo-h2-40 md:text-titulo-h2-46 xl:text-titulo-hero-64">
							Mais que projetos,{" "}
							<span className="text-texto-atencao">oportunidade</span> para o
							seu futuro.
						</h1>
						<p className="max-w-sm text-texto-lead-18">
							Apoio, informação e oportunidades para você desenvolver seu
							potencial e transformar a cidade.
						</p>
						<div className="flex flex-wrap gap-3">
							<Link to="/agenda" className={buttonClass("primary")}>
								Ver a agenda
								<Icon name="arrow-right" className="size-5" />
							</Link>
							<Link to="/projetos" className={buttonClass("outline-light")}>
								Conhecer os projetos
							</Link>
						</div>
					</div>

					<div className="relative min-w-0">
						{/* Decoration behind the photo, from tablet up */}
						<span
							aria-hidden="true"
							className="absolute bottom-11.5 -left-4.5 hidden h-79 w-93 rounded-bloco bg-fundo-decorativo md:block"
						/>
						<span
							aria-hidden="true"
							className="absolute -top-3.5 -right-3.5 hidden size-23 rounded-full bg-fundo-atencao md:block"
						/>
						<div className="relative">
							<Carousel label="Destaques da SEJUV" slides={slides} />
						</div>
					</div>
				</div>
			</section>

			<section className="py-16">
				<div className={container}>
					<h2 className="mb-5 text-etiqueta-sobretitulo-14 text-texto-eyebrow uppercase">
						Acesso rápido
					</h2>
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						{quickAccess.map((card) => (
							<QuickAccessCard key={card.title} {...card} />
						))}
					</div>
				</div>
			</section>

			<section className={section}>
				<div className={`${container} flex flex-col gap-10`}>
					<SectionHeader
						eyebrow="Agenda de eventos"
						title="O que vai rolar por aqui?"
						description="Eventos, cursos e atividades da SEJUV. Escolha um e participe!"
						action={
							<Link to="/agenda" className={buttonClass("outline")}>
								Ver agenda completa
								<Icon name="arrow-right" className="size-5" />
							</Link>
						}
					/>
					{/* The Figma tablet shows two events: the third one is left out there. */}
					<div className="grid gap-6 md:grid-cols-2 md:max-lg:[&>:nth-child(3)]:hidden lg:grid-cols-3">
						{events.map((event) => (
							<EventCard key={event.title} {...event} />
						))}
					</div>
				</div>
			</section>

			<section className={`${section} bg-fundo-marca`}>
				<div className={`${container} flex flex-col gap-10`}>
					<SectionHeader
						tone="dark"
						eyebrow="Projetos"
						title="Conheça nossos projetos e participe"
						description="Educação, trabalho, capacitação e empreendedorismo para a juventude."
						action={
							<Link to="/projetos" className={buttonClass("highlight")}>
								Ver todos os projetos
								<Icon name="arrow-right" className="size-5" />
							</Link>
						}
					/>
					{/* The Figma mobile shows three projects: the fourth one is left out there. */}
					<div className="grid gap-5 max-md:[&>:nth-child(4)]:hidden md:grid-cols-2 lg:grid-cols-4">
						{projects.map((project) => (
							<ProjectSummaryCard key={project.title} {...project} />
						))}
					</div>
				</div>
			</section>

			<section className={section}>
				<div className={`${container} flex flex-col gap-10`}>
					<SectionHeader
						eyebrow="Notícias"
						title="Fique por dentro do que acontece"
						action={
							<Link to="/noticias" className={buttonClass("outline")}>
								Ver todas as notícias
								<Icon name="arrow-right" className="size-5" />
							</Link>
						}
					/>
					<div className="flex flex-col gap-4.5">
						{news.map((item) => (
							<NewsCard key={item.title} {...item} />
						))}
					</div>
				</div>
			</section>

			<section className={`${section} bg-fundo-destaque`}>
				<div
					className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center`}
				>
					<div className="flex flex-col items-start gap-8">
						<SectionHeader
							tone="mint"
							eyebrow="Juventude em Dados"
							title="Dados que mostram o presente e orientam o futuro"
							description="Transparência e informação sobre os jovens de Volta Redonda, em um só lugar."
						/>
						<Link to="/juventude-em-dados" className={buttonClass("secondary")}>
							Acessar a plataforma
							<Icon name="arrow-right" className="size-5" />
						</Link>
					</div>
					<div className="flex flex-col gap-4">
						<div className="grid gap-4 sm:grid-cols-2">
							{stats.map((stat) => (
								<StatCard key={stat.value} value={stat.value}>
									{stat.text}
								</StatCard>
							))}
						</div>
						<p className="text-texto-legenda-13 text-texto-principal">
							Fonte: Secretaria Municipal da Juventude, 2026
						</p>
					</div>
				</div>
			</section>
		</>
	);
}
