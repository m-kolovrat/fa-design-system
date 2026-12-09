import type { ReactNode } from "react";
export declare const styles: {
    common: {
        root: string;
    };
};
export interface CardFooterProps {
    /** The link's label (Figma: "See all"; any short text that says where it goes). */
    children: ReactNode;
    /** Where the link goes. Leave it out and pass `onPress` for an action instead. */
    href?: string;
    /** Called when the button is pressed, when there is no `href`. */
    onPress?: () => void;
    className?: string;
}
/** The footer of a card: a md Link gray button with a trailing chevron, under a divider. */
export declare const CardFooter: ({ children, href, onPress, className }: CardFooterProps) => import("react").JSX.Element;
