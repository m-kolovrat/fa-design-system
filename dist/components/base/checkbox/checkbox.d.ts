import type { ReactNode, Ref } from "react";
import { type CheckboxProps as AriaCheckboxProps } from "react-aria-components";
export interface CheckboxBaseProps {
    /** Layout classes only */
    className?: string;
    /** Draws the focus ring (pass the parent's focus-visible state) */
    isFocusVisible?: boolean;
    /** Draws the check */
    isSelected?: boolean;
    /** Draws the disabled look */
    isDisabled?: boolean;
    /** Draws the dash */
    isIndeterminate?: boolean;
    /** Draws the error ring on an unchecked box */
    isInvalid?: boolean;
}
/** The visual box only, for use inside other components (menus, cards); never a form control on its own. */
export declare const CheckboxBase: {
    ({ className, isSelected, isDisabled, isIndeterminate, isInvalid, isFocusVisible }: CheckboxBaseProps): import("react").JSX.Element;
    displayName: string;
};
export interface CheckboxProps extends AriaCheckboxProps {
    /** Ref to the `<label>` that wraps the box and its text */
    ref?: Ref<HTMLLabelElement>;
    /** The label next to the box. Without it, pass an `aria-label` */
    label?: ReactNode;
    /** One line of explanation below the label */
    hint?: ReactNode;
    /** Whether it is checked (controlled) */
    isSelected?: AriaCheckboxProps["isSelected"];
    /** Whether it is checked at first (uncontrolled) */
    defaultSelected?: AriaCheckboxProps["defaultSelected"];
    /** Called with the new checked state */
    onChange?: AriaCheckboxProps["onChange"];
    /** Shows a dash: for a parent whose children are partly selected */
    isIndeterminate?: AriaCheckboxProps["isIndeterminate"];
    /** Disables the checkbox (Figma's disabled tokens) */
    isDisabled?: AriaCheckboxProps["isDisabled"];
    /** Marks it required for form validation */
    isRequired?: AriaCheckboxProps["isRequired"];
    /** Marks it invalid: an error ring on the unchecked box and a red `hint`. Say why in the `hint` */
    isInvalid?: AriaCheckboxProps["isInvalid"];
    /** Shows the state but can't be changed */
    isReadOnly?: AriaCheckboxProps["isReadOnly"];
    /** The form field name */
    name?: AriaCheckboxProps["name"];
    /** The value sent with the form when checked */
    value?: AriaCheckboxProps["value"];
}
/** A box the person checks to turn one option on or off, with an optional label and hint. */
export declare const Checkbox: {
    ({ label, hint, className, ...ariaCheckboxProps }: CheckboxProps): import("react").JSX.Element;
    displayName: string;
};
