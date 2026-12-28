import { Link } from "@tanstack/react-router";
import { container } from "@/helpers/layout";
import type { PageHeaderProps } from "@/types/components/section";

// Teal band that opens every inner page: breadcrumb, the h1 and a short text. It continues the
// header above it, so it has no top edge. With a `photo` or an `aside` the band splits in two on desktop.
export function PageHeader({
	crumbs,
	title,
	subtitle,
	description,
	action,
	photo,
	aside,
}: PageHeaderProps) {
	return (
		<section className="bg-fundo-marca text-texto-inverso">
			<div
				className={`${container} pt-6 ${photo ? "grid gap-9 pb-16 lg:grid-cols-2 lg:items-center lg:pt-9" : aside ? "grid gap-9 pb-12 lg:grid-cols-[3fr_2fr] lg:items-center lg:pb-14" : "pb-12 lg:pb-14"}`}
			>
				<div>
					<nav aria-label="Você está em">
						<ol className="flex flex-wrap items-center gap-x-2 text-texto-pequeno-14">
							{crumbs.map((crumb, i) => (
								<li
									key={crumb.label}
									className="flex min-h-12 items-center gap-2"
								>
									{i > 0 && <span aria-hidden="true">/</span>}
									{crumb.link ? (
										<Link
											{...crumb.link}
											className="-mx-1 inline-flex min-h-12 items-center px-1 underline underline-offset-4"
										>
											{crumb.label}
										</Link>
									) : (
										<span aria-current="page" className="text-texto-destaque">
											{crumb.label}
										</span>
									)}
								</li>
							))}
						</ol>
					</nav>
					<h1
						className={`text-titulo-h2-40 ${photo ? "lg:text-titulo-hero-64" : "lg:text-titulo-h1-60"}`}
					>
						{title}
					</h1>
					{subtitle && (
						<p className="mt-2 font-titulo text-titulo-card-22 text-texto-atencao">
							{subtitle}
						</p>
					)}
					{description && (
						<p className="mt-4 max-w-2xl text-texto-lead-18">{description}</p>
					)}
					{action && <div className="mt-6 flex flex-wrap gap-3">{action}</div>}
				</div>
				{aside}
				{photo && (
					<div className="relative">
						{/* Decoration behind the photo: 46% x 52% of its size, like the Figma */}
						<span
							aria-hidden="true"
							className="absolute -right-3.5 -bottom-3.5 h-13/25 w-23/50 rounded-imagem bg-fundo-atencao"
						/>
						<img
							src={photo.src}
							alt={photo.alt}
							className="relative aspect-4/3 w-full rounded-imagem bg-fundo-imagem object-cover"
						/>
					</div>
				)}
			</div>
		</section>
	);
}
