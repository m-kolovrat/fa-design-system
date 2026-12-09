"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Close as CloseIcon } from "fa-icons";
import { Button as AriaButton } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
const sizes = {
    sm: { root: "size-9", icon: "size-5" },
    md: { root: "size-10", icon: "size-5" },
    lg: { root: "size-11", icon: "size-6" },
};
const themes = {
    light: "text-fg-quaternary hover:bg-primary_hover hover:text-fg-quaternary_hover touch-pressed:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus-ring",
    dark: "text-fg-white/70 hover:text-fg-white hover:bg-white/20 touch-pressed:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus-ring",
};
/** The X that closes a modal, alert, notification or panel. Closes a parent `Dialog` through its `close` slot. */
export const CloseButton = ({ label, className, size = "sm", theme = "light", slot = "close", ...otherProps }) => {
    return (_jsx(AriaButton, { ...otherProps, slot: slot, "aria-label": label || strings.close, className: (state) => cx("flex cursor-pointer items-center justify-center rounded-full p-2 transition", sizes[size].root, themes[theme], typeof className === "function" ? className(state) : className), children: _jsx(CloseIcon, { "aria-hidden": "true", className: cx("shrink-0 transition-inherit-all", sizes[size].icon) }) }));
};
