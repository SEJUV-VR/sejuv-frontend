import { Link } from "@tanstack/react-router";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { mainNav, skipLinks } from "@/components/navigation";
import { buttonClass } from "@/helpers/button";
import { openLibras } from "@/helpers/libras";
import { useAccessibility } from "@/hooks/useAccessibility";
import { useSkipShortcuts } from "@/hooks/useSkipShortcuts";

const controlClass =
	"inline-flex h-8 min-w-8 items-center justify-center rounded-controle border border-borda-inversa px-2 text-texto-legenda-13 font-semibold text-texto-inverso transition-colors not-disabled:not-aria-pressed:hover:bg-texto-inverso/10 disabled:opacity-40 aria-pressed:bg-fundo-pagina aria-pressed:text-texto-principal";

const navLinkClass =
	"rounded-pilula px-3 py-2 text-texto-link-15 text-texto-inverso transition-colors hover:bg-texto-inverso/10 aria-[current=page]:text-texto-destaque aria-[current=page]:underline aria-[current=page]:underline-offset-4";

// The label goes to the accessibility page; it shows from tablet up (the Figma mobile bar has only the buttons).
function AccessibilityControls() {
	const a11y = useAccessibility();
	return (
		<div className="flex flex-wrap items-center justify-end gap-2">
			<Link
				to="/acessibilidade"
				className="mr-1 hidden text-texto-legenda-13 underline underline-offset-2 transition-colors hover:text-texto-destaque @3xl:inline"
			>
				Acessibilidade:
			</Link>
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

// Dark strip above the logo, in every size. The skip links show only on desktop (they are
// keyboard shortcuts for a nav that is a button below it); Alt+1/2/3 work everywhere.
function TopBar() {
	return (
		<div className="bg-fundo-marca-escuro">
			<div className="mx-auto flex min-h-12 max-w-site items-center justify-end gap-6 px-5 py-2 @3xl:px-8 @5xl:min-h-11.5 @5xl:justify-between @5xl:px-5 @5xl:py-0">
				<ul className="hidden gap-6 @5xl:flex">
					{skipLinks.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								aria-keyshortcuts={`Alt+${link.key}`}
								className="text-texto-legenda-13 underline underline-offset-2 transition-colors hover:text-texto-destaque"
							>
								{link.label} <span aria-hidden="true">[{link.key}]</span>
							</a>
						</li>
					))}
				</ul>
				<AccessibilityControls />
			</div>
		</div>
	);
}

// Logo on the left, `children` (the Menu / Close button or the desktop nav) on the right.
function BrandRow({ children }: { children: ReactNode }) {
	return (
		<div className="mx-auto flex min-h-17 w-full max-w-site flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-2 @3xl:min-h-18 @3xl:px-8 @5xl:min-h-19 @5xl:px-5">
			<Link
				to="/"
				aria-label="SEJUV Volta Redonda, página inicial"
				className="rounded-controle transition-opacity hover:opacity-90"
			>
				<Logo />
			</Link>
			{children}
		</div>
	);
}

const menuButtonClass =
	"inline-flex h-12 items-center gap-2 rounded-pilula border-2 border-borda-inversa px-3.5 text-texto-botao-16 text-texto-inverso transition-colors hover:bg-texto-inverso/10";

export function Header() {
	const [open, setOpen] = useState(false);
	const dialogRef = useRef<HTMLDialogElement>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	useSkipShortcuts();

	// The menu is a modal <dialog>: Esc closes it, the rest of the page is blocked while it is open,
	// and the browser puts the focus back on the Menu button when it closes.
	function openMenu() {
		dialogRef.current?.showModal();
		setOpen(true);
		closeButtonRef.current?.focus();
	}
	function closeMenu() {
		dialogRef.current?.close();
	}

	// If the header grows into the desktop layout while the menu is open (window resized, font made
	// smaller), the Menu button disappears: close the dialog, or a hidden modal would block the page.
	useEffect(() => {
		const button = menuButtonRef.current;
		if (!open || !button) return;
		const observer = new ResizeObserver(() => {
			if (!button.checkVisibility()) dialogRef.current?.close();
		});
		observer.observe(button);
		return () => observer.disconnect();
	}, [open]);

	// @container: the desktop/mobile switch follows the header's width in rem, so it moves with the
	// font size buttons (media queries ignore them and the nav would wrap).
	return (
		<header className="@container bg-fundo-marca text-texto-inverso">
			<TopBar />

			<BrandRow>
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
					ref={menuButtonRef}
					id="menu-button"
					type="button"
					aria-expanded={open}
					aria-controls="menu-mobile"
					onClick={openMenu}
					className={`${menuButtonClass} @5xl:hidden`}
				>
					<Icon name="menu" className="size-5.5" />
					Menu
				</button>
			</BrandRow>

			{/* Full screen on mobile and tablet, like the Figma "Menu aberto": the bar and the logo
			    row are repeated inside because the dialog covers the header. */}
			{/* biome-ignore lint/a11y/useKeyWithClickEvents: one handler closes the menu after any link inside it is used; Enter on a link fires click too */}
			<dialog
				ref={dialogRef}
				id="menu-mobile"
				aria-label="Menu"
				onClose={() => setOpen(false)}
				onClick={(event) => {
					if ((event.target as HTMLElement).closest("a")) closeMenu();
				}}
				className="m-0 hidden size-full max-h-none max-w-none overflow-y-auto overscroll-contain border-0 bg-fundo-marca p-0 text-texto-inverso backdrop:bg-transparent open:flex open:animate-menu-in open:flex-col"
			>
				<TopBar />
				<BrandRow>
					<button
						ref={closeButtonRef}
						type="button"
						onClick={closeMenu}
						className={menuButtonClass}
					>
						<Icon name="close" className="size-5.5" />
						Fechar
					</button>
				</BrandRow>
				<nav
					aria-label="Principal"
					className="mx-auto w-full max-w-site px-5 pb-8 @3xl:px-8"
				>
					<ul className="border-t border-borda-inversa/20">
						{mainNav.map((item) => (
							<li key={item.to} className="border-b border-borda-inversa/20">
								<Link
									to={item.to}
									activeOptions={{ exact: item.to === "/" }}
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
							className="text-texto-link-15 underline underline-offset-4 transition-colors hover:text-texto-destaque"
						>
							Contato
						</Link>
						<Link
							to="/acessibilidade"
							className="text-texto-link-15 underline underline-offset-4 transition-colors hover:text-texto-destaque"
						>
							Acessibilidade
						</Link>
					</div>
					<Link to="/agenda" className={`${buttonClass("highlight")} w-full`}>
						Ver inscrições abertas
					</Link>
				</nav>
			</dialog>
		</header>
	);
}
