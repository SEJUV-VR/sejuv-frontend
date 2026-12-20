import { Link } from "@tanstack/react-router";
import { container } from "@/helpers/layout";
import type { PageHeaderProps } from "@/types/components/section";

// Teal band that opens every inner page: breadcrumb, the h1 and a short text. It continues the
// header above it, so it has no top edge.
export function PageHeader({ crumbs, title, description }: PageHeaderProps) {
	return (
		<section className="bg-fundo-marca text-texto-inverso">
			<div className={`${container} pt-6 pb-12 lg:pb-14`}>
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
				<h1 className="text-titulo-h2-40 lg:text-titulo-h1-60">{title}</h1>
				{description && (
					<p className="mt-4 max-w-2xl text-texto-lead-18">{description}</p>
				)}
			</div>
		</section>
	);
}
