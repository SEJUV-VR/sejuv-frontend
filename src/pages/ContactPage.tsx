import { useState } from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import { InfoRowCard } from "@/components/InfoRowCard";
import { LinkCard } from "@/components/LinkCard";
import { PageHeader } from "@/components/PageHeader";
import { staticCardClass } from "@/helpers/card";
import { container } from "@/helpers/layout";
import { showCityMap } from "@/helpers/map";

// shortcut: the texts in [ ] are placeholders from the Figma (also the [PRAZO DE RESPOSTA] of the form), replace with the real SEJUV data before launch
const channels = [
	{
		title: "Endereço",
		text: "Av. Paulo de Frontin, 457 – 1º andar, Sala 102 – Aterrado, Volta Redonda – RJ, 27215-140",
		icon: "location",
		theme: "sport",
	},
	{
		title: "Horário de atendimento",
		text: "[HORÁRIO DE ATENDIMENTO]",
		icon: "clock",
		theme: "education",
	},
	{
		title: "Telefone e WhatsApp",
		text: "[TELEFONE]",
		icon: "phone",
		theme: "culture",
	},
	{ title: "E-mail", text: "[E-MAIL]", icon: "email", theme: "teal" },
] as const;

// The Figma only draws the closed field: these subjects are ours, confirm them with the SEJUV.
const subjects = [
	"Dúvida",
	"Sugestão",
	"Pedido de ajuda",
	"Problema de acessibilidade no site",
	"Outro assunto",
];

function ContactForm() {
	const [submitted, setSubmitted] = useState(false);

	return (
		<section className={`${staticCardClass} p-8.5`}>
			<h2 className="text-titulo-h3-30 text-texto-principal">
				Envie uma mensagem
			</h2>
			<p className="mt-1 text-texto-corpo-15 text-texto-secundario">
				Campos com * são obrigatórios. Respondemos em até [PRAZO DE RESPOSTA].
			</p>
			{/* shortcut: sends nothing, only says so and keeps what was typed; call the service here when sejuv-backend has the endpoint */}
			<form
				className="mt-6 flex flex-col gap-5"
				onSubmit={(event) => {
					event.preventDefault();
					setSubmitted(true);
				}}
			>
				<FormField label="Nome completo" required autoComplete="name" />
				<div className="grid gap-5 sm:grid-cols-2">
					<FormField
						label="E-mail"
						required
						type="email"
						autoComplete="email"
					/>
					<FormField
						label={
							<>
								Telefone{" "}
								<span className="font-normal text-texto-secundario">
									(opcional)
								</span>
							</>
						}
						type="tel"
						autoComplete="tel"
					/>
				</div>
				<FormField label="Assunto" required as="select">
					<option value="">Escolha um assunto</option>
					{subjects.map((subject) => (
						<option key={subject}>{subject}</option>
					))}
				</FormField>
				<FormField label="Mensagem" required as="textarea" />
				<label className="flex items-start gap-3 text-texto-corpo-15">
					<input
						type="checkbox"
						required
						className="size-5.5 shrink-0 accent-fundo-marca"
					/>
					Concordo com o uso dos meus dados para receber uma resposta, conforme
					a LGPD.
				</label>
				<div>
					<Button type="submit" icon="send">
						Enviar mensagem
					</Button>
					<p aria-live="polite" className="text-texto-corpo-15">
						{submitted && (
							<span className="mt-4 block">
								O envio pelo site ainda não está disponível e a sua mensagem não
								foi enviada. Por enquanto, use um dos canais de atendimento
								desta página.
							</span>
						)}
					</p>
				</div>
			</form>
		</section>
	);
}

export function ContactPage() {
	return (
		<>
			<PageHeader
				crumbs={[{ label: "Início", link: { to: "/" } }, { label: "Contato" }]}
				title={
					<>
						Fale com a <span className="text-texto-destaque">SEJUV</span>
					</>
				}
				description="Tire dúvidas, envie sugestões ou peça ajuda. A gente responde."
			/>

			<div
				className={`${container} grid gap-7 py-12 md:pt-16 md:pb-22 lg:grid-cols-[5fr_7fr]`}
			>
				<section className="flex flex-col gap-4">
					<h2 className="text-titulo-h3-30 text-texto-principal">
						Canais de atendimento
					</h2>
					{channels.map(({ title, text, icon, theme }) => (
						<InfoRowCard
							key={title}
							icon={icon}
							title={title}
							size="sm"
							theme={theme}
						>
							{text}
						</InfoRowCard>
					))}
					<section
						ref={showCityMap}
						aria-label="Mapa com a localização da SEJUV"
						className="isolate min-h-78 flex-1 rounded-card"
					/>
				</section>
				<ContactForm />
			</div>

			<section className="bg-fundo-destaque py-12 md:py-16">
				<div className={container}>
					<h2 className="text-titulo-h3-30 text-texto-principal">
						Talvez você encontre a resposta aqui
					</h2>
					<div className="mt-5 grid gap-3.5 md:grid-cols-3">
						<LinkCard link={{ to: "/projetos" }}>
							Como me inscrever em um projeto
						</LinkCard>
						<LinkCard link={{ to: "/agenda" }}>Próximos eventos</LinkCard>
						<LinkCard link={{ to: "/conjuvevr" }}>
							Participar do ConjuveVR
						</LinkCard>
					</div>
				</div>
			</section>
		</>
	);
}
