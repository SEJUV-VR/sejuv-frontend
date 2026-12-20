import { type SelectHTMLAttributes, useState } from "react";
import { Icon } from "@/components/Icon";

interface SelectOption {
	value: string;
	label: string;
	// Color of the dot shown while this option is selected, e.g. "bg-fundo-acao".
	dotClassName?: string;
}

interface SelectProps
	extends Omit<
		SelectHTMLAttributes<HTMLSelectElement>,
		"children" | "value" | "defaultValue"
	> {
	options: SelectOption[];
	value?: string;
	defaultValue?: string;
}

// Native <select> underneath: keyboard and screen readers work for free.
export function Select({
	options,
	value,
	defaultValue,
	onChange,
	className = "",
	...props
}: SelectProps) {
	const [selected, setSelected] = useState(defaultValue ?? options[0]?.value);
	const current = options.find(
		(option) => option.value === (value ?? selected),
	);

	return (
		<div
			className={`relative inline-flex h-12 items-center rounded-pilula border-2 border-borda-marca bg-fundo-superficie transition-colors hover:bg-fundo-pagina has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-borda-foco ${className}`}
		>
			<span
				aria-hidden="true"
				className={`pointer-events-none absolute left-4 size-2.5 rounded-full ${current?.dotClassName ?? "bg-fundo-marca"}`}
			/>
			<select
				value={value}
				defaultValue={defaultValue}
				onChange={(event) => {
					setSelected(event.target.value);
					onChange?.(event);
				}}
				className="h-full w-full appearance-none rounded-pilula bg-transparent pr-11 pl-9 text-texto-link-15 text-texto-principal focus-visible:outline-hidden"
				{...props}
			>
				{options.map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
			<Icon
				name="chevron-down"
				className="pointer-events-none absolute right-4 size-4 text-texto-principal"
			/>
		</div>
	);
}
