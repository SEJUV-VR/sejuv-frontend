import { Link } from "@tanstack/react-router";
import type { IconName } from "@/assets/icons";
import roundTable from "@/assets/images/photos/round-table.jpg";
import { FeatureCard } from "@/components/FeatureCard";
import { Icon } from "@/components/Icon";
import { NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Step } from "@/components/Step";
import { news } from "@/data/news";
import { buttonClass } from "@/helpers/button";
import { staticCardClass } from "@/helpers/card";
import { container } from "@/helpers/layout";

// shortcut: the texts in [ ] are placeholders from the Figma, replace with the real SEJUV data before launch
const members = [
	{ value: "[Nº]", text: "conselheiros da sociedade civil" },
	{ value: "[Nº]", text: "conselheiros do poder público" },
];

const meetings: { icon: IconName; label: string; text: string }[] = [
	{ icon: "calendar", label: "Quando:", text: "[DIA E HORÁRIO DAS REUNIÕES]" },
	{ icon: "location", label: "Onde:", text: "[LOCAL DAS REUNIÕES]" },
	{
		icon: "person",
		label: "Quem pode assistir:",
		text: "[REGRA DE PARTICIPAÇÃO DO PÚBLICO]",
	},
];

const documents = ["Atas", "Regimento interno", "Calendário do ano"];

const councilNews = news.filter((item) => item.theme === "conjuvevr");

function MembersPanel() {
	return (
		<section
			id="quem-faz-parte"
			className={`${staticCardClass} flex flex-col items-start gap-5 p-6 md:p-8`}
		>
			<h2 className="text-titulo-h3-30 text-texto-principal">Quem faz parte</h2>
			<ul className="grid w-full gap-3 md:grid-cols-2">
				{members.map(({ value, text }) => (
					<li key={text} className="rounded-campo bg-fundo-pagina p-4.5">
						<p className="font-titulo text-titulo-h3-30 text-texto-marca">
							{value}
						</p>
						<p className="text-texto-corpo-15">{text}</p>
					</li>
				))}
			</ul>
			<p className="text-texto-pequeno-14 text-texto-secundario">
				Mandato: [PERÍODO DO MANDATO] · Criado pela [LEI DE CRIAÇÃO DO CONSELHO]
			</p>
			{/* shortcut: there is no list yet, so the link stays on this panel */}
			<a
				href="#quem-faz-parte"
				className="inline-flex min-h-12 items-center text-texto-link-15 text-texto-marca underline underline-offset-4"
			>
				Ver lista de conselheiros
			</a>
		</section>
	);
}

function MeetingsPanel() {
	return (
		<section
			id="reunioes"
			className="flex flex-col gap-5 rounded-card bg-fundo-destaque p-6 text-texto-principal md:p-8"
		>
			<h2 className="text-titulo-h3-30">Reuniões</h2>
			<ul className="flex flex-col gap-3">
				{meetings.map(({ icon, label, text }) => (
					<li key={label} className="flex gap-3 text-texto-corpo-16">
						<Icon name={icon} className="size-5.5 shrink-0" />
						<p>
							<strong className="font-semibold">{label}</strong> {text}
						</p>
					</li>
				))}
			</ul>
			<div>
				<h3 className="font-sans text-texto-botao-16">Documentos</h3>
				{/* shortcut: there are no files yet, so the links stay on this panel */}
				<ul className="mt-2 flex flex-wrap gap-2.5">
					{documents.map((name) => (
						<li key={name}>
							<a
								href="#reunioes"
								className="inline-flex min-h-12 items-center rounded-pilula bg-fundo-superficie px-4.5 text-texto-link-15 transition-colors hover:bg-fundo-pagina"
							>
								{name}
							</a>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}

export function CouncilPage() {
	return (
		<>
			<PageHeader
				crumbs={[
					{ label: "Início", link: { to: "/" } },
					{ label: "ConjuveVR" },
				]}
				title={
					<>
						Conjuve<span className="text-texto-destaque">VR</span>
					</>
				}
				subtitle="Conselho Municipal da Juventude"
				description="O espaço onde jovens e prefeitura discutem, propõem e acompanham as políticas para a juventude de Volta Redonda."
				action={
					<>
						<a href="#como-participar" className={buttonClass("primary")}>
							Quero participar
							<Icon name="arrow-right" className="size-5" />
						</a>
						<a href="#reunioes" className={buttonClass("outline-light")}>
							Próximas reuniões
						</a>
					</>
				}
				photo={{
					src: roundTable,
					alt: "Conselheiros sentados em roda durante reunião do ConjuveVR",
				}}
			/>

			<div
				className={`${container} flex flex-col gap-16 py-16 lg:gap-20 lg:py-20`}
			>
				<section className="flex flex-col gap-6">
					<SectionHeader
						eyebrow="Em poucas palavras"
						title="O que o conselho faz"
					/>
					<div className="grid gap-5 lg:grid-cols-3">
						<FeatureCard icon="idea" title="Propõe" theme="culture">
							Leva as ideias e necessidades dos jovens para a prefeitura e
							sugere novas ações.
						</FeatureCard>
						<FeatureCard icon="view" title="Acompanha" theme="sport">
							Fiscaliza se os projetos e políticas para a juventude estão saindo
							do papel.
						</FeatureCard>
						<FeatureCard icon="chat" title="Aproxima" theme="education">
							Cria diálogo entre jovens, coletivos, sociedade civil e poder
							público.
						</FeatureCard>
					</div>
				</section>

				<div className="grid gap-6 lg:grid-cols-2">
					<MembersPanel />
					<MeetingsPanel />
				</div>
			</div>

			<section id="como-participar" className="bg-fundo-marca py-16 lg:py-18">
				<div
					className={`${container} grid gap-8 lg:grid-cols-[4fr_5fr] lg:items-start`}
				>
					<div className="flex flex-col items-start gap-6">
						<SectionHeader
							tone="dark"
							size="md"
							eyebrow="Passo a passo"
							title="Como participar"
						/>
						{/* shortcut: no proposal form yet (issue #14), the Contato page is the closest channel */}
						<Link to="/contato" className={buttonClass("highlight")}>
							Enviar uma proposta
							<Icon name="arrow-right" className="size-5" />
						</Link>
					</div>
					<ol>
						<Step number={1} title="Acompanhe">
							Assista às reuniões e leia as atas para saber o que está em
							discussão.
						</Step>
						<Step number={2} title="Leve sua proposta">
							Envie sugestões e demandas do seu bairro, escola ou coletivo.
						</Step>
						<Step number={3} title="Seja conselheiro" last>
							Candidate-se na próxima eleição do conselho: [PERÍODO DA PRÓXIMA
							ELEIÇÃO].
						</Step>
					</ol>
				</div>
			</section>

			<section className={`${container} flex flex-col gap-6 py-16 lg:py-18`}>
				<SectionHeader
					size="md"
					title="Notícias do conselho"
					action={
						<Link
							to="/noticias"
							className="inline-flex min-h-12 items-center text-texto-link-15 text-texto-marca underline underline-offset-4"
						>
							Ver todas as notícias
						</Link>
					}
				/>
				{councilNews.map((item) => (
					<NewsCard key={item.title} {...item} />
				))}
			</section>
		</>
	);
}
