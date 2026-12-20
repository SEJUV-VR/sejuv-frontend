import { type InputHTMLAttributes, useId } from "react";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
	// Always visible above the field: a placeholder is never the label.
	label: string;
}

export function FormField({
	label,
	id,
	required,
	className = "",
	...props
}: FormFieldProps) {
	const generatedId = useId();
	const inputId = id ?? generatedId;

	return (
		<div className="flex flex-col gap-2">
			<label
				htmlFor={inputId}
				className="text-texto-link-15 text-texto-principal"
			>
				{label}
				{required && <span aria-hidden="true"> *</span>}
			</label>
			<input
				id={inputId}
				required={required}
				className={`h-12 rounded-campo border-2 border-borda-campo bg-fundo-superficie px-4 transition-colors text-texto-corpo-15 text-texto-principal placeholder:text-texto-secundario hover:border-borda-marca focus-visible:border-borda-marca ${className}`}
				{...props}
			/>
		</div>
	);
}
