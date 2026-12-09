import type { NavItemType } from "../config.js";
export interface SidebarNavigationSectionsSubheadingsProps {
    /** URL of the currently active item. */
    activeUrl?: string;
    /** List of items to display. */
    items: Array<{
        label: string;
        items: NavItemType[];
    }>;
}
/** Groups with a small uppercase heading each. */
export declare const SidebarNavigationSectionsSubheadings: ({ activeUrl, items }: SidebarNavigationSectionsSubheadingsProps) => import("react").JSX.Element;
