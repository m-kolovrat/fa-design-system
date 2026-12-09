import type { ButtonProps as AriaButtonProps } from "react-aria-components";
export interface AvatarAddButtonProps extends AriaButtonProps {
    /** The size variant (required), matching the avatars next to it */
    size: "xs" | "sm" | "md";
    /**
     * The tooltip and accessible name.
     * @default "Legg til bruker" (`strings.addUser`)
     */
    title?: string;
    className?: string;
}
/** The "+" button at the end of a row of avatars, with a tooltip. */
export declare const AvatarAddButton: ({ size, className, title, ...props }: AvatarAddButtonProps) => import("react").JSX.Element;
