import { type AvatarProps } from "./avatar.js";
export interface AvatarProfilePhotoProps extends AvatarProps {
    /**
     * The size variant: `sm` 72px, `md` 96, `lg` 160.
     * @default md
     */
    size?: "sm" | "md" | "lg";
}
/** The large photo in the header of a profile or journalist page. Uses `src`, `alt`, `initials`, `placeholderIcon`, `placeholder`, `status`, `verified` and `badge`; the other `Avatar` props have no effect. */
export declare const AvatarProfilePhoto: ({ size, src, alt, initials, placeholder, placeholderIcon: PlaceholderIcon, verified, badge, status, className, }: AvatarProfilePhotoProps) => import("react").JSX.Element;
