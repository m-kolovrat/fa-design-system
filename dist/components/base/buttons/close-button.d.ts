import { type ButtonProps as AriaButtonProps } from "react-aria-components";
export interface CloseButtonProps extends AriaButtonProps {
    /** `light` for light surfaces, `dark` for the button on a dark or image background */
    theme?: "light" | "dark";
    /** The size variant: `sm` 36px, `md` 40px, `lg` 44px */
    size?: "sm" | "md" | "lg";
    /**
     * The accessible name.
     * @default "Lukk" (`strings.close`)
     */
    label?: string;
    /**
     * The React Aria slot the button fills. Defaults to `"close"` so it
     * automatically closes a parent `Dialog`/`Modal` without an explicit handler.
     * Pass `null` to opt out (e.g. when used as a `SearchField` clear button it
     * is picked up regardless of slot).
     * @default "close"
     */
    slot?: string | null;
}
/** The X that closes a modal, alert, notification or panel. Closes a parent `Dialog` through its `close` slot. */
export declare const CloseButton: ({ label, className, size, theme, slot, ...otherProps }: CloseButtonProps) => import("react").JSX.Element;
