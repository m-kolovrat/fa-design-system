import { type ComponentType, type HTMLAttributes, type ReactNode, type Ref } from "react";
import type { InputProps as AriaInputProps, TextFieldProps as AriaTextFieldProps } from "react-aria-components";
export interface InputBaseProps extends Omit<AriaInputProps, "size"> {
    /** Tooltip message on hover. */
    tooltip?: string;
    /** Whether the input is invalid. */
    isInvalid?: boolean;
    /** Whether the input is disabled. */
    isDisabled?: boolean;
    /** Whether the input is required. */
    isRequired?: boolean;
    /** Placeholder text. */
    placeholder?: string;
    /** Class name for the icon. */
    iconClassName?: string;
    /** Class name for the input. */
    inputClassName?: string;
    /** Class name for the input wrapper. */
    wrapperClassName?: string;
    /** Class name for the tooltip. */
    tooltipClassName?: string;
    /** Keyboard shortcut to display; `true` shows "⌘K". */
    shortcut?: string | boolean;
    /** Ref to the `<input>`. */
    ref?: Ref<HTMLInputElement>;
    /** Ref to the box around the input. */
    groupRef?: Ref<HTMLDivElement>;
    /** Icon component to display on the left side of the input. */
    icon?: ComponentType<HTMLAttributes<HTMLOrSVGElement>>;
}
/** The input box alone (no label or hint), for composing a custom React Aria field or an `InputGroup`. */
export declare const InputBase: {
    ({ ref, tooltip, shortcut, groupRef, isInvalid, isDisabled, isRequired, icon: Icon, placeholder, wrapperClassName, tooltipClassName, inputClassName, iconClassName, type, ...inputProps }: InputBaseProps): import("react").JSX.Element;
    displayName: string;
};
interface TextFieldContextProps extends Partial<Pick<InputBaseProps, "wrapperClassName" | "inputClassName" | "iconClassName" | "tooltipClassName">> {
}
export interface TextFieldProps extends AriaTextFieldProps, TextFieldContextProps {
}
export declare const TextField: {
    ({ className, inputClassName, wrapperClassName, iconClassName, tooltipClassName, ...props }: TextFieldProps): import("react").JSX.Element;
    displayName: string;
};
export interface InputProps extends AriaTextFieldProps, Pick<InputBaseProps, "ref" | "placeholder" | "icon" | "shortcut" | "tooltip" | "groupRef" | "wrapperClassName" | "inputClassName" | "iconClassName" | "tooltipClassName"> {
    /** Label text for the input */
    label?: string;
    /** Helper text displayed below the input */
    hint?: ReactNode;
    /** Whether to hide required indicator from label */
    hideRequiredIndicator?: boolean;
    /** Whether the input is required: adds `*` to the label */
    isRequired?: AriaTextFieldProps["isRequired"];
    /** Whether the input is invalid: red border, and the `hint` turns red */
    isInvalid?: AriaTextFieldProps["isInvalid"];
    /** Whether the input is disabled (Figma's disabled tokens) */
    isDisabled?: AriaTextFieldProps["isDisabled"];
    /** Whether the value can be selected but not changed */
    isReadOnly?: AriaTextFieldProps["isReadOnly"];
    /**
     * The input type (`email`, `password`, `search`, …)
     * @default text
     */
    type?: AriaTextFieldProps["type"];
    /** The value (controlled) */
    value?: AriaTextFieldProps["value"];
    /** The initial value (uncontrolled) */
    defaultValue?: AriaTextFieldProps["defaultValue"];
    /** Called with the new value as a string */
    onChange?: AriaTextFieldProps["onChange"];
    /** The form field name */
    name?: AriaTextFieldProps["name"];
    /** Classes on the outer wrapper: width, grid placement */
    className?: AriaTextFieldProps["className"];
}
/** A single-line text field with label, hint, optional leading icon, tooltip and shortcut. */
export declare const Input: {
    ({ placeholder, icon: Icon, label, hint, shortcut, hideRequiredIndicator, className, ref, groupRef, tooltip, iconClassName, inputClassName, wrapperClassName, tooltipClassName, type, ...props }: InputProps): import("react").JSX.Element;
    displayName: string;
};
export {};
