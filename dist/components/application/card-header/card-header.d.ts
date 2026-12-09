import type { ReactNode } from "react";
export declare const styles: {
    common: {
        root: string;
        divider: string;
        text: string;
        titleRow: string;
        title: string;
        description: string;
        actions: string;
    };
};
export interface CardHeaderProps {
    /** The card's title (Figma "Title"). */
    title: ReactNode;
    /** Shown next to the title (Figma "Badge"). A string renders a small gray modern `Badge`; pass an element for anything else. */
    badge?: ReactNode;
    /** One line under the title (Figma "Supporting text"), cut off with an ellipsis when it doesn't fit. */
    description?: ReactNode;
    /** Up to three actions on the right (Figma "Action 1–3"): sm icon-only `Button`s, or a labelled sm `Button` or `Dropdown`. */
    actions?: ReactNode;
    /**
     * A `border-secondary` line under the header (Figma "Divider").
     * @default true
     */
    divider?: boolean;
    /**
     * The heading level of the title.
     * @default 2
     */
    headingLevel?: 2 | 3;
    /** The title's id, for `aria-labelledby` on the card. */
    titleId?: string;
    className?: string;
}
/** The header of a card: title with an optional badge and supporting text, and up to three actions on the right. */
export declare const CardHeader: ({ title, badge, description, actions, divider, headingLevel, titleId, className }: CardHeaderProps) => import("react").JSX.Element;
