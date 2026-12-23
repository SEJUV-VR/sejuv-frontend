import type {
	InputHTMLAttributes,
	ReactNode,
	SelectHTMLAttributes,
} from "react";

export interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
	// Always visible above the field: a placeholder is never the label.
	label: ReactNode;
	// "select" takes its <option>s as children. For a filter use the Select component.
	as?: "input" | "select" | "textarea";
}

export interface SelectOption {
	value: string;
	label: string;
	// Color of the dot shown while this option is selected, e.g. "bg-fundo-acao".
	dotClassName?: string;
}

export interface SelectProps
	extends Omit<
		SelectHTMLAttributes<HTMLSelectElement>,
		"children" | "value" | "defaultValue"
	> {
	options: SelectOption[];
	value?: string;
	defaultValue?: string;
}
