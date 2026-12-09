import type { FC, ReactNode } from "react";
export type AlertColor = "gray" | "brand" | "error" | "warning" | "success";
export interface AlertProps {
    /** The color, picked by meaning (`error`, `warning`, `success`, `brand` news, `gray` neutral). Only changes the icon. */
    color?: AlertColor;
    /** Figma "Size". `floating` is a card; `full-width` is a banner with a bottom border, inside `max-w-container`. */
    variant?: "floating" | "full-width";
    /** The whole point in one sentence (the bold line). */
    title: ReactNode;
    /** Figma "Supporting text": details or the next step. */
    description?: ReactNode;
    /** Figma "Actions". Floating uses `link-gray` + `link-color` buttons (`size="sm"`); full-width uses `secondary` + `primary` (`size="md"`). */
    actions?: ReactNode;
    /** Overrides the icon chosen by `color`. */
    icon?: FC<{
        className?: string;
    }>;
    /** Shows the close button (Figma "X close button") and is called when it's pressed. */
    onClose?: () => void;
    /**
     * The close button's accessible name.
     * @default "Lukk" (`strings.close`)
     */
    closeLabel?: string;
    /**
     * How it's announced: `alert` interrupts (assertive), `status` waits for a pause (polite).
     * @default "alert" for `error` and `warning`, "status" otherwise
     */
    role?: "alert" | "status";
    /** Layout classes only (`mb-6`); never a fill. */
    className?: string;
}
/** An in-page message: a card (`floating`) or a banner across the top of the page (`full-width`). */
export declare const Alert: ({ color, variant, title, description, actions, icon, onClose, closeLabel, role, className, }: AlertProps) => import("react").JSX.Element;
