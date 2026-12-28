import capoeira from "@/assets/images/photos/capoeira.jpg";
import aula from "@/assets/images/photos/class.jpg";
import futsal from "@/assets/images/photos/futsal.jpg";
import { AreaCard } from "@/components/AreaCard";
import { EventCard } from "@/components/EventCard";
import { NoticeCard } from "@/components/NoticeCard";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Select } from "@/components/Select";
import { Step } from "@/components/Step";
import { events } from "@/data/events";
import { container } from "@/helpers/layout";

const areas = [
	{ value: "all", label: "Todas as áreas" },
	{
		value: "culture",
		label: "Cultura",
		dotClassName: "bg-texto-chip-cultura",
	},
	{ value: "sport", label: "Esporte", dotClassName: "bg-fundo-destaque" },
	{ value: "education", label: "Educação", dotClassName: "bg-fundo-atencao" },
];

const eventList = { to: "/agenda", hash: "eventos" } as const;

export function AgendaPage() {
	return (
		<>
			<PageHeader
				crumbs={[{ label: "Início", link: { to: "/" } }, { label: "Agenda" }]}
				title={
					<>
						Agenda de <span className="text-texto-destaque">eventos</span>
					</>
				}
				description="Eventos, cursos e atividades da SEJUV. Veja como participar em 3 passos."
				aside={
					<div>
						<h2 className="sr-only">Como participar</h2>
						<ol>
							<Step number={1} title="Escolha o evento">
								Use o filtro por área para achar o que combina com você.
							</Step>
							<Step number={2} title="Veja se precisa de inscrição">
								Cada evento mostra se a entrada é livre ou com inscrição.
							</Step>
							<Step number={3} title="Participe!" last>
								Chegue no horário e aproveite.
							</Step>
						</ol>
					</div>
				}
			/>

			<section id="eventos" className={`${container} py-12 lg:pb-22`}>
				<SectionHeader
					size="sm"
					title="Próximos eventos"
					action={
						// shortcut: only the look, it filters nothing yet (issue #7); filter `events` by theme when the real list arrives
						<label
							htmlFor="filtro-area"
							className="flex max-w-full flex-wrap items-center gap-3 text-texto-corpo-15"
						>
							Filtrar por área:
							<Select
								id="filtro-area"
								options={areas}
								className="w-55 max-w-full"
							/>
						</label>
					}
				/>
				<p className="mt-4 text-texto-corpo-15 text-texto-secundario">
					Mostrando {events.length} eventos
				</p>
				<div className="mt-4 flex flex-col gap-4.5">
					{events.map((event) => (
						<EventCard key={event.title} layout="horizontal" {...event} />
					))}
				</div>
			</section>

			<section className="bg-fundo-marca py-16 lg:py-18">
				<div className={`${container} flex flex-col gap-6`}>
					<SectionHeader
						tone="dark"
						size="md"
						eyebrow="Avisos"
						title="Oportunidades abertas"
					/>
					<div className="grid gap-5.5 md:grid-cols-2 lg:grid-cols-3">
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
							link={{ to: "/projetos/$slug", params: { slug: "trampo-jovem" } }}
						/>
						<NoticeCard
							title="Participe da SEJUV"
							description="Conheça nossos projetos e atividades"
							icon="person"
							theme="culture"
							link={{ to: "/quem-somos" }}
						/>
					</div>
				</div>
			</section>

			<section className={`${container} flex flex-col gap-6 py-16 lg:py-20`}>
				<SectionHeader
					size="md"
					eyebrow="Explore por área"
					title="Encontre o que combina com você"
				/>
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<AreaCard
						title="Mais Cultura"
						description="Atividades culturais da juventude, apoiadas pela SEJUV."
						image={capoeira}
						imageAlt="Roda de capoeira com público ao redor"
						linkLabel="Ver eventos de cultura"
						link={eventList}
					/>
					<AreaCard
						title="Mais Esporte"
						description="Atividades esportivas e novos grupos para praticar."
						image={futsal}
						imageAlt="Partida de futsal entre jovens em quadra coberta"
						linkLabel="Ver eventos de esporte"
						link={eventList}
					/>
					<AreaCard
						title="Mais Ensino"
						description="Da preparação para o Enem a cursos e oficinas."
						image={aula}
						imageAlt="Jovens estudando em sala de aula"
						linkLabel="Ver eventos de educação"
						link={eventList}
					/>
				</div>
			</section>
		</>
	);
}
