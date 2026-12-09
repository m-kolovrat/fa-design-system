"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createElement as _createElement } from "react";
import { cx } from "../../../utils/cx.js";
import { Pagination } from "./pagination-base.js";
/** Position in a carousel or onboarding steps (few pages), as dots. */
export const PaginationDot = ({ framed, className, size = "md", isBrand, ...props }) => {
    const sizes = {
        md: {
            root: cx("gap-3", framed && "p-2"),
            button: "h-2 w-2 after:-inset-x-1.5 after:-inset-y-2",
        },
        lg: {
            root: cx("gap-4", framed && "p-3"),
            button: "h-2.5 w-2.5 after:-inset-x-2 after:-inset-y-3",
        },
    };
    return (_jsx(Pagination.Root, { ...props, className: cx("flex h-max w-max", sizes[size].root, framed && "rounded-full bg-alpha-white/90 backdrop-blur", className), children: _jsx(Pagination.Context, { children: ({ pages }) => pages.map((page, index) => page.type === "page" ? (_createElement(Pagination.Item, { ...page, asChild: true, key: index, className: cx("relative cursor-pointer rounded-full bg-quaternary outline-focus-ring after:absolute focus-visible:outline-2 focus-visible:outline-offset-2", sizes[size].button, page.isCurrent && "bg-fg-brand-primary_alt", isBrand && "bg-fg-brand-secondary", isBrand && page.isCurrent && "bg-fg-white") })) : (_createElement(Pagination.Ellipsis, { ...page, key: index }))) }) }));
};
