import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { QuickAccessCard } from "@/components/QuickAccessCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Step } from "@/components/Step";
import { buttonClass } from "@/helpers/button";
import { container } from "@/helpers/layout";
import type {
	ProjectCardProps,
	QuickAccessCardProps,
} from "@/types/components/card";

const goals: QuickAccessCardProps[] = [
	{
		title: "Quero passar no Enem",
		icon: "education",
		tone: "orange",
		link: { to: "/projetos/$slug", params: { slug: "pre-enem" } },
	},
	{
		title: "Quero um emprego",
		icon: "work",
		tone: "yellow",
		link: { to: "/projetos/$slug", params: { slug: "trampo-jovem" } },
	},
	{
		title: "Quero fazer um curso",
		icon: "idea",
		tone: "mint",
		link: { to: "/projetos/$slug", params: { slug: "oportunizar" } },
	},
	{
		title: "Quero empreender",
		icon: "growth",
		tone: "teal",
		link: { to: "/projetos/$slug", params: { slug: "mentoria" } },
	},
];

// shortcut: the texts in [ ] are placeholders from the Figma, replace with the real SEJUV data before launch
const pending = {
	audience: "[PÚBLICO-ALVO]",
	enrollment: "[PERÍODO DE INSCRIÇÃO]",
};

const projects: ProjectCardProps[] = [
	{
		...pending,
		title: "Pré-Enem",
		subtitle: "Educação · Gratuito",
		description: "Preparação para o Enem com foco na sua aprovação.",
		icon: "education",
		theme: "education",
		link: { to: "/projetos/$slug", params: { slug: "pre-enem" } },
	},
	{
		...pending,
		title: "Trampo-Jovem",
		subtitle: "Trabalho",
		description: "Conectando você ao mercado de trabalho.",
		icon: "work",
		theme: "sport",
		link: { to: "/projetos/$slug", params: { slug: "trampo-jovem" } },
	},
	{
		...pending,
		title: "Oportunizar",
		subtitle: "Capacitação",
		description: "Cursos e capacitações para o seu futuro.",
		icon: "idea",
		theme: "culture",
		link: { to: "/projetos/$slug", params: { slug: "oportunizar" } },
	},
	{
		...pending,
		title: "Mentoria",
		subtitle: "Empreendedorismo",
		description: "Apoio para quem quer empreender.",
		icon: "growth",
		theme: "citizenship",
		link: { to: "/projetos/$slug", params: { slug: "mentoria" } },
	},
];

export function ProjectsPage() {
	return (
		<>
			<PageHeader
				crumbs={[{ label: "Início", link: { to: "/" } }, { label: "Projetos" }]}
				title={
					<>
						Nossos <span className="text-texto-destaque">projetos</span>
					</>
				}
				description="Educação, trabalho, capacitação e empreendedorismo para a juventude de Volta Redonda."
			/>

			<div
				className={`${container} flex flex-col gap-12 py-12 lg:gap-15 lg:pb-22`}
			>
				<section className="flex flex-col gap-5">
					<SectionHeader
						size="sm"
						title="Qual é o seu objetivo?"
						description="Escolha uma opção e vá direto ao projeto certo para você."
					/>
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						{goals.map((goal) => (
							<QuickAccessCard key={goal.title} {...goal} />
						))}
					</div>
				</section>

				<section className="flex flex-col gap-5">
					<SectionHeader size="sm" title="Todos os projetos" />
					<div className="grid gap-6 lg:grid-cols-2">
						{projects.map((project) => (
							<ProjectCard key={project.title} {...project} />
						))}
					</div>
				</section>
			</div>

			<section className="bg-fundo-marca py-16 lg:py-18">
				<div
					className={`${container} grid gap-8 lg:grid-cols-[4fr_5fr] lg:items-start`}
				>
					<SectionHeader
						tone="dark"
						size="md"
						eyebrow="Passo a passo"
						title="Como participar de um projeto"
					/>
					<ol>
						<Step number={1} title="Escolha o projeto">
							Veja para quem é e o período de inscrição.
						</Step>
						<Step number={2} title="Faça sua inscrição">
							Preencha o formulário na página do projeto.
						</Step>
						<Step number={3} title="Aguarde a confirmação" last>
							A equipe da SEJUV entra em contato com você.
						</Step>
					</ol>
				</div>
			</section>

			<div className={`${container} py-16 lg:py-18`}>
				<section className="rounded-bloco bg-fundo-destaque p-8 lg:px-10">
					<SectionHeader
						tone="mint"
						size="sm"
						title="Ficou com alguma dúvida?"
						description="Fale com a equipe da SEJUV. A gente ajuda você a escolher."
						action={
							<Link
								to="/contato"
								className={`${buttonClass("secondary")} lg:self-center`}
							>
								Falar com a SEJUV
								<Icon name="arrow-right" className="size-5" />
							</Link>
						}
					/>
				</section>
			</div>
		</>
	);
}
