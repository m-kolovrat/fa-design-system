"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "../../../../utils/cx.js";
import { NavItemBase } from "./nav-item.js";
export const NavList = ({ activeUrl, items, className }) => {
    const activeItem = items.find((item) => item.href === activeUrl || item.items?.some((subItem) => subItem.href === activeUrl));
    return (_jsx("ul", { className: cx("flex flex-col px-4 pt-5", className), children: items.map((item, index) => {
            if (item.divider) {
                return (_jsx("li", { className: "w-full px-0.5 py-2", children: _jsx("hr", { className: "h-px w-full border-none bg-border-secondary" }) }, index));
            }
            if (item.items?.length) {
                return (_jsxs("details", { open: activeItem?.href === item.href, className: "appearance-none py-0.25", children: [_jsx(NavItemBase, { href: item.href, badge: item.badge, icon: item.icon, type: "collapsible", children: item.label }), _jsx("dd", { children: _jsx("ul", { className: "pb-1", children: item.items.map((childItem) => (_jsx("li", { className: "py-0.25", children: _jsx(NavItemBase, { href: childItem.href, badge: childItem.badge, type: "collapsible-child", current: activeUrl === childItem.href, children: childItem.label }) }, childItem.label))) }) })] }, item.label));
            }
            return (_jsx("li", { className: "py-px", children: _jsx(NavItemBase, { type: "link", badge: item.badge, icon: item.icon, href: item.href, current: activeUrl === item.href, children: item.label }) }, item.label));
        }) }));
};
