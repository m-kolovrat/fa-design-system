"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Alert as AlertIcon, Info, Success } from "fa-icons";
import { CloseButton } from "../../base/buttons/close-button.js";
import { FeaturedIcon } from "../../foundations/featured-icon/featured-icon.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
const defaultIcons = {
    gray: Info,
    brand: Info,
    error: AlertIcon,
    warning: AlertIcon,
    success: Success,
};
/** An in-page message: a card (`floating`) or a banner across the top of the page (`full-width`). */
export const Alert = ({ color = "gray", variant = "floating", title, description, actions, icon, onClose, closeLabel = strings.close, role, className, }) => {
    const Icon = icon ?? defaultIcons[color];
    const ariaRole = role ?? (color === "error" || color === "warning" ? "alert" : "status");
    const featuredIcon = _jsx(FeaturedIcon, { icon: Icon, color: color, theme: "light", size: "sm" });
    const closeButton = onClose && _jsx(CloseButton, { size: "sm", slot: null, onPress: onClose, label: closeLabel, className: "absolute top-2 right-2" });
    if (variant === "full-width") {
        return (_jsx("div", { role: ariaRole, className: cx("relative border-b border-primary bg-primary", className), children: _jsxs("div", { className: "relative mx-auto flex max-w-container flex-col gap-4 p-4 md:flex-row md:items-center md:gap-3 md:px-8 md:py-3", children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-4", children: [_jsx("div", { className: "max-md:hidden", children: featuredIcon }), _jsxs("div", { className: "flex min-w-0 flex-col gap-0.5 text-sm max-md:pr-8 md:flex-row md:flex-wrap md:gap-1.5", children: [_jsx("p", { className: "font-semibold text-secondary", children: title }), description && _jsx("p", { className: "text-tertiary", children: description })] })] }), (actions || onClose) && (_jsxs("div", { className: "flex items-center gap-2", children: [actions && _jsx("div", { className: "flex w-full flex-col-reverse gap-3 *:w-full md:w-auto md:flex-row md:*:w-auto", children: actions }), onClose && (_jsx(CloseButton, { size: "sm", slot: null, onPress: onClose, label: closeLabel, className: "max-md:absolute max-md:top-2 max-md:right-2" }))] }))] }) }));
    }
    return (_jsxs("div", { role: ariaRole, className: cx("relative flex flex-col gap-4 rounded-xl bg-primary_alt p-4 shadow-xs ring-1 ring-primary ring-inset sm:flex-row", className), children: [featuredIcon, _jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-3", children: [_jsxs("div", { className: "flex flex-col gap-1 text-sm", children: [_jsx("p", { className: cx("font-semibold text-secondary", onClose && "pr-8"), children: title }), description && _jsx("p", { className: "text-tertiary", children: description })] }), actions && _jsx("div", { className: "flex items-center gap-3", children: actions })] }), closeButton] }));
};
