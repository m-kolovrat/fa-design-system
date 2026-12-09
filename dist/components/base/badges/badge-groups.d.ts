import type { FC, ReactNode } from "react";
import { type ButtonProps as AriaButtonProps } from "react-aria-components";
type Size = "md" | "lg";
type Color = "brand" | "warning" | "error" | "gray" | "success";
type Theme = "light" | "modern";
type Align = "leading" | "trailing";
export interface BadgeGroupProps {
    /** The message next to the addon */
    children?: string | ReactNode;
    /** The text of the small badge inside (the addon), e.g. "Nyhet" */
    addonText: string;
    /** The size variant */
    size?: Size;
    /**
     * The color, picked by meaning.
     * @default brand
     */
    color?: Color;
    /** `light` (tinted) or `modern` (white with a shadow) */
    theme?: Theme;
    /**
     * Alignment of the badge addon element: before (`leading`) or after (`trailing`) the message.
     */
    align?: Align;
    /** The icon after the message: a component or element */
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    /** Makes the whole group a link to this URL, with hover and focus states. */
    href?: string;
    /** Makes the whole group a button (when there is no `href`), with hover and focus states. */
    onPress?: AriaButtonProps["onPress"];
    /** Layout classes only */
    className?: string;
}
/** A message with a small badge (the addon) inside, for announcements ("Nyhet · Les om …"). A link with `href`, a button with `onPress`, otherwise static. */
export declare const BadgeGroup: ({ children, addonText, size, color, theme, align, className, iconTrailing: IconTrailing, href, onPress, }: BadgeGroupProps) => import("react").JSX.Element;
export {};
