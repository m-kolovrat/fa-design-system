import type { ReactNode, Ref } from "react";
import type { TextProps as AriaTextProps } from "react-aria-components";
export interface HintTextProps extends AriaTextProps {
    /** Indicates that the hint text is an error message. */
    isInvalid?: boolean;
    /** Ref to the text element */
    ref?: Ref<HTMLElement>;
    /** The text size: `sm` is Text xs (inside a field it always is) */
    size?: "sm" | "md";
    /** The hint text */
    children: ReactNode;
}
/** The text below a field; red when `isInvalid`. For composing a custom React Aria field. */
export declare const HintText: {
    ({ isInvalid, className, size, ...props }: HintTextProps): import("react").JSX.Element;
    displayName: string;
};
