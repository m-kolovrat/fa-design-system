import type { FC, ReactNode } from "react";
export type NavItemType = {
    /** Label text for the nav item. */
    label: string;
    /** URL to navigate to when the nav item is clicked. */
    href?: string;
    /** Icon component to display. */
    icon?: FC<{
        className?: string;
    }>;
    /** Badge to display. */
    badge?: ReactNode;
    /** List of sub-items to display. */
    items?: {
        label: string;
        href: string;
        icon?: FC<{
            className?: string;
        }>;
        badge?: ReactNode;
    }[];
    /** Whether this nav item is a divider. */
    divider?: boolean;
};
export type NavItemDividerType = Omit<NavItemType, "icon" | "label" | "divider"> & {
    /** Label text for the divider. */
    label?: string;
    /** Whether this nav item is a divider. */
    divider: true;
};
/**
 * Spring for the expanding secondary sidebar, shared by `sidebar-slim` and
 * `sidebar-dual-tier` so the two cannot drift apart.
 */
export declare const SECONDARY_SIDEBAR_SPRING: {
    readonly type: "spring";
    readonly damping: 26;
    readonly stiffness: 220;
    readonly bounce: 0;
};
