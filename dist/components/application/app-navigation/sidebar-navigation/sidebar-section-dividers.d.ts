import type { NavItemDividerType, NavItemType } from "../config.js";
export interface SidebarNavigationSectionDividersProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: (NavItemType | NavItemDividerType)[];
}
/** Flat list split by `{ divider: true }` entries. */
export declare const SidebarNavigationSectionDividers: ({ activeUrl, items }: SidebarNavigationSectionDividersProps) => import("react").JSX.Element;
