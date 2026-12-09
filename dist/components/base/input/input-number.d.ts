import { type ReactNode, type Ref } from "react";
import { type DateFieldProps as AriaDateFieldProps, type NumberFieldProps as AriaNumberFieldProps, type DateValue } from "react-aria-components";
export interface InputNumberBaseProps extends AriaNumberFieldProps {
    /** Placeholder text. */
    placeholder?: string;
    /** Class name for the input. */
    inputClassName?: string;
    /** Class name for the input wrapper. */
    wrapperClassName?: string;
    /** Ref to the input. */
    ref?: Ref<HTMLInputElement>;
    /** Ref to the box around the input. */
    groupRef?: Ref<HTMLDivElement>;
    /** Where the steppers sit: `vertical` (chevrons on the right) or `horizontal` (− and + on each side). */
    orientation?: "horizontal" | "vertical";
}
export declare const InputNumberBase: ({ ref, groupRef, isInvalid, isDisabled, placeholder, wrapperClassName, inputClassName, orientation, isRequired: _isRequired, ...inputProps }: Omit<InputNumberBaseProps, "label" | "hint">) => import("react").JSX.Element;
export interface InputNumberProps extends InputNumberBaseProps, Pick<AriaDateFieldProps<DateValue>, "granularity"> {
    /** Label text for the input */
    label?: string;
    /** Helper text displayed below the input */
    hint?: ReactNode;
    /** Whether to hide required indicator from label */
    hideRequiredIndicator?: boolean;
    /** Has no effect on a number field */
    granularity?: AriaDateFieldProps<DateValue>["granularity"];
    /** The number (controlled) */
    value?: AriaNumberFieldProps["value"];
    /** The initial number (uncontrolled) */
    defaultValue?: AriaNumberFieldProps["defaultValue"];
    /** Called with the new number */
    onChange?: AriaNumberFieldProps["onChange"];
    /** The smallest allowed value; steppers and arrow keys respect it */
    minValue?: AriaNumberFieldProps["minValue"];
    /** The largest allowed value */
    maxValue?: AriaNumberFieldProps["maxValue"];
    /** The amount the steppers and arrow keys change the value by */
    step?: AriaNumberFieldProps["step"];
    /** `Intl.NumberFormatOptions`: `{ style: "currency", currency: "NOK" }`, `{ style: "percent" }` */
    formatOptions?: AriaNumberFieldProps["formatOptions"];
    /** Whether the field is required: adds `*` to the label */
    isRequired?: AriaNumberFieldProps["isRequired"];
    /** Whether the field is invalid */
    isInvalid?: AriaNumberFieldProps["isInvalid"];
    /** Whether the field is disabled */
    isDisabled?: AriaNumberFieldProps["isDisabled"];
}
/** A number with stepper buttons and locale formatting; React Aria `NumberField`. */
export declare const InputNumber: ({ placeholder, label, hint, hideRequiredIndicator, className, ref, groupRef, inputClassName, wrapperClassName, orientation, ...props }: InputNumberProps) => import("react").JSX.Element;
