import { type SelectHTMLAttributes } from "react";
export interface NativeSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
    /** Label text above the select */
    label?: string;
    /** Helper text below the select */
    hint?: string;
    /** Classes on the `<select>` itself */
    selectClassName?: string;
    /** The options (required) */
    options: {
        label: string;
        value: string;
        disabled?: boolean;
    }[];
}
/** The browser's own `<select>`, styled like the other fields; also the addon inside an `InputGroup`. */
export declare const NativeSelect: ({ label, hint, options, className, selectClassName, ...props }: NativeSelectProps) => import("react").JSX.Element;
