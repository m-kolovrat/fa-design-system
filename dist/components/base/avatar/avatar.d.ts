import { type FC, type ReactNode } from "react";
export interface AvatarProps {
    /** The size variant: `xs` 24px, `sm` 32, `md` 40, `lg` 48, `xl` 56, `2xl` 64 */
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
    /** Layout classes only (margins, the `-space-x-*` overlap); never size or fill */
    className?: string;
    /**
     * The class name for the main child of the avatar.
     */
    contentClassName?: string;
    /** The image URL. Pass `initials` too: they show when the image is missing or fails */
    src?: string | null;
    /** The person's name, or `""` when the name is printed next to the avatar */
    alt?: string;
    /**
     * Display an inner contrast border around the avatar image.
     * @default true
     */
    contrastBorder?: boolean;
    /**
     * Whether the avatar should be rounded.
     * @default true
     */
    rounded?: boolean;
    /**
     * Display an outer border around the avatar.
     */
    border?: boolean;
    /**
     * Display a badge (i.e. company logo).
     */
    badge?: ReactNode;
    /**
     * Display a status indicator.
     */
    status?: "online" | "offline";
    /**
     * Display a verified tick icon.
     *
     * @default false
     */
    verified?: boolean;
    /**
     * Display a count badge: a small red notification bubble, not a "+N" overflow.
     */
    count?: number;
    /**
     * The initials of the user to display if no image is available.
     */
    initials?: string;
    /**
     * An icon to display if no image is available.
     */
    placeholderIcon?: FC<{
        className?: string;
    }>;
    /**
     * A placeholder to display if no image is available.
     */
    placeholder?: ReactNode;
    /**
     * Whether the avatar should show a focus ring when the parent group is in focus.
     * For example, when the avatar is wrapped inside a link.
     *
     * @default false
     */
    focusable?: boolean;
}
/** A person's or company's picture, with initials or an icon when there is no image. */
export declare const Avatar: ({ size, src, alt, initials, placeholder, placeholderIcon: PlaceholderIcon, border, contrastBorder, badge, status, verified, count, focusable, rounded, className, contentClassName, }: AvatarProps) => import("react").JSX.Element;
