import { useId, useState } from "react";
import destaque from "@/assets/images/photos/highlight.jpg";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { Icon } from "@/components/Icon";
import { FeaturedNewsCard, NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import { Select } from "@/components/Select";
import { news } from "@/data/news";
import { staticCardClass } from "@/helpers/card";
import { container } from "@/helpers/layout";

const themes = [
	{ value: "all", label: "Todos os temas" },
	{ value: "education", label: "Educação", dotClassName: "bg-fundo-atencao" },
	{
		value: "culture",
		label: "Cultura",
		dotClassName: "bg-texto-chip-cultura",
	},
	{ value: "sport", label: "Esporte", dotClassName: "bg-fundo-destaque" },
	{
		value: "citizenship",
		label: "Cidadania",
		dotClassName: "bg-texto-chip-cidadania",
	},
	{ value: "conjuvevr", label: "ConjuveVR" },
];

// shortcut: only the look, it searches and filters nothing yet (issue #11); wire it to `news` when the real list arrives
function NewsFilters() {
	const themeId = useId();
	return (
		<search
			className={`${staticCardClass} grid grid-cols-1 gap-5 p-6 md:grid-cols-[5fr_3fr]`}
		>
			<div className="relative">
				<FormField
					label="Buscar notícias"
					type="search"
					placeholder="Ex.: Pré-Enem, corrida, ConjuveVR"
					className="pl-12"
				/>
				<Icon
					name="search"
					className="pointer-events-none absolute bottom-3.5 left-4 size-5 text-texto-secundario"
				/>
			</div>
			<div className="flex flex-col gap-2">
				<label
					htmlFor={themeId}
					className="text-texto-link-15 text-texto-principal"
				>
					Tema
				</label>
				<Select id={themeId} options={themes} />
			</div>
		</search>
	);
}

function Newsletter() {
	const [submitted, setSubmitted] = useState(false);
	return (
		<section className="bg-fundo-destaque py-12 text-texto-principal">
			<div
				className={`${container} grid grid-cols-1 gap-6 lg:grid-cols-[4fr_3fr] lg:items-center lg:gap-16`}
			>
				<div className="flex items-start gap-5">
					<span
						aria-hidden="true"
						className="grid size-16 shrink-0 place-items-center rounded-full bg-fundo-superficie"
					>
						<Icon name="email" className="size-7.5" />
					</span>
					<div>
						<h2 className="text-titulo-h3-32">Receba nossas novidades</h2>
						<p className="mt-1 text-texto-corpo-15">
							Cadastre-se e fique por dentro de tudo o que acontece na SEJUV.
						</p>
					</div>
				</div>
				{/* shortcut: sends nothing, only says so; call the service here when sejuv-backend has the endpoint */}
				<form
					className="flex flex-col gap-3"
					onSubmit={(event) => {
						event.preventDefault();
						setSubmitted(true);
					}}
				>
					<div className="flex flex-col gap-3 md:flex-row md:items-end">
						<div className="md:flex-1">
							<FormField
								label="Seu e-mail"
								type="email"
								autoComplete="email"
								placeholder="nome@exemplo.com"
								required
							/>
						</div>
						<Button type="submit" variant="secondary">
							Cadastrar
						</Button>
					</div>
					<p aria-live="polite" className="text-texto-corpo-15">
						{submitted &&
							"O cadastro ainda não está disponível e o seu e-mail não foi salvo."}
					</p>
				</form>
			</div>
		</section>
	);
}

export function NewsPage() {
	return (
		<>
			<PageHeader
				crumbs={[{ label: "Início", link: { to: "/" } }, { label: "Notícias" }]}
				title={
					<>
						Notícias e <span className="text-texto-destaque">avisos</span>
					</>
				}
				description="Novidades, registros de eventos e lançamentos de projetos da SEJUV."
			/>

			<div
				className={`${container} flex flex-col gap-12 py-12 lg:gap-15 lg:pt-14 lg:pb-22`}
			>
				<section>
					<h2 className="sr-only">Notícia em destaque</h2>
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
				</section>

				<section className="flex flex-col gap-5">
					<SectionHeader size="sm" title="Últimas notícias" />
					<NewsFilters />
					<p className="text-texto-corpo-15 text-texto-secundario">
						{news.length} notícias encontradas
					</p>
					<div className="flex flex-col gap-4.5">
						{news.map((item) => (
							<NewsCard key={item.title} {...item} />
						))}
					</div>
					{/* shortcut: only the look, there is nothing more to load yet (issue #11) */}
					<Button variant="outline" className="mt-5 self-center">
						Carregar mais notícias
					</Button>
				</section>
			</div>

			<Newsletter />
		</>
	);
}
