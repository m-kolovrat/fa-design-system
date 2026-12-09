import type { FC, ReactNode } from "react";
import type { BreadcrumbsProps as AriaBreadcrumbsProps, LinkProps as AriaLinkProps } from "react-aria-components";
import { type Strings } from "../../../utils/strings.js";
type BreadcrumbType = "text" | "text-line" | "button";
type BreadcrumbDivider = "chevron" | "slash";
export declare const styles: {
    common: {
        list: string;
        item: string;
        link: string;
    };
    types: {
        text: {
            root: string;
            list: string;
            item: string;
            shape: string;
            link: string;
            current: string;
        };
        "text-line": {
            root: string;
            list: string;
            item: string;
            shape: string;
            link: string;
            current: string;
        };
        button: {
            root: string;
            list: string;
            item: string;
            shape: string;
            link: string;
            current: string;
        };
    };
    iconOnly: {
        text: string;
        "text-line": string;
        button: string;
    };
    dividers: {
        chevron: string;
        slash: string;
    };
};
export interface BreadcrumbItemProps extends Omit<AriaLinkProps, "children" | "className"> {
    /** Leading icon. An item with an icon and no children renders icon-only — pass `aria-label`. */
    icon?: FC<{
        className?: string;
    }> | ReactNode;
    /** The label. Leave it out (with an `icon` and an `aria-label`) for an icon-only item. */
    children?: ReactNode;
    /** Layout classes only. */
    className?: string;
}
/** One link in the trail (`Breadcrumbs.Item`). The last item is the current page. */
declare const BreadcrumbItem: ({ icon: Icon, children, className, ...props }: BreadcrumbItemProps) => import("react").JSX.Element;
export interface BreadcrumbsProps extends Omit<AriaBreadcrumbsProps<object>, "children" | "items" | "className"> {
    /** Visual style. `text-line` adds top and bottom borders. */
    type?: BreadcrumbType;
    /** Separator between items. */
    divider?: BreadcrumbDivider;
    /**
     * Collapse the middle items into "..." once there are more than this many.
     * The first `maxVisibleItems - 1` items and the current (last) item stay visible.
     */
    maxVisibleItems?: number;
    /** The `Breadcrumbs.Item`s, first to current. The last item is the current page. */
    children: ReactNode;
    /** Classes on the wrapping `nav` (layout). */
    className?: string;
    /** Overrides the built-in Norwegian texts (`strings.breadcrumbs` in `utils/strings`): the `nav` name and the "…" button. */
    labels?: Partial<Strings["breadcrumbs"]>;
}
/** A trail of links from the home page to the current page. */
declare const BreadcrumbsRoot: ({ type, divider, maxVisibleItems, children, className, labels: labelsProp, ...props }: BreadcrumbsProps) => import("react").JSX.Element;
export declare const Breadcrumbs: typeof BreadcrumbsRoot & {
    Item: typeof BreadcrumbItem;
};
export {};
