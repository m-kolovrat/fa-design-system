import type { ComponentPropsWithRef } from "react";
import { OTPInput } from "input-otp";
import { HintText } from "./hint-text.js";
import { Label as LabelBase } from "./label.js";
type PinInputSize = "xxxs" | "xxs" | "xs" | "sm" | "md" | "lg";
type PinInputContextType = {
    size: PinInputSize;
    disabled: boolean;
    id: string;
    invalid: boolean;
};
export declare const usePinInputContext: () => PinInputContextType;
export interface PinInputProps extends ComponentPropsWithRef<"div"> {
    /** The digit box height: `xxxs` 36px, `xxs` 40, `xs` 44, `sm` 64, `md` 80, `lg` 96 */
    size?: PinInputSize;
    /** Disables every box (Figma's disabled tokens, not `opacity-50`) */
    isDisabled?: boolean;
    /** Shows the boxes in the error style and marks the input invalid */
    isInvalid?: boolean;
    /** @deprecated Use `isDisabled`. */
    disabled?: boolean;
    /** @deprecated Use `isInvalid`. */
    invalid?: boolean;
}
/** A code of a few digits in separate boxes (verification code, PIN), built from `PinInput.Group` and `PinInput.Slot`. */
declare const PinInput: {
    ({ className, size, isDisabled, isInvalid, disabled: disabledProp, invalid: invalidProp, ...props }: PinInputProps): import("react").JSX.Element;
    displayName: string;
    Slot: {
        ({ index, className, ...props }: ComponentPropsWithRef<"div"> & {
            /** The box's position, from 0 (required) */
            index: number;
        }): import("react").JSX.Element;
        displayName: string;
    };
    Label: {
        (props: ComponentPropsWithRef<typeof LabelBase>): import("react").JSX.Element;
        displayName: string;
    };
    Group: {
        ({ inputClassName, containerClassName, width, maxLength, "aria-label": ariaLabel, ...props }: PinInputGroupProps): import("react").JSX.Element;
        displayName: string;
    };
    Separator: {
        (props: ComponentPropsWithRef<"div">): import("react").JSX.Element;
        displayName: string;
    };
    Description: {
        (props: ComponentPropsWithRef<typeof HintText>): import("react").JSX.Element;
        displayName: string;
    };
};
/** `Omit` that keeps input-otp's `render` / `children` union intact. */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type OTPInputProps = ComponentPropsWithRef<typeof OTPInput>;
export type PinInputGroupProps = DistributiveOmit<OTPInputProps, "maxLength"> & {
    /**
     * The number of digits
     * @default 4
     */
    maxLength?: number;
    /** Allowed characters as a regex string, e.g. `REGEXP_ONLY_DIGITS` from `input-otp` */
    pattern?: OTPInputProps["pattern"];
    /** The code (controlled) */
    value?: OTPInputProps["value"];
    /** Called with the code as a string */
    onChange?: OTPInputProps["onChange"];
    /** Called when every box is filled */
    onComplete?: OTPInputProps["onComplete"];
    /** Focuses the first box on mount */
    autoFocus?: OTPInputProps["autoFocus"];
    /** `one-time-code` lets the browser fill a code from an SMS */
    autoComplete?: OTPInputProps["autoComplete"];
    /** The on-screen keyboard (`numeric`) */
    inputMode?: OTPInputProps["inputMode"];
    /** The hidden input's `size` attribute */
    width?: number;
    /** Classes on the hidden input */
    inputClassName?: string;
    /** The name when there is no `PinInput.Label`. Defaults to "Skriv inn koden" (`strings.pinInput`). */
    "aria-label"?: string;
};
export { PinInput };
