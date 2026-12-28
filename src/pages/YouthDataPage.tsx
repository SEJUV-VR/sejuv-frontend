import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { InfoRowCard } from "@/components/InfoRowCard";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { Tabs } from "@/components/Tabs";
import { staticCardClass } from "@/helpers/card";
import { container } from "@/helpers/layout";

// shortcut: the numbers and the texts in [ ] come from the Figma sample, replace with the real SEJUV data before launch
const stats = [
	{ value: "32.548", text: "jovens de 15 a 29 anos em Volta Redonda" },
	{ value: "78%", text: "matriculados no ensino médio ou superior" },
	{ value: "12.436", text: "jovens em programas de estágio e aprendizagem" },
	{
		value: "+52%",
		text: "de crescimento em projetos de qualificação profissional",
	},
];

// The Figma only draws "Educação": the other tabs repeat the numbers above that fit the theme.
const themes = [
	{
		id: "educacao",
		label: "Educação",
		text: "Acesso e permanência dos jovens na escola e na universidade.",
		indicators: [
			["Jovens matriculados no ensino médio ou superior", "78%"],
			["Abandono escolar no ensino médio", "[VALOR]"],
			["Jovens inscritos no Enem", "[VALOR]"],
		],
	},
	{
		id: "trabalho",
		label: "Trabalho e renda",
		text: "[DESCRIÇÃO DO TEMA]",
		indicators: [
			["Jovens em programas de estágio e aprendizagem", "12.436"],
			["Crescimento em projetos de qualificação profissional", "+52%"],
			["[INDICADOR]", "[VALOR]"],
		],
	},
	{
		id: "populacao",
		label: "População",
		text: "[DESCRIÇÃO DO TEMA]",
		indicators: [
			["Jovens de 15 a 29 anos em Volta Redonda", "32.548"],
			["[INDICADOR]", "[VALOR]"],
		],
	},
	{
		id: "cultura",
		label: "Cultura, esporte e participação",
		text: "[DESCRIÇÃO DO TEMA]",
		indicators: [["[INDICADOR]", "[VALOR]"]],
	},
];

const methodology: { title: string; text: ReactNode }[] = [
	{
		title: "Quem é jovem?",
		text: "Pessoas de 15 a 29 anos, como define o Estatuto da Juventude (Lei nº 12.852/2013).",
	},
	{
		title: "Fontes",
		text: "[FONTES OFICIAIS E REGISTROS DA SEJUV UTILIZADOS]",
	},
	{ title: "Atualização", text: "[PERIODICIDADE DE ATUALIZAÇÃO]" },
	{
		title: "Sentiu falta de algum dado?",
		text: (
			<Link
				to="/contato"
				className="font-semibold text-texto-marca underline underline-offset-4"
			>
				Envie sua sugestão para a SEJUV
			</Link>
		),
	},
];

function ThemePanel({ label, text, indicators }: (typeof themes)[number]) {
	return (
		<div
			className={`${staticCardClass} grid gap-6 p-6 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:p-8`}
		>
			<div>
				<h3 className="text-titulo-h3-30 text-texto-principal">{label}</h3>
				<p className="mt-1 text-texto-corpo-16 text-texto-secundario">{text}</p>
			</div>
			<dl className="flex flex-col gap-3">
				{indicators.map(([name, value]) => (
					<div
						key={name}
						className="flex flex-col gap-x-6 rounded-campo bg-fundo-pagina px-5 py-3 md:flex-row md:items-center md:justify-between"
					>
						<dt className="text-texto-corpo-16">{name}</dt>
						<dd className="font-titulo text-titulo-h3-30 text-texto-marca">
							{value}
						</dd>
					</div>
				))}
			</dl>
		</div>
	);
}

export function YouthDataPage() {
	return (
		<>
			<PageHeader
				crumbs={[
					{ label: "Início", link: { to: "/" } },
					{ label: "Juventude em Dados" },
				]}
				title={
					<>
						Juventude em <span className="text-texto-destaque">Dados</span>
					</>
				}
				description="Números sobre os jovens de Volta Redonda, explicados de forma simples e abertos para todos."
			/>

			<div
				className={`${container} flex flex-col gap-16 py-12 lg:gap-18 lg:pt-14 lg:pb-22`}
			>
				<section>
					<SectionHeader
						size="sm"
						title="Os números principais"
						action={
							<p className="text-texto-pequeno-14 text-texto-secundario">
								Atualizado em [DATA DA ÚLTIMA ATUALIZAÇÃO]
							</p>
						}
					/>
					<div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
						{stats.map((stat) => (
							<StatCard key={stat.value} value={stat.value}>
								{stat.text}
							</StatCard>
						))}
					</div>
					<p className="mt-4 text-texto-legenda-13 text-texto-secundario">
						Fonte: [FONTE E ANO DOS DADOS]
					</p>
				</section>

				<section className="flex flex-col gap-6">
					<SectionHeader
						size="md"
						eyebrow="Explore"
						title="Dados por tema"
						description="Escolha um tema para ver os indicadores."
					/>
					<Tabs
						label="Dados por tema"
						tabs={themes.map((theme) => ({
							id: theme.id,
							label: theme.label,
							content: <ThemePanel {...theme} />,
						}))}
					/>
				</section>
			</div>

			<section id="use-os-dados" className="bg-fundo-destaque py-16">
				<div className={`${container} flex flex-col gap-6`}>
					<SectionHeader
						tone="mint"
						size="md"
						title="Use os dados"
						description="Os dados são públicos. Baixe, compartilhe e use em trabalhos, pesquisas e projetos."
					/>
					{/* shortcut: there are no files yet, so the first two links stay on this section (issue #13) */}
					<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
						<InfoRowCard
							icon="download"
							title="Planilha completa"
							theme="education"
							href="#use-os-dados"
						>
							CSV · [TAMANHO DO ARQUIVO]
						</InfoRowCard>
						<InfoRowCard
							icon="document"
							title="Relatório anual"
							theme="culture"
							href="#use-os-dados"
						>
							PDF · [TAMANHO DO ARQUIVO]
						</InfoRowCard>
						<InfoRowCard
							icon="info"
							title="Como os dados são feitos"
							theme="sport"
							href="#metodologia"
						>
							Fontes e metodologia
						</InfoRowCard>
					</div>
				</div>
			</section>

			<section
				id="metodologia"
				className={`${container} grid gap-6 py-16 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-10 lg:py-18`}
			>
				<SectionHeader
					size="md"
					eyebrow="Metodologia"
					title="De onde vêm os números"
				/>
				<dl className="flex flex-col gap-3.5">
					{methodology.map(({ title, text }) => (
						<div key={title} className={`${staticCardClass} p-5.5`}>
							<dt className="text-texto-botao-16">{title}</dt>
							<dd className="mt-1 text-texto-corpo-16 text-texto-secundario wrap-anywhere">
								{text}
							</dd>
						</div>
					))}
				</dl>
			</section>
		</>
	);
}
