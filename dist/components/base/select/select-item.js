"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { isValidElement } from "react";
import { Check } from "fa-icons";
import { ListBoxItem as AriaListBoxItem, Text as AriaText } from "react-aria-components";
import { Avatar } from "../avatar/avatar.js";
import { CheckboxBase } from "../checkbox/checkbox.js";
import { cx } from "../../../utils/cx.js";
import { isReactComponent } from "../../../utils/is-react-component.js";
// One size (Figma _Select menu item, 2026-11-27): Text sm, 16px icons.
const styles = {
    root: "p-2 pr-2.5 gap-2 *:data-icon:size-4",
    text: "text-sm",
    // Figma _Select menu item: 8px between label and supporting text.
    textContainer: "gap-x-2",
    check: "size-4",
};
export const SelectItem = ({ label, id, value, avatarUrl, supportingText, isDisabled, icon: Icon, className, children, selectionIndicator = "checkmark", selectionIndicatorAlign = "right", ...props }) => {
    const labelOrChildren = label || (typeof children === "string" ? children : "");
    const textValue = supportingText ? labelOrChildren + " " + supportingText : labelOrChildren;
    const isLeft = selectionIndicatorAlign === "left";
    return (_jsx(AriaListBoxItem, { id: id, value: value ?? {
            id,
            label: labelOrChildren,
            avatarUrl,
            supportingText,
            isDisabled,
            icon: Icon,
        }, textValue: textValue, isDisabled: isDisabled, ...props, className: (state) => cx("w-full px-1 py-px outline-hidden", typeof className === "function" ? className(state) : className), children: (state) => (_jsxs("div", { className: cx("flex cursor-pointer items-center rounded-sm outline-hidden select-none", 
            // Figma: selected bg-active, hover bg-primary_hover (selected or not), so hover comes last.
            state.isSelected && selectionIndicator !== "checkbox" && "bg-active", (state.isFocused || state.isHovered) && "bg-primary_hover", state.isDisabled && "cursor-not-allowed", state.isFocusVisible && "ring-2 ring-focus-ring ring-inset", 
            // Icon styles
            "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary", 
            // Figma _Select menu item State=Disabled: text-disabled label and supporting text, fg-disabled icon.
            state.isDisabled && "*:data-icon:text-fg-disabled", styles.root), children: [isLeft && selectionIndicator === "checkbox" && _jsx(CheckboxBase, { isSelected: state.isSelected, isDisabled: state.isDisabled }), avatarUrl ? (_jsx(Avatar, { "aria-hidden": "true", size: "xs", src: avatarUrl, alt: label, className: "size-5" })) : isReactComponent(Icon) ? (_jsx(Icon, { "data-icon": true, "aria-hidden": "true" })) : isValidElement(Icon) ? (Icon) : null, _jsxs("div", { className: cx("flex w-full min-w-0 flex-1", styles.textContainer), children: [_jsx(AriaText, { slot: "label", className: cx("max-w-full shrink-0 truncate font-medium whitespace-nowrap text-primary", state.isDisabled && "text-disabled", styles.text), children: label || (typeof children === "function" ? children(state) : children) }), supportingText && (_jsx(AriaText, { slot: "description", className: cx("min-w-0 truncate whitespace-nowrap text-tertiary", state.isDisabled && "text-disabled", styles.text), children: supportingText }))] }), state.isSelected && selectionIndicator === "checkmark" && (_jsx(Check, { "aria-hidden": "true", className: cx("ml-auto text-fg-brand-primary", styles.check) })), !isLeft && selectionIndicator === "checkbox" && (_jsx(CheckboxBase, { isSelected: state.isSelected, isDisabled: state.isDisabled, className: "ml-auto" }))] })) }));
};
