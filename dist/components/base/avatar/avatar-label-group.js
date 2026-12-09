"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "../../../utils/cx.js";
import { Avatar } from "./avatar.js";
// Figma: avatar-to-text gap grows with size (8 / 8 / 12 / 16px).
const styles = {
    sm: { root: "gap-2", title: "text-sm", subtitle: "text-xs" },
    md: { root: "gap-2", title: "text-sm", subtitle: "text-sm" },
    lg: { root: "gap-3", title: "text-md", subtitle: "text-md" },
    xl: { root: "gap-4", title: "text-lg", subtitle: "text-md" },
};
/** An avatar with a name and a second line. Always draws the avatar's `border`. */
export const AvatarLabelGroup = ({ title, subtitle, className, rounded, avatarClassName, ...props }) => {
    return (_jsxs("figure", { className: cx("group flex min-w-0 flex-1 items-center", styles[props.size].root, className), children: [_jsx(Avatar, { border: true, rounded: rounded, className: avatarClassName, ...props }), _jsxs("figcaption", { className: "min-w-0 flex-1", children: [_jsx("p", { className: cx("font-semibold text-primary", styles[props.size].title), children: title }), _jsx("p", { className: cx("truncate text-tertiary", styles[props.size].subtitle), children: subtitle })] })] }));
};
