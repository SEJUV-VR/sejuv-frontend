import { icons } from "@/assets/icons";
import capoeira from "@/assets/images/photos/capoeira.jpg";
import aula from "@/assets/images/photos/class.jpg";
import futsal from "@/assets/images/photos/futsal.jpg";
import destaque from "@/assets/images/photos/highlight.jpg";
import skate from "@/assets/images/photos/skate.jpg";
import { Button } from "@/components/Button";
import { EventCard } from "@/components/EventCard";
import { FormField } from "@/components/FormField";
import { Icon } from "@/components/Icon";
import { IconButton } from "@/components/IconButton";
import { FeaturedNewsCard, NewsCard } from "@/components/NewsCard";
import { ProjectCard } from "@/components/ProjectCard";
import { Select } from "@/components/Select";
import { StatCard } from "@/components/StatCard";
import { Step } from "@/components/Step";
import { Tag } from "@/components/Tag";
import type { TagTheme } from "@/types/components/tag";

const tags: [TagTheme, string][] = [
	["culture", "Cultura"],
	["sport", "Esporte"],
	["education", "Educação"],
	["citizenship", "Cidadania"],
	["conjuvevr", "ConjuveVR"],
	["highlight", "Destaque"],
];

function Section({
	title,
	className = "",
	children,
}: {
	title: string;
	className?: string;
	children: React.ReactNode;
}) {
	return (
		<section className="flex flex-col gap-4">
			<h2 className="text-titulo-h3-30 text-texto-marca">{title}</h2>
			<div className={`rounded-bloco p-8 ${className}`}>{children}</div>
		</section>
	);
}

// Test page: every base component next to the Figma "Componentes" page.
export function ComponentsPreviewPage() {
	return (
		<div className="mx-auto flex max-w-site flex-col gap-12 px-5 py-12">
			<h1 className="text-titulo-h1-60 text-texto-marca">Componentes</h1>
			<p className="text-texto-corpo-16">
				O cabeçalho e o rodapé estão no topo e no fim desta página, como em
				qualquer outra.
			</p>

			<Section title="Ícones" className="bg-fundo-superficie">
				<ul className="flex flex-wrap gap-6">
					{Object.keys(icons).map((name) => (
						<li
							key={name}
							className="flex w-28 flex-col items-center gap-2 text-texto-principal"
						>
							<Icon name={name as keyof typeof icons} />
							<span className="text-texto-legenda-13 text-texto-secundario">
								{name}
							</span>
						</li>
					))}
				</ul>
			</Section>

			<Section title="Botão" className="bg-fundo-superficie">
				<div className="flex flex-wrap gap-4">
					<Button variant="primary" icon="arrow-right">
						Saiba mais
					</Button>
					<Button variant="secondary" icon="arrow-right">
						Saiba mais
					</Button>
					<Button variant="outline" icon="arrow-right">
						Saiba mais
					</Button>
					<Button variant="highlight" icon="arrow-right">
						Saiba mais
					</Button>
					<Button variant="primary" disabled>
						Desativado
					</Button>
				</div>
				<div className="mt-6 flex flex-wrap gap-4 rounded-card bg-fundo-marca p-6">
					<Button variant="outline-light" icon="arrow-right">
						Saiba mais
					</Button>
					<Button variant="highlight" icon="arrow-right">
						Saiba mais
					</Button>
					<Button variant="light" icon="arrow-right">
						Saiba mais
					</Button>
				</div>
			</Section>

			<Section title="Botão de ícone" className="bg-fundo-marca">
				<div className="flex gap-4">
					<IconButton variant="light" aria-label="Próximo">
						<Icon name="chevron-right" className="size-5" />
					</IconButton>
					<IconButton variant="highlight" aria-label="Próximo">
						<Icon name="chevron-right" className="size-5" />
					</IconButton>
					<IconButton variant="outline-light" aria-label="Próximo">
						<Icon name="chevron-right" className="size-5" />
					</IconButton>
					<IconButton variant="white" aria-label="Próximo">
						<Icon name="chevron-right" className="size-5" />
					</IconButton>
				</div>
			</Section>

			<Section title="Etiqueta" className="bg-fundo-superficie">
				<div className="flex flex-col gap-4">
					{(["sm", "md"] as const).map((size) => (
						<div key={size} className="flex flex-wrap items-center gap-3">
							{tags.map(([theme, label]) => (
								<Tag key={theme} theme={theme} size={size}>
									{label}
								</Tag>
							))}
						</div>
					))}
				</div>
			</Section>

			<Section title="Passo" className="bg-fundo-marca">
				<ol className="max-w-lg">
					<Step number={1} title="Escolha o evento">
						Use o filtro por área para achar o que combina com você.
					</Step>
					<Step number={2} title="Preencha o formulário de inscrição">
						Informe seus dados e confirme a inscrição.
					</Step>
					<Step number={3} title="Compareça no dia" last>
						Leve um documento com foto.
					</Step>
				</ol>
			</Section>

			<Section title="Passo (fundo claro)" className="bg-fundo-destaque">
				<ol className="max-w-lg">
					<Step number={1} title="Escolha o evento" background="light">
						Use o filtro por área para achar o que combina com você.
					</Step>
					<Step number={2} title="Compareça no dia" background="light" last>
						Leve um documento com foto.
					</Step>
				</ol>
			</Section>

			<Section
				title="Campo de formulário e seleção"
				className="bg-fundo-pagina"
			>
				<div className="flex flex-wrap items-end gap-8">
					<FormField
						label="Nome completo"
						required
						placeholder="Como você quer ser chamado(a)"
						className="w-90"
					/>
					<Select
						aria-label="Filtrar por área"
						options={[
							{ value: "all", label: "Todas as áreas" },
							{
								value: "culture",
								label: "Cultura",
								dotClassName: "bg-texto-chip-cultura",
							},
							{
								value: "sport",
								label: "Esporte",
								dotClassName: "bg-fundo-marca",
							},
						]}
						className="w-75"
					/>
				</div>
			</Section>
			<Section title="Cartão de evento" className="bg-fundo-pagina">
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<EventCard
						title="Torneio de skate"
						day="15"
						month="Mai"
						theme="sport"
						themeLabel="Esporte"
						image={skate}
						imageAlt="Skatista fazendo manobra em pista coberta"
						location="Playground – Volta Redonda"
						time="9h às 12h"
						registration="Inscrição por formulário"
						link={{ to: "/agenda/$slug", params: { slug: "torneio-de-skate" } }}
					/>
					<EventCard
						title="Roda de capoeira"
						day="20"
						month="Mai"
						theme="culture"
						themeLabel="Cultura"
						image={capoeira}
						imageAlt="Roda de capoeira com mestres e alunos"
						location="Praça Brasil – Volta Redonda"
						time="14h às 17h"
						registration="Entrada gratuita"
						link={{ to: "/agenda/$slug", params: { slug: "roda-de-capoeira" } }}
					/>
				</div>
				<div className="mt-6">
					<EventCard
						layout="horizontal"
						title="Torneio de skate"
						day="15"
						month="Mai"
						theme="sport"
						themeLabel="Esporte"
						image={skate}
						imageAlt="Skatista fazendo manobra em pista coberta"
						location="Playground – Volta Redonda"
						time="9h às 12h"
						registration="Inscrição por formulário"
						link={{ to: "/agenda/$slug", params: { slug: "torneio-de-skate" } }}
					/>
				</div>
			</Section>

			<Section title="Cartão de notícia" className="bg-fundo-pagina">
				<div className="flex flex-col gap-6">
					<FeaturedNewsCard
						title="Semana da Juventude 2026 movimenta Volta Redonda"
						excerpt="Atividades culturais, educativas, esportivas e de integração valorizaram os talentos dos jovens e ampliaram o acesso a oportunidades na cidade."
						image={destaque}
						imageAlt="Homenagem entregue durante a Semana da Juventude 2026"
						link={{
							to: "/noticias/$slug",
							params: { slug: "semana-da-juventude-2026" },
						}}
					/>
					<NewsCard
						title="Pré-Enem da SEJUV segue com aulas gratuitas em Volta Redonda"
						date="6 de outubro de 2026"
						dateTime="2026-10-06"
						theme="education"
						themeLabel="Educação"
						image={aula}
						imageAlt="Jovens assistindo aula em sala"
						link={{
							to: "/noticias/$slug",
							params: { slug: "pre-enem-aulas-gratuitas" },
						}}
					/>
					<NewsCard
						title="Time de Volta Redonda conquista vaga em campeonato estadual"
						date="28 de abril de 2025"
						dateTime="2025-04-28"
						theme="sport"
						themeLabel="Esporte"
						image={futsal}
						imageAlt="Jogo de futsal em quadra"
						link={{
							to: "/noticias/$slug",
							params: { slug: "vaga-no-estadual" },
						}}
					/>
				</div>
			</Section>

			<Section title="Cartão de projeto" className="bg-fundo-pagina">
				<div className="grid gap-6 md:grid-cols-2">
					<ProjectCard
						title="Pré-Enem"
						subtitle="Educação · Gratuito"
						description="Preparação para o Enem com foco na sua aprovação."
						audience="[PÚBLICO-ALVO]"
						enrollment="[PERÍODO DE INSCRIÇÃO]"
						theme="education"
						icon="education"
						link={{ to: "/projetos/$slug", params: { slug: "pre-enem" } }}
					/>
					<ProjectCard
						title="Corrida da Juventude"
						subtitle="Esporte · Gratuito"
						description="Corrida de rua aberta a todas as idades, com percursos para iniciantes."
						audience="[PÚBLICO-ALVO]"
						enrollment="[PERÍODO DE INSCRIÇÃO]"
						theme="sport"
						icon="growth"
						link={{
							to: "/projetos/$slug",
							params: { slug: "corrida-da-juventude" },
						}}
					/>
				</div>
			</Section>

			<Section title="Cartão de estatística" className="bg-fundo-destaque">
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<StatCard value="32.548">
						jovens de 15 a 29 anos em Volta Redonda
					</StatCard>
					<StatCard value="78%">
						matriculados no ensino médio ou superior
					</StatCard>
					<StatCard value="12.436">
						jovens em programas de estágio e aprendizagem
					</StatCard>
					<StatCard value="+52%">
						de crescimento em projetos de qualificação profissional
					</StatCard>
				</div>
			</Section>
		</div>
	);
}
