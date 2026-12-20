import { Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Tag } from "@/components/Tag";

// Shown for any URL that does not exist (set as defaultNotFoundComponent in main.tsx).
// The root layout leaves the header and footer out of a 404 (and wraps it in the <main>),
// so this page is the whole screen.
export function NotFoundPage() {
	return (
		<section className="grid min-h-screen place-items-center bg-fundo-marca px-5 py-16 text-center text-texto-inverso">
			<div className="flex max-w-xl flex-col items-center gap-6">
				<span
					aria-hidden="true"
					className="grid size-24 place-items-center rounded-full bg-fundo-atencao text-texto-principal"
				>
					<Icon name="search" className="size-10" />
				</span>
				<Tag theme="highlight" size="md">
					Erro 404
				</Tag>
				<h1 className="text-balance text-titulo-h2-46 md:text-titulo-hero-64">
					Página não encontrada
				</h1>
				<p className="text-texto-lead-18">
					O endereço pode estar errado ou a página mudou de lugar. Volte para o
					início ou veja o que está rolando na agenda.
				</p>
				<div className="flex flex-wrap justify-center gap-4">
					<Link to="/" className={buttonClass("primary")}>
						Voltar para o início
						<Icon name="arrow-right" className="size-5" />
					</Link>
					<Link to="/agenda" className={buttonClass("outline-light")}>
						Ver a agenda
					</Link>
				</div>
			</div>
		</section>
	);
}
