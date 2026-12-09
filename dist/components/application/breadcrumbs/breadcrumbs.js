"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Children, createContext, isValidElement, useContext, useState } from "react";
import { ChevronRight, Slash } from "fa-icons";
import { Breadcrumb as AriaBreadcrumb, Breadcrumbs as AriaBreadcrumbs, Button as AriaButton, Link as AriaLink } from "react-aria-components";
import { cx, sortCx } from "../../../utils/cx.js";
import { isReactComponent } from "../../../utils/is-react-component.js";
import { strings } from "../../../utils/strings.js";
const BreadcrumbsContext = createContext({ type: "text", divider: "chevron" });
export const styles = sortCx({
    common: {
        list: "flex flex-wrap items-center",
        item: "flex items-center",
        link: "flex cursor-pointer items-center justify-center text-sm font-semibold whitespace-nowrap text-quaternary outline-focus-ring transition focus-visible:outline-2 focus-visible:outline-offset-2 *:data-icon:size-5 *:data-icon:text-fg-quaternary *:data-icon:transition",
    },
    types: {
        text: {
            root: "",
            list: "gap-1.5 md:gap-2",
            item: "gap-1.5 md:gap-2",
            shape: "rounded-xs",
            link: "hover:text-tertiary_hover hover:*:data-icon:text-fg-quaternary_hover",
            current: "cursor-default text-brand-secondary *:data-icon:text-fg-brand-primary",
        },
        "text-line": {
            root: "border-y border-secondary py-2",
            list: "gap-1.5 md:gap-2 md:pl-2",
            item: "gap-1.5 md:gap-2",
            shape: "rounded-xs",
            link: "hover:text-tertiary_hover hover:*:data-icon:text-fg-quaternary_hover",
            current: "cursor-default text-brand-secondary *:data-icon:text-fg-brand-primary",
        },
        button: {
            root: "",
            list: "gap-0.5 md:gap-1",
            item: "gap-0.5 md:gap-1",
            shape: "rounded-sm px-2 py-1",
            link: "hover:bg-primary_hover hover:text-tertiary_hover hover:*:data-icon:text-fg-quaternary_hover",
            current: "cursor-default bg-primary_hover text-tertiary_hover *:data-icon:text-fg-quaternary_hover",
        },
    },
    iconOnly: {
        text: "",
        "text-line": "",
        button: "p-1",
    },
    dividers: {
        chevron: "size-4 shrink-0 text-fg-quaternary",
        slash: "size-5 shrink-0 text-fg-quaternary",
    },
});
const Divider = () => {
    const { divider } = useContext(BreadcrumbsContext);
    const Icon = divider === "slash" ? Slash : ChevronRight;
    return _jsx(Icon, { "aria-hidden": "true", className: styles.dividers[divider] });
};
/** One link in the trail (`Breadcrumbs.Item`). The last item is the current page. */
const BreadcrumbItem = ({ icon: Icon, children, className, ...props }) => {
    const { type } = useContext(BreadcrumbsContext);
    const isIconOnly = Boolean(Icon) && !children;
    return (_jsx(AriaBreadcrumb, { className: cx(styles.common.item, styles.types[type].item), children: ({ isCurrent }) => (_jsxs(_Fragment, { children: [_jsxs(AriaLink, { ...props, className: cx(styles.common.link, styles.types[type].shape, isCurrent ? styles.types[type].current : styles.types[type].link, isIconOnly && styles.iconOnly[type], className), children: [isReactComponent(Icon) && _jsx(Icon, { "data-icon": true, "aria-hidden": "true" }), isValidElement(Icon) && Icon, children] }), !isCurrent && _jsx(Divider, {})] })) }));
};
/** Collapsed-items placeholder. Pressing it reveals the hidden breadcrumbs. */
const BreadcrumbEllipsis = ({ onPress, label }) => {
    const { type } = useContext(BreadcrumbsContext);
    return (_jsxs(AriaBreadcrumb, { className: cx(styles.common.item, styles.types[type].item), children: [_jsx(AriaButton, { "aria-label": label, onPress: onPress, className: cx(styles.common.link, styles.types[type].shape, styles.types[type].link), children: "..." }), _jsx(Divider, {})] }));
};
/** A trail of links from the home page to the current page. */
const BreadcrumbsRoot = ({ type = "text", divider = "chevron", maxVisibleItems, children, className, labels: labelsProp, ...props }) => {
    const labels = { ...strings.breadcrumbs, ...labelsProp };
    const [isExpanded, setIsExpanded] = useState(false);
    const items = Children.toArray(children).filter(isValidElement);
    const shouldCollapse = !isExpanded && maxVisibleItems !== undefined && maxVisibleItems >= 2 && items.length > maxVisibleItems;
    const visibleItems = shouldCollapse
        ? [
            ...items.slice(0, maxVisibleItems - 1),
            _jsx(BreadcrumbEllipsis, { label: labels.showAll, onPress: () => setIsExpanded(true) }, "ellipsis"),
            items[items.length - 1],
        ]
        : items;
    return (_jsx(BreadcrumbsContext.Provider, { value: { type, divider }, children: _jsx("nav", { "aria-label": labels.navigation, className: cx(styles.types[type].root, className), children: _jsx(AriaBreadcrumbs, { ...props, className: cx(styles.common.list, styles.types[type].list), children: visibleItems }) }) }));
};
export const Breadcrumbs = BreadcrumbsRoot;
Breadcrumbs.Item = BreadcrumbItem;
