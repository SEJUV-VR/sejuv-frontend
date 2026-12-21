import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/Button";
import { FeatureCard } from "@/components/FeatureCard";
import { Icon } from "@/components/Icon";
import { Kbd } from "@/components/Kbd";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeader } from "@/components/SectionHeader";
import {
	clampStep,
	fontPercent,
	MAX_STEP,
	MIN_STEP,
} from "@/helpers/accessibility";
import { buttonClass } from "@/helpers/button";
import { staticCardClass } from "@/helpers/card";
import { container } from "@/helpers/layout";

// Date of the last accessibility review of the site: change it by hand after each review.
const lastReview = "20 de dezembro de 2026";

// Bold words inside the texts of the cards.
const strong = "font-semibold text-texto-principal";

// The same three shortcuts as the skip links of the header (`skipLinks` in components/navigation.ts).
const shortcuts = [
	{ label: "O conteúdo da página", key: "1" },
	{ label: "O menu principal", key: "2" },
	{ label: "O rodapé", key: "3" },
];

function ShortcutsPanel() {
	return (
		<section className={`${staticCardClass} p-8`}>
			<h2 className="text-titulo-h3-32 text-texto-principal">
				Atalhos de teclado
			</h2>
			<p className="mt-2 text-texto-corpo-16 text-texto-secundario">
				Funcionam em todas as páginas. Os mesmos atalhos aparecem na barra do
				topo.
			</p>
			<table className="mt-6 w-full text-left text-texto-corpo-16">
				<caption className="sr-only">Atalhos de teclado do site</caption>
				<thead>
					<tr className="border-b border-borda-card">
						<th scope="col" className="w-3/5 pb-3 font-semibold">
							Para ir até
						</th>
						<th scope="col" className="pb-3 font-semibold">
							Pressione
						</th>
					</tr>
				</thead>
				<tbody>
					{shortcuts.map(({ label, key }) => (
						<tr key={key} className="border-b border-borda-card last:border-0">
							<th scope="row" className="py-3 pr-2 font-normal">
								{label}
							</th>
							<td className="whitespace-nowrap py-3">
								<Kbd>Alt</Kbd> + <Kbd>{key}</Kbd>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<p className="mt-4 text-texto-pequeno-14 text-texto-secundario">
				No Firefox, use <Kbd>Alt</Kbd> + <Kbd>Shift</Kbd> + número. No Mac, use{" "}
				<Kbd>Control</Kbd> + <Kbd>Option</Kbd> + número.
			</p>
		</section>
	);
}

// A test bench: the buttons only change the sample box below them, never the rest of the page
// (the real ones are in the header bar). The frame has a fixed size and gets the same
// data-contrast attribute as <html>; `zoom` scales only what is inside it (text and spacing, like
// the root font size does for the whole site), so the frame never changes size.
function TryPanel() {
	const [fontStep, setFontStep] = useState(0);
	const [highContrast, setHighContrast] = useState(false);
	const percent = fontPercent(fontStep);

	return (
		<section className={`${staticCardClass} flex flex-col p-8`}>
			<h2 className="text-titulo-h3-32 text-texto-principal">Experimente</h2>
			<div className="mt-5 flex flex-wrap gap-3">
				<Button
					variant="outline"
					aria-label="Diminuir o tamanho da letra"
					disabled={fontStep <= MIN_STEP}
					onClick={() => setFontStep((step) => clampStep(step - 1))}
				>
					A−
				</Button>
				<Button
					variant="outline"
					aria-label="Aumentar o tamanho da letra"
					disabled={fontStep >= MAX_STEP}
					onClick={() => setFontStep((step) => clampStep(step + 1))}
				>
					A+
				</Button>
				<Button
					variant="outline"
					aria-pressed={highContrast}
					onClick={() => setHighContrast((on) => !on)}
					className="aria-pressed:bg-fundo-marca aria-pressed:text-texto-inverso"
				>
					Alto contraste
				</Button>
			</div>
			<div
				data-contrast={highContrast ? "high" : undefined}
				className="mt-5 flex min-h-125 flex-col justify-center rounded-card border border-borda-card bg-fundo-pagina p-6 text-texto-principal sm:p-8"
			>
				<div
					style={{ zoom: percent / 100 }}
					className="flex flex-col items-start"
				>
					<p className="font-titulo text-titulo-card-25">
						Juventude é movimento
					</p>
					<p className="mt-1 text-texto-lead-17">
						Este é um texto de exemplo. Use os botões acima para ver como a
						leitura fica no site.
					</p>
					{/* Does nothing: it is here to show how a button looks in each setting. */}
					{/* h-auto!: at 150% on a phone the label wraps, so the fixed height of buttonClass would cut it */}
					<Button
						variant="primary"
						className="mt-6 h-auto! min-h-12 py-2 text-center"
					>
						Botão de exemplo
					</Button>
				</div>
			</div>
			<p
				aria-live="polite"
				className="mt-4 text-texto-pequeno-14 text-texto-secundario"
			>
				Tamanho atual:{" "}
				{percent === 100 ? "normal" : `${percent.toLocaleString("pt-BR")}%`}
			</p>
		</section>
	);
}

export function AccessibilityPage() {
	return (
		<>
			<PageHeader
				crumbs={[
					{ label: "Início", link: { to: "/" } },
					{ label: "Acessibilidade" },
				]}
				title="Acessibilidade"
				description="Este site foi feito para que todas as pessoas consigam usar. Veja os recursos disponíveis."
			/>

			<div className={`${container} flex flex-col gap-18 py-16`}>
				<section>
					<SectionHeader title="Recursos do site" />
					<div className="mt-6 grid gap-5 lg:grid-cols-3">
						<FeatureCard
							icon="text-size"
							theme="culture"
							title="Tamanho do texto"
						>
							Use os botões <strong className={strong}>A−</strong> e{" "}
							<strong className={strong}>A+</strong> no topo da página. Você
							também pode usar <Kbd>Ctrl</Kbd> + <Kbd>+</Kbd> ou <Kbd>Ctrl</Kbd>{" "}
							+ <Kbd>−</Kbd>.
						</FeatureCard>
						<FeatureCard
							icon="contrast"
							theme="education"
							title="Alto contraste"
						>
							O botão <strong className={strong}>Alto contraste</strong> deixa o
							fundo escuro e o texto bem claro, para facilitar a leitura.
						</FeatureCard>
						<FeatureCard icon="sign-language" theme="sport" title="Libras">
							O botão <strong className={strong}>Libras</strong> abre o VLibras,
							que traduz os textos do site para a Língua Brasileira de Sinais.
						</FeatureCard>
						<FeatureCard
							icon="audio"
							theme="citizenship"
							title="Leitores de tela"
						>
							Títulos, menus e botões são organizados para leitores de tela como
							NVDA, VoiceOver e TalkBack. Todas as imagens têm descrição.
						</FeatureCard>
						<FeatureCard
							icon="keyboard"
							theme="culture"
							title="Navegação pelo teclado"
						>
							Use <Kbd>Tab</Kbd> para avançar e <Kbd>Shift</Kbd> +{" "}
							<Kbd>Tab</Kbd> para voltar. O item selecionado fica com borda
							amarela.
						</FeatureCard>
						<FeatureCard icon="touch" theme="education" title="Fácil de tocar">
							Botões e links grandes, com pelo menos 44 pixels, para usar com o
							dedo no celular.
						</FeatureCard>
					</div>
				</section>

				<div className="grid gap-7 lg:grid-cols-[6fr_5fr] lg:items-start">
					<ShortcutsPanel />
					<TryPanel />
				</div>
			</div>

			<section className="bg-fundo-destaque">
				<div
					className={`${container} flex flex-col items-start gap-6 py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12`}
				>
					<div className="flex flex-col gap-2">
						<h2 className="text-titulo-h3-32 text-texto-principal lg:text-titulo-h2-40">
							Encontrou alguma barreira?
						</h2>
						<p className="text-texto-lead-17 text-texto-principal">
							Seguimos as recomendações do eMAG e das WCAG 2.1 (nível AA). Se
							algo não funcionar para você, conte para a gente. Última revisão:{" "}
							{lastReview}.
						</p>
					</div>
					<Link
						to="/contato"
						className={`${buttonClass("secondary")} shrink-0`}
					>
						Relatar um problema
						<Icon name="arrow-right" className="size-5" />
					</Link>
				</div>
			</section>
		</>
	);
}
