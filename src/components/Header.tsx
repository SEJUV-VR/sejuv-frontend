import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { buttonClass } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/components/navigation";
import { openLibras } from "@/hooks/libras";
import { useAccessibility } from "@/hooks/useAccessibility";

// Skip links (no accessKey: it clashes with screen reader shortcuts, so the Figma "[1]" hints are left out).
// Targets: id="menu" is the desktop nav below, id="rodape" is the Footer.
// id="conteudo" is the <main> in routes/__root.tsx.
const skipLinks = [
	{ label: "Ir para o conteúdo", href: "#conteudo" },
	{ label: "Ir para o menu", href: "#menu" },
	{ label: "Ir para o rodapé", href: "#rodape" },
];

const controlClass =
	"inline-flex h-8 min-w-8 items-center justify-center rounded-controle border border-borda-inversa px-2 text-texto-legenda-13 font-semibold text-texto-inverso transition-colors not-disabled:not-aria-pressed:hover:bg-texto-inverso/10 disabled:opacity-40 aria-pressed:bg-fundo-pagina aria-pressed:text-texto-principal";

const navLinkClass =
	"rounded-pilula px-3 py-2 text-texto-link-15 text-texto-inverso transition-colors hover:bg-texto-inverso/10 aria-[current=page]:text-texto-destaque aria-[current=page]:underline aria-[current=page]:underline-offset-4";

// The same controls sit in the top bar (desktop) and in the mobile menu: with a bigger font the header
// switches to the mobile layout, and the user must still find the buttons to go back.
// asLink: the label goes to the accessibility page (the mobile menu already has that link below).
function AccessibilityControls({ asLink = false }: { asLink?: boolean }) {
	const a11y = useAccessibility();
	return (
		<div className="flex flex-wrap items-center gap-2">
			{asLink ? (
				<Link
					to="/acessibilidade"
					className="mr-1 text-texto-legenda-13 underline underline-offset-2 transition-colors hover:text-texto-destaque"
				>
					Acessibilidade:
				</Link>
			) : (
				<span className="mr-1 text-texto-legenda-13 underline underline-offset-2">
					Acessibilidade:
				</span>
			)}
			<button
				type="button"
				aria-label="Diminuir o tamanho da letra"
				disabled={!a11y.canDecrease}
				onClick={a11y.decreaseFont}
				className={controlClass}
			>
				A−
			</button>
			<button
				type="button"
				aria-label="Aumentar o tamanho da letra"
				disabled={!a11y.canIncrease}
				onClick={a11y.increaseFont}
				className={controlClass}
			>
				A+
			</button>
			<button
				type="button"
				aria-pressed={a11y.highContrast}
				onClick={a11y.toggleContrast}
				className={controlClass}
			>
				Alto contraste
			</button>
			<button
				type="button"
				onClick={() => openLibras().catch(() => {})}
				className="inline-flex h-8 items-center justify-center rounded-controle bg-fundo-destaque px-3 text-texto-legenda-13 font-semibold text-texto-principal transition-colors hover:bg-fundo-destaque/85"
			>
				Libras
			</button>
		</div>
	);
}

export function Header() {
	const [open, setOpen] = useState(false);
	const close = () => setOpen(false);

	// @container: the desktop/mobile switch follows the header's width in rem, so it moves with the
	// font size buttons (media queries ignore them and the nav would wrap).
	return (
		<header className="@container bg-fundo-marca text-texto-inverso">
			<div className="hidden bg-fundo-marca-escuro @5xl:block">
				<div className="mx-auto flex h-11.5 max-w-site items-center justify-between px-5">
					<ul className="flex gap-6">
						{skipLinks.map((link) => (
							<li key={link.href}>
								<a
									href={link.href}
									className="text-texto-legenda-13 underline underline-offset-2 transition-colors hover:text-texto-destaque"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
					<AccessibilityControls asLink />
				</div>
			</div>

			<div className="mx-auto flex h-17 max-w-site items-center justify-between px-5 @3xl:h-18 @3xl:px-8 @5xl:h-19 @5xl:px-5">
				<Link
					to="/"
					aria-label="SEJUV Volta Redonda, página inicial"
					className="rounded-controle transition-opacity hover:opacity-90"
				>
					<Logo />
				</Link>

				<nav
					id="menu"
					aria-label="Principal"
					className="-mr-3 hidden @5xl:block"
				>
					<ul className="flex gap-2">
						{mainNav.map((item) => (
							<li key={item.to}>
								<Link
									to={item.to}
									activeOptions={{ exact: item.to === "/" }}
									className={navLinkClass}
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<button
					type="button"
					aria-expanded={open}
					aria-controls="menu-mobile"
					onClick={() => setOpen(!open)}
					className="inline-flex h-12 items-center gap-2 rounded-pilula border-2 border-borda-inversa px-3.5 text-texto-botao-16 text-texto-inverso transition-colors hover:bg-texto-inverso/10 @5xl:hidden"
				>
					<Icon name={open ? "close" : "menu"} className="size-5.5" />
					{open ? "Fechar" : "Menu"}
				</button>
			</div>

			{open && (
				<nav
					id="menu-mobile"
					aria-label="Principal"
					className="mx-auto max-w-site animate-menu-in px-5 pb-8 @3xl:px-8 @5xl:hidden"
				>
					<ul className="border-t border-borda-inversa/20">
						{mainNav.map((item) => (
							<li key={item.to} className="border-b border-borda-inversa/20">
								<Link
									to={item.to}
									activeOptions={{ exact: item.to === "/" }}
									onClick={close}
									className="flex min-h-15 items-center justify-between border-l-4 border-transparent pr-1 pl-5 text-texto-lead-18 font-semibold text-texto-inverso transition-colors hover:bg-texto-inverso/5 aria-[current=page]:border-fundo-destaque aria-[current=page]:text-texto-destaque"
								>
									{item.label}
									<Icon name="chevron-right" className="size-5" />
								</Link>
							</li>
						))}
					</ul>
					<div className="flex gap-6 py-5">
						<Link
							to="/contato"
							onClick={close}
							className="text-texto-link-15 underline underline-offset-4 transition-colors hover:text-texto-destaque"
						>
							Contato
						</Link>
						<Link
							to="/acessibilidade"
							onClick={close}
							className="text-texto-link-15 underline underline-offset-4 transition-colors hover:text-texto-destaque"
						>
							Acessibilidade
						</Link>
					</div>
					<div className="pb-5">
						<AccessibilityControls />
					</div>
					<Link
						to="/agenda"
						onClick={close}
						className={`${buttonClass("highlight")} w-full`}
					>
						Ver inscrições abertas
					</Link>
				</nav>
			)}
		</header>
	);
}
