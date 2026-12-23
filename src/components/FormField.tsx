import { type ElementType, useId } from "react";
import { Icon } from "@/components/Icon";
import type { FormFieldProps } from "@/types/components/form";

const controls = {
	input: "h-12",
	select: "h-12 appearance-none pr-11",
	textarea: "min-h-38 py-3",
};

export function FormField({
	label,
	id,
	required,
	as: tag = "input",
	className = "",
	...props
}: FormFieldProps) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	// Widened: the three tags share every prop used here, but not their event types.
	const Control = tag as ElementType;

	return (
		<div className="relative flex min-w-0 flex-col gap-2">
			<label
				htmlFor={inputId}
				className="text-texto-link-15 text-texto-principal"
			>
				{label}
				{required && <span aria-hidden="true"> *</span>}
			</label>
			<Control
				id={inputId}
				required={required}
				className={`${controls[tag]} rounded-campo border-2 border-borda-campo bg-fundo-superficie px-4 transition-colors text-texto-corpo-15 text-texto-principal placeholder:text-texto-secundario hover:border-borda-marca focus-visible:border-borda-marca ${className}`}
				{...props}
			/>
			{tag === "select" && (
				<Icon
					name="chevron-down"
					className="pointer-events-none absolute right-4 bottom-4 size-4 text-texto-principal"
				/>
			)}
		</div>
	);
}
