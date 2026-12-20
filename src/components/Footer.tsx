import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { footerNav } from "@/components/navigation";
import { iconButtonClass } from "@/helpers/button";

// shortcut: placeholder addresses, replace with the real SEJUV accounts.
const socials = [
	{
		label: "Instagram da SEJUV",
		icon: "instagram",
		href: "https://www.instagram.com/",
	},
	{
		label: "Facebook da SEJUV",
		icon: "facebook",
		href: "https://www.facebook.com/",
	},
] as const;

const linkClass =
	"text-texto-corpo-15 underline underline-offset-4 transition-colors lg:whitespace-nowrap hover:text-texto-destaque";

// id="rodape" is the target of the header's "skip to footer" link and of Alt+3 (tabIndex -1 lets the script focus it).
export function Footer() {
	return (
		<footer
			id="rodape"
			tabIndex={-1}
			className="bg-fundo-marca text-texto-inverso focus:outline-hidden"
		>
			<div className="mx-auto max-w-site px-5 py-12 md:px-8 lg:px-5 lg:py-14">
				<div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
					<div className="flex max-w-xs flex-col gap-4">
						<Logo />
						<p className="text-texto-corpo-15">
							Secretaria Municipal da Juventude de Volta Redonda
						</p>
					</div>

					<nav aria-label="Rodapé">
						<ul className="grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3 lg:gap-x-14">
							{footerNav.map((item) => (
								<li key={item.to}>
									<Link to={item.to} className={linkClass}>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<div className="flex flex-col gap-4">
						<p className="text-texto-link-15">Siga a SEJUV</p>
						<ul className="flex gap-3">
							{socials.map((social) => (
								<li key={social.icon}>
									<a
										href={social.href}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={social.label}
										className={iconButtonClass("light")}
									>
										<Icon name={social.icon} className="size-5" />
									</a>
								</li>
							))}
							<li>
								<Link
									to="/contato"
									aria-label="Fale com a SEJUV"
									className={iconButtonClass("light")}
								>
									<Icon name="email" className="size-5" />
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className="mt-10 flex flex-col gap-2 border-t border-borda-inversa/20 pt-6 text-texto-pequeno-14 lg:flex-row lg:justify-between">
					<p>
						Secretaria Municipal da Juventude · Prefeitura Municipal de Volta
						Redonda
					</p>
					<p className="text-texto-destaque">
						Juventude é movimento, transformação e futuro.
					</p>
				</div>
			</div>
		</footer>
	);
}
