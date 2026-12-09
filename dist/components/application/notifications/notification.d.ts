import type { FC, ReactNode } from "react";
export type NotificationType = "brand" | "gray" | "error" | "warning" | "success" | "none" | "avatar" | "image" | "progress";
export interface NotificationProps {
    /**
     * Figma "Type": `brand` = Primary icon, `gray` = Gray icon, `error` / `warning` / `success` = colored icon,
     * `none` = No icon, `avatar`, `image`, `progress` = Progress indicator.
     * @default "brand"
     */
    type?: NotificationType;
    /** The message in one line (the bold text). */
    title: ReactNode;
    /** Figma "Supporting text". */
    description?: ReactNode;
    /** Figma "Actions": usually a `link-gray` and a `link-color` button, `size="sm"`. */
    actions?: ReactNode;
    /** Overrides the icon chosen by `type`. */
    icon?: FC<{
        className?: string;
    }>;
    /** Avatar image for `avatar`. */
    avatarSrc?: string;
    /** Shown next to the title for `avatar`, e.g. "2 mins ago". */
    meta?: ReactNode;
    /** Image for `image` (decorative, `alt=""`). */
    imageSrc?: string;
    /** 0–100, for `progress`. */
    progress?: number;
    /** Shows the close button (Figma "X close button") and is called when it's pressed. */
    onClose?: () => void;
    /**
     * The close button's accessible name.
     * @default "Lukk" (`strings.close`)
     */
    closeLabel?: string;
    /** Layout classes only. */
    className?: string;
}
/** A short message about something that just happened: inline, or as a toast through `notify()`. */
export declare const Notification: ({ type, title, description, actions, icon, avatarSrc, meta, imageSrc, progress, onClose, closeLabel, className, }: NotificationProps) => import("react").JSX.Element;
/** Mount once (e.g. in the app layout) to show notifications from `notify()`. */
export declare const NotificationToaster: () => import("react").JSX.Element;
/**
 * Shows a `Notification` as a toast. The close button dismisses it.
 * @returns the toast id, for `toast.dismiss(id)`.
 */
export declare const notify: (props: Omit<NotificationProps, "onClose">, options?: {
    duration?: number;
}) => string | number;
