import type { AnchorHTMLAttributes } from "react";
/** Props of every app store badge (`GooglePlayButton`, `AppStoreButton`, `GalaxyStoreButton`, `AppGalleryButton`). */
export interface AppStoreButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    /** `md` 40px or `lg` 44px high */
    size?: "md" | "lg";
    /** The store page. Defaults to `"#"`, so always pass it */
    href?: string;
    /** The accessible name. Replaces the English default (e.g. "Download on the App Store") */
    "aria-label"?: string;
}
export declare const GooglePlayButton: ({ size, ...props }: AppStoreButtonProps) => import("react").JSX.Element;
export declare const GooglePlayWhiteButton: ({ size, ...props }: AppStoreButtonProps) => import("react").JSX.Element;
export declare const AppStoreButton: ({ size, ...props }: AppStoreButtonProps) => import("react").JSX.Element;
export declare const GalaxyStoreButton: ({ size, ...props }: AppStoreButtonProps) => import("react").JSX.Element;
export declare const AppGalleryButton: ({ size, ...props }: AppStoreButtonProps) => import("react").JSX.Element;
