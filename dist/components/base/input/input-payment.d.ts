import type { InputProps } from "./input.js";
/**
 * Format the card number in groups of 4 digits (i.e. 1234 5678 9012 3456).
 */
export declare const formatCardNumber: (number: string) => string;
export interface PaymentInputProps extends InputProps {
    /** Called with the card number as digits only; the spaces are display formatting */
    onChange?: InputProps["onChange"];
    /**
     * The longest value including the spaces
     * @default 19
     */
    maxLength?: InputProps["maxLength"];
}
/** A card number field, grouped in fours, with the card brand icon detected. Takes `Input` props. */
export declare const PaymentInput: {
    ({ onChange, value, defaultValue, maxLength, placeholder, label, hint, shortcut, hideRequiredIndicator, className, ref, groupRef, tooltip, iconClassName, inputClassName, wrapperClassName, tooltipClassName, type, ...props }: PaymentInputProps): import("react").JSX.Element;
    displayName: string;
};
