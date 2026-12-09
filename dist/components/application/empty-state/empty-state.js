"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Success } from "fa-icons";
import { FeaturedIcon } from "../../foundations/featured-icon/featured-icon.js";
import { cx } from "../../../utils/cx.js";
const StateBase = ({ icon = Success, showIcon = true, color, title, description, secondaryAction, primaryAction, className, ...props }) => (_jsxs("div", { ...props, className: cx("mx-auto flex w-full max-w-lg flex-col items-center gap-6 text-center", className), children: [_jsxs("div", { className: "flex w-full flex-col items-center gap-4", children: [showIcon && _jsx(FeaturedIcon, { icon: icon, color: color, theme: "light", size: "xl" }), _jsxs("div", { className: "flex w-full max-w-88 flex-col gap-1", children: [_jsx("h3", { className: "text-md font-semibold text-primary", children: title }), description && _jsx("p", { className: "text-sm text-secondary", children: description })] })] }), (secondaryAction || primaryAction) && (_jsxs("div", { className: "flex flex-wrap justify-center gap-3", children: [secondaryAction, primaryAction] }))] }));
/** Figma: States → `Empty state`. Gray featured icon, title, description and up to two actions. */
export const EmptyState = (props) => _jsx(StateBase, { ...props, color: "gray" });
/** Figma: States → `Error state`. Same layout as `EmptyState`, with an error-colored featured icon. */
export const ErrorState = (props) => _jsx(StateBase, { ...props, color: "error" });
