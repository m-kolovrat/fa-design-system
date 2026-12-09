import { type ComponentType, type HTMLAttributes, type ReactNode, type Ref } from "react";
import type { DateInputProps as AriaDateInputProps } from "react-aria-components";
import { type DateFieldProps as AriaDateFieldProps, type DateValue } from "react-aria-components";
export interface InputDateBaseProps extends Omit<AriaDateInputProps, "children"> {
    /** Tooltip message on hover. */
    tooltip?: string;
    /** Placeholder text. */
    placeholder?: string;
    /** Class name for the icon. */
    iconClassName?: string;
    /** Class name for the input wrapper. */
    wrapperClassName?: string;
    /** Class name for the tooltip. */
    tooltipClassName?: string;
    /** Keyboard shortcut to display. */
    shortcut?: string | boolean;
    /** Ref to the input. */
    ref?: Ref<HTMLInputElement>;
    /** Ref to the box around the input. */
    groupRef?: Ref<HTMLDivElement>;
    /** Icon component to display on the left side of the input. */
    icon?: ComponentType<HTMLAttributes<HTMLOrSVGElement>>;
    isInvalid?: boolean;
    isDisabled?: boolean;
}
export declare const InputDateBase: ({ tooltip, shortcut, groupRef, isInvalid, isDisabled, icon: Icon, wrapperClassName, tooltipClassName, iconClassName, ...inputProps }: Omit<InputDateBaseProps, "label" | "hint">) => import("react").JSX.Element;
type AriaDateProps = AriaDateFieldProps<DateValue>;
export interface InputDateProps extends AriaDateFieldProps<DateValue>, Pick<InputDateBaseProps, "ref" | "placeholder" | "icon" | "shortcut" | "tooltip" | "groupRef" | "iconClassName" | "wrapperClassName" | "tooltipClassName"> {
    /** Label text for the input */
    label?: string;
    /** Helper text displayed below the input */
    hint?: ReactNode;
    /** Whether to hide required indicator from label */
    hideRequiredIndicator?: boolean;
    /** Class name for the input. */
    inputClassName?: string;
    /** The date (controlled): a `DateValue` such as `parseDate("2026-10-23")`, never a `Date` */
    value?: AriaDateProps["value"];
    /** The initial date (uncontrolled) */
    defaultValue?: AriaDateProps["defaultValue"];
    /** Called with the new `DateValue` (or `null`) */
    onChange?: AriaDateProps["onChange"];
    /** The earliest allowed date */
    minValue?: AriaDateProps["minValue"];
    /** The latest allowed date */
    maxValue?: AriaDateProps["maxValue"];
    /** The smallest unit shown (`day`, `hour`, `minute`, `second`) */
    granularity?: AriaDateProps["granularity"];
    /** Whether the field is required: adds `*` to the label */
    isRequired?: AriaDateProps["isRequired"];
    /** Whether the field is invalid */
    isInvalid?: AriaDateProps["isInvalid"];
    /** Whether the field is disabled */
    isDisabled?: AriaDateProps["isDisabled"];
}
/** A typed date in segments (dd.mm.åååå with a Norwegian locale); React Aria `DateField`. */
export declare const InputDate: ({ placeholder, icon: Icon, label, hint, shortcut, hideRequiredIndicator, className, ref, groupRef, tooltip, iconClassName, inputClassName, wrapperClassName, tooltipClassName, ...props }: InputDateProps) => import("react").JSX.Element;
export {};
