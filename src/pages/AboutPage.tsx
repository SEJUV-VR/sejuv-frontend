import { Link } from "@tanstack/react-router";
import aula from "@/assets/images/photos/class.jpg";
import stage from "@/assets/images/photos/stage.jpg";
import { FeatureCard } from "@/components/FeatureCard";
import { Icon } from "@/components/Icon";
import { IconBadge } from "@/components/IconBadge";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { buttonClass } from "@/helpers/button";
import { container } from "@/helpers/layout";

const section = "py-14 md:py-20";

const areas = [
	{
		title: "Educação",
		text: "Pré-Enem gratuito do Passaporte Universitário, com aulas e simulados para quem quer entrar na faculdade.",
		icon: "education",
		theme: "education",
	},
	{
		title: "Trabalho e empreendedorismo",
		text: "Trampo-Jovem, Trilha Criativa (com Sebrae e Estácio) e a Semana da Juventude Empreendedora.",
		icon: "work",
		theme: "culture",
	},
	{
		title: "Inclusão digital",
		text: "Telecentro no Centro Oportunizar, na Vila Santa Cecília, com oficinas de informática básica.",
		icon: "keyboard",
		theme: "sport",
	},
	{
		title: "Cultura, esporte e lazer",
		text: "Mês da Juventude, batalhas de rima, torneios e eventos gratuitos pelos bairros.",
		icon: "star",
		theme: "citizenship",
	},
	{
		title: "Participação",
		text: "Apoio ao ConjuveVR, o conselho onde os jovens propõem e acompanham as políticas públicas.",
		icon: "group",
		theme: "teal",
	},
] as const;

const stats = [
	{ value: "2025", text: "ano em que a secretaria começou a funcionar" },
	{ value: "70", text: "jovens na turma 2026 do Passaporte Universitário" },
	{ value: "3ª", text: "edição do Trilha Criativa, em 2026" },
	{ value: "15 a 29", text: "anos: a idade de quem a SEJUV atende" },
];

export function AboutPage() {
	return (
		<>
			<PageHeader
				crumbs={[
					{ label: "Início", link: { to: "/" } },
					{ label: "Quem somos" },
				]}
				title="Quem somos"
				subtitle="Secretaria Municipal da Juventude"
				description="Somos a secretaria da Prefeitura de Volta Redonda que trabalha com e para os jovens de 15 a 29 anos: estudo, trabalho, cultura, esporte e participação, num só lugar."
				action={
					<>
						<Link to="/projetos" className={buttonClass("primary")}>
							Conhecer os projetos
							<Icon name="arrow-right" className="size-5" />
						</Link>
						<Link to="/contato" className={buttonClass("outline-light")}>
							Fale com a gente
						</Link>
					</>
				}
				photo={{
					src: stage,
					alt: "Jovem cantando no palco de um evento da SEJUV, com o nome da secretaria no telão",
				}}
			/>

			<section className={section}>
				<div className={`${container} flex flex-col gap-9`}>
					<div className="grid gap-12 lg:grid-cols-[13fr_15fr] lg:items-center">
						<SectionHeader
							eyebrow="Nossa missão"
							title="Abrir caminhos para a juventude de Volta Redonda"
						/>
						<p className="text-texto-lead-18">
							Queremos que cada jovem da cidade tenha acesso a estudo, trabalho
							e lazer de qualidade, e voz nas decisões que mexem com a vida
							dele. Para isso, a SEJUV cria projetos gratuitos, leva atividades
							aos bairros e trabalha junto com escolas, empresas e coletivos.
						</p>
					</div>
					<div className="grid gap-5 lg:grid-cols-3">
						<FeatureCard icon="chat" theme="sport" title="Escuta">
							A gente ouve os jovens antes de criar um projeto, nas escolas, nos
							bairros e no ConjuveVR.
						</FeatureCard>
						<FeatureCard icon="idea" theme="culture" title="Oportunidade">
							Cursos, vagas e eventos gratuitos, pensados para caber na rotina
							de quem estuda ou trabalha.
						</FeatureCard>
						<FeatureCard icon="group" theme="education" title="Protagonismo">
							O jovem participa, propõe e acompanha o que a prefeitura faz pela
							juventude.
						</FeatureCard>
					</div>
				</div>
			</section>

			<section
				className={`${section} border-y border-borda-card bg-fundo-superficie`}
			>
				<div
					className={`${container} grid gap-9 lg:grid-cols-[11fr_14fr] lg:gap-16`}
				>
					<div className="flex flex-col items-start gap-6">
						<SectionHeader
							eyebrow="Áreas de atuação"
							title="O que a SEJUV faz"
							description="Cinco frentes de trabalho, todas gratuitas e abertas aos jovens da cidade."
						/>
						<img
							src={aula}
							alt="Jovens estudando em sala de aula do Pré-Enem da SEJUV"
							loading="lazy"
							className="aspect-3/2 w-full rounded-card bg-fundo-imagem object-cover"
						/>
						<Link to="/projetos" className={buttonClass("secondary")}>
							Ver todos os projetos
							<Icon name="arrow-right" className="size-5" />
						</Link>
					</div>
					<ul>
						{areas.map(({ title, text, icon, theme }) => (
							<li
								key={title}
								className="flex gap-5 border-b border-borda-card py-5.5 first:pt-0 last:border-0 last:pb-0"
							>
								<IconBadge icon={icon} theme={theme} />
								{/* wrap-anywhere: with A+ at the maximum on a phone "empreendedorismo" is wider than the column */}
								<div className="wrap-anywhere">
									<h3 className="text-titulo-card-22 text-texto-principal">
										{title}
									</h3>
									<p className="mt-1 text-texto-corpo-16 text-texto-secundario">
										{text}
									</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className="bg-fundo-marca py-12 text-texto-inverso md:py-16">
				<div className={container}>
					<h2 className="text-titulo-h3-32 lg:text-titulo-h2-40">
						A SEJUV em números
					</h2>
					<div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						{stats.map((stat) => (
							<StatCard key={stat.value} tone="dark" value={stat.value}>
								{stat.text}
							</StatCard>
						))}
					</div>
					<p className="mt-4 text-texto-legenda-13">
						Fonte: Prefeitura Municipal de Volta Redonda, 2025–2026.
					</p>
				</div>
			</section>

			<section className="bg-fundo-destaque">
				<div
					className={`${container} flex flex-col items-start gap-6 py-12 md:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12`}
				>
					<SectionHeader
						tone="mint"
						eyebrow="Vem com a gente"
						title="Tem um projeto da SEJUV esperando por você"
					/>
					<div className="flex flex-wrap gap-3">
						<Link to="/projetos" className={buttonClass("secondary")}>
							Ver inscrições abertas
							<Icon name="arrow-right" className="size-5" />
						</Link>
						<Link to="/agenda" className={buttonClass("outline")}>
							Ver a agenda
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
