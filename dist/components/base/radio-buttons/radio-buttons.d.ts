import type { ReactNode, Ref } from "react";
import { type RadioGroupProps as AriaRadioGroupProps, type RadioProps as AriaRadioProps } from "react-aria-components";
export interface RadioButtonBaseProps {
    /** Layout classes only */
    className?: string;
    /** Draws the focus ring (pass the parent's state) */
    isFocusVisible?: boolean;
    /** Draws the dot */
    isSelected?: boolean;
    /** Draws the disabled look */
    isDisabled?: boolean;
}
/** The visual circle only, for use inside other components (menus, cards); not a control on its own. */
export declare const RadioButtonBase: {
    ({ className, isFocusVisible, isSelected, isDisabled }: RadioButtonBaseProps): import("react").JSX.Element;
    displayName: string;
};
export interface RadioButtonProps extends AriaRadioProps {
    /** The option's label */
    label?: ReactNode;
    /** One line of explanation below the label */
    hint?: ReactNode;
    /** Ref to the `<label>` */
    ref?: Ref<HTMLLabelElement>;
    /** The value the group reports when this option is chosen (required) */
    value: AriaRadioProps["value"];
    /** Disables this option (Figma's disabled tokens) */
    isDisabled?: AriaRadioProps["isDisabled"];
}
/** One option in a `RadioGroup`, with a label and hint. */
export declare const RadioButton: {
    ({ label, hint, className, ...ariaRadioProps }: RadioButtonProps): import("react").JSX.Element;
    displayName: string;
};
export interface RadioGroupProps extends AriaRadioGroupProps {
    /** The `RadioButton`s */
    children: ReactNode;
    /** Layout classes; the options stack with `gap-4` */
    className?: string;
    /** The chosen value (controlled) */
    value?: AriaRadioGroupProps["value"];
    /** The initially chosen value (uncontrolled) */
    defaultValue?: AriaRadioGroupProps["defaultValue"];
    /** Called with the chosen value */
    onChange?: AriaRadioGroupProps["onChange"];
    /** The form field name */
    name?: AriaRadioGroupProps["name"];
    /** Disables every option */
    isDisabled?: AriaRadioGroupProps["isDisabled"];
    /** Marks the choice required for form validation */
    isRequired?: AriaRadioGroupProps["isRequired"];
    /** Marks the group invalid */
    isInvalid?: AriaRadioGroupProps["isInvalid"];
    /** Changes only the arrow-key direction; the options always stack vertically */
    orientation?: AriaRadioGroupProps["orientation"];
}
/** A set of `RadioButton`s of which one can be chosen. Name it with `aria-label` or a visible heading. */
export declare const RadioGroup: {
    ({ children, className, ...props }: RadioGroupProps): import("react").JSX.Element;
    displayName: string;
};
