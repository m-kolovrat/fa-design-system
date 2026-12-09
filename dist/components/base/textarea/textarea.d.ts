import type { ReactNode, Ref } from "react";
import React from "react";
import type { TextAreaProps as AriaTextAreaProps, TextFieldProps as AriaTextFieldProps } from "react-aria-components";
export interface TextAreaBaseProps extends AriaTextAreaProps {
    /** Ref to the `<textarea>` */
    ref?: Ref<HTMLTextAreaElement>;
}
/** The `<textarea>` alone, for composing a custom React Aria field. */
export declare const TextAreaBase: {
    ({ className, ...props }: TextAreaBaseProps): React.JSX.Element;
    displayName: string;
};
export interface TextAreaProps extends AriaTextFieldProps {
    /** Label text for the textarea */
    label?: string;
    /** Helper text displayed below the textarea */
    hint?: ReactNode;
    /** Tooltip message displayed after the label. */
    tooltip?: string;
    /** Classes on the `<textarea>` itself (e.g. `min-h-40`) */
    textAreaClassName?: TextAreaBaseProps["className"];
    /** Ref for the textarea wrapper */
    ref?: Ref<HTMLDivElement>;
    /** Ref for the textarea */
    textAreaRef?: TextAreaBaseProps["ref"];
    /** Whether to hide required indicator from label. */
    hideRequiredIndicator?: boolean;
    /** Placeholder text. */
    placeholder?: string;
    /** Visible height of textarea in rows . */
    rows?: number;
    /** Visible width of textarea in columns. */
    cols?: number;
    /** Whether a value is required: adds `*` to the label */
    isRequired?: AriaTextFieldProps["isRequired"];
    /** Whether the textarea is invalid: the `hint` turns red */
    isInvalid?: AriaTextFieldProps["isInvalid"];
    /** Whether the textarea is disabled */
    isDisabled?: AriaTextFieldProps["isDisabled"];
    /** Whether the text can be selected but not changed */
    isReadOnly?: AriaTextFieldProps["isReadOnly"];
    /** The value (controlled) */
    value?: AriaTextFieldProps["value"];
    /** The initial value (uncontrolled) */
    defaultValue?: AriaTextFieldProps["defaultValue"];
    /** Called with the new value as a string */
    onChange?: AriaTextFieldProps["onChange"];
    /** The form field name */
    name?: AriaTextFieldProps["name"];
    /** The longest allowed text */
    maxLength?: AriaTextFieldProps["maxLength"];
    /** Classes on the outer wrapper */
    className?: AriaTextFieldProps["className"];
}
/** A multi-line text field with label, hint and tooltip. */
export declare const TextArea: {
    ({ label, hint, tooltip, textAreaRef, hideRequiredIndicator, textAreaClassName, placeholder, className, rows, cols, ...props }: TextAreaProps): React.JSX.Element;
    displayName: string;
};
