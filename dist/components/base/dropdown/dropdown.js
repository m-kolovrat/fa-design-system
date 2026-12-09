"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback } from "react";
import { Check, ChevronRight, DotsVertical } from "fa-icons";
import { Button as AriaButton, Header as AriaHeader, Menu as AriaMenu, MenuItem as AriaMenuItem, MenuSection as AriaMenuSection, MenuTrigger as AriaMenuTrigger, Popover as AriaPopover, Separator as AriaSeparator, } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
import { Avatar } from "../avatar/avatar.js";
import { CheckboxBase } from "../checkbox/checkbox.js";
import { RadioButtonBase } from "../radio-buttons/radio-buttons.js";
import { ToggleBase } from "../toggle/toggle.js";
/** One command in the menu, with an optional icon, avatar, shortcut and selection indicator. */
const DropdownItem = ({ label, children, addon, icon: Icon, avatarUrl, unstyled, selectionIndicator = "checkmark", ...props }) => {
    const SelectionIndicator = useCallback((state) => {
        if (selectionIndicator === "checkmark") {
            return _jsx(Check, { "aria-hidden": "true", className: cx("size-4 shrink-0 text-fg-brand-primary", !state.isSelected && "invisible", state.className) });
        }
        if (selectionIndicator === "checkbox") {
            return (_jsx(CheckboxBase, { isSelected: state.isSelected && !state.hasSubmenu, isIndeterminate: state.isSelected && state.hasSubmenu, className: cx("shrink-0", state.className) }));
        }
        if (selectionIndicator === "radio") {
            return _jsx(RadioButtonBase, { isSelected: state.isSelected, className: cx("shrink-0", state.className) });
        }
        if (selectionIndicator === "toggle") {
            return _jsx(ToggleBase, { slim: true, size: "sm", isSelected: state.isSelected, className: cx("shrink-0", state.className) });
        }
        return null;
    }, [selectionIndicator]);
    if (unstyled) {
        return _jsx(AriaMenuItem, { id: label, textValue: label, ...props });
    }
    return (_jsx(AriaMenuItem, { ...props, className: (state) => cx("group block cursor-pointer px-1.5 py-px outline-hidden", state.isDisabled && "cursor-not-allowed", typeof props.className === "function" ? props.className(state) : props.className), children: (state) => (_jsxs("div", { className: cx("relative flex items-center rounded-sm px-2.5 py-2 outline-focus-ring transition", !state.isDisabled && "group-hover:bg-primary_hover", state.isFocused && "bg-primary_hover", state.isFocusVisible && "outline-2 -outline-offset-2", state.hasSubmenu && "pr-1.5"), children: [state.selectionMode !== "none" && !avatarUrl && !Icon && _jsx(SelectionIndicator, { ...state, className: "mr-2" }), avatarUrl && (_jsx("div", { className: "mr-2 flex size-4 items-center justify-center", children: _jsx(Avatar, { "aria-hidden": "true", size: "xs", src: avatarUrl, alt: label, className: "size-5" }) })), Icon && _jsx(Icon, { "aria-hidden": "true", className: cx("mr-2 size-4 shrink-0 text-fg-quaternary", state.isDisabled && "text-fg-disabled") }), _jsx("span", { className: cx("grow truncate text-sm font-semibold text-secondary", state.isFocused && "text-secondary_hover", 
                    // Figma _Dropdown list item State=Disabled: text-disabled label and shortcut, fg-disabled icon.
                    state.isDisabled && "text-disabled"), children: label || (typeof children === "function" ? children(state) : children) }), addon && (_jsx("span", { className: cx("ml-1 shrink-0 pr-1 text-xs font-medium text-quaternary", state.isDisabled && "text-disabled"), children: addon })), state.selectionMode !== "none" && (avatarUrl || Icon) && _jsx(SelectionIndicator, { ...state, className: "ml-1" }), state.hasSubmenu && _jsx(ChevronRight, { "aria-hidden": "true", className: "ml-auto size-4 shrink-0 text-fg-quaternary" })] })) }));
};
/** The list of items inside `Dropdown.Popover`. */
const DropdownMenu = (props) => {
    return (_jsx(AriaMenu, { ...props, className: (state) => cx("h-min overflow-y-auto py-1 outline-hidden select-none", typeof props.className === "function" ? props.className(state) : props.className) }));
};
/** The floating panel that holds `Dropdown.Menu`. */
const DropdownPopover = (props) => {
    return (_jsx(AriaPopover, { placement: "bottom right", ...props, className: (state) => cx("w-62 origin-(--trigger-anchor-point) overflow-auto rounded-md bg-primary shadow-lg ring-1 ring-secondary_alt will-change-transform", state.isEntering &&
            "duration-moderate ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5", state.isExiting &&
            "duration-fast ease-out animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5", typeof props.className === "function" ? props.className(state) : props.className), children: props.children }));
};
const DropdownSeparator = (props) => {
    return _jsx(AriaSeparator, { ...props, className: cx("my-1 h-px w-full bg-border-secondary", props.className) });
};
/** A "⋮" trigger button. Name it with `aria-label` ("Flere valg for DNB"); it defaults to a generic name. */
const DropdownDotsButton = (props) => {
    return (_jsx(AriaButton, { ...props, "aria-label": props["aria-label"] ?? (props["aria-labelledby"] ? undefined : strings.openMenu), className: (state) => cx("cursor-pointer rounded-sm text-fg-quaternary outline-focus-ring transition", (state.isPressed || state.isHovered) && "text-fg-quaternary_hover", (state.isPressed || state.isFocusVisible) && "outline-2 outline-offset-2", typeof props.className === "function" ? props.className(state) : props.className), children: _jsx(DotsVertical, { "aria-hidden": "true", className: "size-5 transition-inherit-all" }) }));
};
export const Dropdown = {
    Root: AriaMenuTrigger,
    Popover: DropdownPopover,
    Menu: DropdownMenu,
    Section: AriaMenuSection,
    SectionHeader: AriaHeader,
    Item: DropdownItem,
    Separator: DropdownSeparator,
    DotsButton: DropdownDotsButton,
};
