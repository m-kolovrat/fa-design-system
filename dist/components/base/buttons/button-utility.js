"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { isValidElement } from "react";
import { Button as AriaButton, Link as AriaLink } from "react-aria-components";
import { Tooltip } from "../tooltip/tooltip.js";
import { cx } from "../../../utils/cx.js";
import { isReactComponent } from "../../../utils/is-react-component.js";
export const styles = {
    secondary: "bg-primary ring-1 ring-primary ring-inset hover:bg-primary_hover touch-pressed:bg-primary_hover disabled:ring-disabled_subtle disabled:hover:bg-primary",
    tertiary: "hover:bg-primary_hover touch-pressed:bg-primary_hover disabled:hover:bg-transparent",
};
/** An icon-only button for toolbars and rows (edit, more, copy), with a tooltip that also names it. */
export const ButtonUtility = ({ tooltip, className, isDisabled, icon: Icon, size = "sm", color = "secondary", tooltipPlacement = "top", ...otherProps }) => {
    const href = "href" in otherProps ? otherProps.href : undefined;
    const Component = href ? AriaLink : AriaButton;
    let props = {};
    if (href) {
        props = {
            ...otherProps,
            href: isDisabled ? undefined : href,
            // Since anchor elements do not support the `disabled` attribute and state,
            // we need to specify `data-rac` and `data-disabled` in order to be able
            // to use the `disabled:` selector in classes.
            ...(isDisabled ? { "data-rac": true, "data-disabled": true } : {}),
        };
    }
    else {
        props = {
            ...otherProps,
            type: otherProps.type || "button",
            isDisabled,
        };
    }
    const content = (_jsxs(Component, { "aria-label": tooltip, ...props, className: cx("group relative inline-flex h-max cursor-pointer items-center justify-center rounded-full p-1.5 text-fg-secondary outline-focus-ring transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-fg-disabled", styles[color], 
        // Icon styles
        "*:data-icon:pointer-events-none *:data-icon:shrink-0 *:data-icon:text-current *:data-icon:transition-inherit-all", size === "xs" ? "*:data-icon:size-4" : "*:data-icon:size-5", className), children: [isReactComponent(Icon) && _jsx(Icon, { "data-icon": true }), isValidElement(Icon) && Icon] }));
    if (tooltip) {
        return (_jsx(Tooltip, { title: tooltip, placement: tooltipPlacement, isDisabled: isDisabled, offset: size === "xs" ? 4 : 6, children: content }));
    }
    return content;
};
