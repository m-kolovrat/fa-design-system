"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Close } from "fa-icons";
import { Button as AriaButton } from "react-aria-components";
import { cx } from "../../../../utils/cx.js";
import { strings } from "../../../../utils/strings.js";
const styles = {
    sm: { root: "p-0.5", icon: "size-2.5" },
    md: { root: "p-0.5", icon: "size-3" },
    lg: { root: "p-0.75", icon: "size-3.5" },
};
export const TagCloseX = ({ size = "md", className, ...otherProps }) => {
    return (_jsx(AriaButton, { slot: "remove", "aria-label": strings.removeTag, className: cx("flex cursor-pointer rounded-[3px] text-fg-quaternary outline-transparent transition hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed", styles[size].root, className), ...otherProps, children: _jsx(Close, { className: cx("transition-inherit-all", styles[size].icon) }) }));
};
