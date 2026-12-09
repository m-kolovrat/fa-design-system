"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Plus } from "fa-icons";
import { Tooltip as AriaTooltip, TooltipTrigger as AriaTooltipTrigger } from "../../tooltip/tooltip.js";
import { cx } from "../../../../utils/cx.js";
import { strings } from "../../../../utils/strings.js";
const sizes = {
    xs: { root: "size-6", icon: "size-4" },
    sm: { root: "size-8", icon: "size-4" },
    md: { root: "size-10", icon: "size-5" },
};
/** The "+" button at the end of a row of avatars, with a tooltip. */
export const AvatarAddButton = ({ size, className, title = strings.addUser, ...props }) => (_jsx(AriaTooltip, { title: title, children: _jsx(AriaTooltipTrigger, { ...props, "aria-label": title, className: cx("flex cursor-pointer items-center justify-center rounded-full border border-dashed border-primary bg-primary text-fg-quaternary outline-focus-ring transition hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:border-disabled disabled:bg-disabled_subtle disabled:text-fg-disabled_subtle", sizes[size].root, className), children: _jsx(Plus, { className: cx("text-current transition-inherit-all", sizes[size].icon) }) }) }));
