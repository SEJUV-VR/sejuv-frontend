import { icons } from "@/assets/icons";
import battle from "@/assets/images/photos/battle.jpg";
import capoeira from "@/assets/images/photos/capoeira.jpg";
import aula from "@/assets/images/photos/class.jpg";
import futsal from "@/assets/images/photos/futsal.jpg";
import destaque from "@/assets/images/photos/highlight.jpg";
import skate from "@/assets/images/photos/skate.jpg";
import workshop from "@/assets/images/photos/workshop.jpg";
import { Accordion } from "@/components/Accordion";
import { AreaCard } from "@/components/AreaCard";
import { Button } from "@/components/Button";
import { CompactEventCard } from "@/components/CompactEventCard";
import { EventCard } from "@/components/EventCard";
import { FeatureCard } from "@/components/FeatureCard";
import { FormField } from "@/components/FormField";
import { Icon } from "@/components/Icon";
import { IconButton } from "@/components/IconButton";
import { InfoRowCard } from "@/components/InfoRowCard";
import { LinkCard } from "@/components/LinkCard";
import { FeaturedNewsCard, NewsCard } from "@/components/NewsCard";
import { NoticeCard } from "@/components/NoticeCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectSummaryCard } from "@/components/ProjectSummaryCard";
import { QuickAccessCard } from "@/components/QuickAccessCard";
import { Select } from "@/components/Select";
import { StatCard } from "@/components/StatCard";
import { Step } from "@/components/Step";
import { Tabs } from "@/components/Tabs";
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
					<FormField label="Assunto" required as="select" className="w-90">
						<option value="">Escolha um assunto</option>
						<option>Dúvida</option>
					</FormField>
					<FormField label="Mensagem" as="textarea" className="w-90" />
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

			<Section
				title="Cartão de estatística (fundo escuro)"
				className="bg-fundo-marca text-texto-inverso"
			>
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<StatCard tone="dark" value="2025">
						ano em que a secretaria começou a funcionar
					</StatCard>
					<StatCard tone="dark" value="15 a 29">
						anos: a idade de quem a SEJUV atende
					</StatCard>
				</div>
			</Section>

			<Section title="Cartão de acesso rápido" className="bg-fundo-pagina">
				<div className="flex flex-col gap-6">
					<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<QuickAccessCard
							title="Agenda de eventos"
							description="Eventos, oficinas e atividades"
							icon="calendar"
							tone="orange"
							link={{ to: "/agenda" }}
						/>
						<QuickAccessCard
							title="Projetos"
							description="Conheça e faça sua inscrição"
							icon="work"
							tone="yellow"
							link={{ to: "/projetos" }}
						/>
						<QuickAccessCard
							title="Juventude em Dados"
							description="Indicadores do município"
							icon="chart"
							tone="mint"
							link={{ to: "/juventude-em-dados" }}
						/>
						<QuickAccessCard
							title="ConjuveVR"
							description="Conselho Municipal da Juventude"
							icon="group"
							tone="teal"
							link={{ to: "/conjuvevr" }}
						/>
					</div>
					{/* Same card without the description: "Qual é o seu objetivo?" */}
					<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
						<QuickAccessCard
							title="Quero passar no Enem"
							icon="education"
							tone="orange"
							link={{ to: "/projetos" }}
						/>
						<QuickAccessCard
							title="Quero um emprego"
							icon="work"
							tone="yellow"
							link={{ to: "/projetos" }}
						/>
						<QuickAccessCard
							title="Quero fazer um curso"
							icon="idea"
							tone="mint"
							link={{ to: "/projetos" }}
						/>
						<QuickAccessCard
							title="Quero empreender"
							icon="growth"
							tone="teal"
							link={{ to: "/projetos" }}
						/>
					</div>
				</div>
			</Section>

			<Section title="Cartão de aviso" className="bg-fundo-marca">
				<div className="grid gap-4 lg:grid-cols-3">
					<NoticeCard
						title="Inscrições abertas"
						description="Cursos gratuitos e oficinas para jovens"
						icon="registration"
						theme="education"
						link={{ to: "/projetos" }}
					/>
					<NoticeCard
						title="Vagas de emprego e estágio"
						description="Confira as oportunidades disponíveis"
						icon="work"
						theme="sport"
						link={{ to: "/projetos" }}
					/>
					<NoticeCard
						title="Participe da SEJUV"
						description="Conheça nossos projetos e atividades"
						icon="person"
						theme="culture"
						link={{ to: "/quem-somos" }}
					/>
				</div>
			</Section>

			<Section title="Cartão de área" className="bg-fundo-pagina">
				<div className="grid gap-6 md:grid-cols-3">
					<AreaCard
						title="Mais Cultura"
						description="Atividades culturais da juventude, apoiadas pela SEJUV."
						image={capoeira}
						imageAlt="Roda de capoeira com público ao redor"
						linkLabel="Ver eventos de cultura"
						link={{ to: "/agenda" }}
					/>
					<AreaCard
						title="Mais Esporte"
						description="Atividades esportivas e novos grupos para praticar."
						image={futsal}
						imageAlt="Partida de futsal entre jovens em quadra coberta"
						linkLabel="Ver eventos de esporte"
						link={{ to: "/agenda" }}
					/>
					<AreaCard
						title="Mais Ensino"
						description="Da preparação para o Enem a cursos e oficinas."
						image={aula}
						imageAlt="Jovens estudando em sala de aula"
						linkLabel="Ver eventos de educação"
						link={{ to: "/agenda" }}
					/>
				</div>
			</Section>

			<Section title="Cartão de projeto (resumo)" className="bg-fundo-pagina">
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<ProjectSummaryCard
						title="Pré-Enem"
						description="Preparação para o Enem com foco na sua aprovação."
						icon="education"
						theme="education"
						link={{ to: "/projetos/$slug", params: { slug: "pre-enem" } }}
					/>
					<ProjectSummaryCard
						title="Trampo-Jovem"
						description="Conectando você ao mercado de trabalho."
						icon="work"
						theme="sport"
						link={{ to: "/projetos/$slug", params: { slug: "trampo-jovem" } }}
					/>
					<ProjectSummaryCard
						title="Oportunizar"
						description="Cursos e capacitações para o seu futuro."
						icon="idea"
						theme="culture"
						link={{ to: "/projetos/$slug", params: { slug: "oportunizar" } }}
					/>
					<ProjectSummaryCard
						title="Mentoria"
						description="Apoio para quem quer empreender."
						icon="growth"
						theme="citizenship"
						link={{ to: "/projetos/$slug", params: { slug: "mentoria" } }}
					/>
				</div>
			</Section>

			<Section title="Cartão informativo" className="bg-fundo-pagina">
				<div className="flex flex-col gap-6">
					{/* "Use os dados": links to a file or a page */}
					<div className="grid gap-4 lg:grid-cols-3">
						<InfoRowCard
							icon="download"
							title="Planilha completa"
							theme="education"
							href="/dados/planilha.csv"
						>
							CSV · [TAMANHO DO ARQUIVO]
						</InfoRowCard>
						<InfoRowCard
							icon="document"
							title="Relatório anual"
							theme="education"
							href="/dados/relatorio.pdf"
						>
							PDF · [TAMANHO DO ARQUIVO]
						</InfoRowCard>
						<InfoRowCard
							icon="info"
							title="Como os dados são feitos"
							theme="education"
							link={{ to: "/juventude-em-dados" }}
						>
							Fontes e metodologia
						</InfoRowCard>
					</div>
					{/* "Canais de atendimento": plain information, not clickable */}
					<div className="grid gap-4 md:grid-cols-2">
						<InfoRowCard
							icon="location"
							title="Endereço"
							size="sm"
							theme="sport"
						>
							[ENDEREÇO DA SEJUV]
						</InfoRowCard>
						<InfoRowCard
							icon="clock"
							title="Horário de atendimento"
							size="sm"
							theme="sport"
						>
							[HORÁRIO DE ATENDIMENTO]
						</InfoRowCard>
						<InfoRowCard
							icon="phone"
							title="Telefone e WhatsApp"
							size="sm"
							theme="sport"
						>
							[TELEFONE]
						</InfoRowCard>
						<InfoRowCard icon="email" title="E-mail" size="sm" theme="sport">
							[E-MAIL]
						</InfoRowCard>
					</div>
				</div>
			</Section>

			<Section title="Cartão de recurso" className="bg-fundo-destaque">
				<div className="grid gap-4 md:grid-cols-3">
					<FeatureCard icon="idea" title="Propõe" theme="culture">
						Leva as ideias e necessidades dos jovens para a prefeitura e sugere
						novas ações.
					</FeatureCard>
					<FeatureCard icon="view" title="Acompanha" theme="sport">
						Fiscaliza se os projetos e políticas para a juventude estão saindo
						do papel.
					</FeatureCard>
					<FeatureCard icon="chat" title="Aproxima" theme="citizenship">
						Cria diálogo entre jovens, coletivos, sociedade civil e poder
						público.
					</FeatureCard>
				</div>
			</Section>

			<Section title="Cartão de evento compacto" className="bg-fundo-pagina">
				<div className="grid gap-4 lg:grid-cols-2">
					<CompactEventCard
						title="Oficina de marketing"
						date="20 MAI"
						time="14h às 17h"
						place="CDL Volta Redonda · Entrada livre"
						image={workshop}
						imageAlt="Jovens assistindo a uma palestra em sala"
						link={{
							to: "/agenda/$slug",
							params: { slug: "oficina-de-marketing" },
						}}
					/>
					<CompactEventCard
						title="Batalha de rima"
						date="25 MAI"
						time="18h às 22h"
						place="Biblioteca Municipal"
						image={battle}
						imageAlt="Público reunido em batalha de rima"
						link={{ to: "/agenda/$slug", params: { slug: "batalha-de-rima" } }}
					/>
				</div>
			</Section>

			<Section title="Cartão de link" className="bg-fundo-pagina">
				<div className="grid gap-4 lg:grid-cols-3">
					<LinkCard link={{ to: "/projetos" }}>
						Como me inscrever em um projeto
					</LinkCard>
					<LinkCard link={{ to: "/agenda" }}>Próximos eventos</LinkCard>
					<LinkCard link={{ to: "/conjuvevr" }}>
						Participar do ConjuveVR
					</LinkCard>
				</div>
			</Section>

			<Section title="Acordeão" className="bg-fundo-pagina">
				<div className="mx-auto max-w-leitura">
					<Accordion
						items={[
							{
								id: "pagar",
								question: "Preciso pagar alguma coisa?",
								answer: "Não. As aulas do Pré-Enem são gratuitas.",
								defaultOpen: true,
							},
							{
								id: "quem",
								question: "Quem pode se inscrever?",
								answer: "[RESPOSTA]",
							},
							{
								id: "material",
								question: "O material de estudo está incluído?",
								answer: "[RESPOSTA]",
							},
							{
								id: "aceita",
								question: "Como sei se minha inscrição foi aceita?",
								answer: "[RESPOSTA]",
							},
						]}
					/>
				</div>
			</Section>

			<Section title="Abas" className="bg-fundo-pagina">
				<Tabs
					label="Dados por tema"
					tabs={[
						{
							id: "educacao",
							label: "Educação",
							content: (
								<p className="text-texto-corpo-16">
									Acesso e permanência dos jovens na escola e na universidade.
								</p>
							),
						},
						{
							id: "trabalho",
							label: "Trabalho e renda",
							content: <p className="text-texto-corpo-16">[INDICADORES]</p>,
						},
						{
							id: "populacao",
							label: "População",
							content: <p className="text-texto-corpo-16">[INDICADORES]</p>,
						},
						{
							id: "cultura",
							label: "Cultura, esporte e participação",
							content: <p className="text-texto-corpo-16">[INDICADORES]</p>,
						},
					]}
				/>
			</Section>
		</div>
	);
}
