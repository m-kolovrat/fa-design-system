"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createContext, useContext, useState } from "react";
import { Eye, EyeOff, Help, Info } from "fa-icons";
import { Button as AriaButton, Group as AriaGroup, Input as AriaInput, TextField as AriaTextField } from "react-aria-components";
import { HintText } from "./hint-text.js";
import { Label } from "./label.js";
import { Tooltip, TooltipTrigger } from "../tooltip/tooltip.js";
import { cx, sortCx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
/** The input box alone (no label or hint), for composing a custom React Aria field or an `InputGroup`. */
export const InputBase = ({ ref, tooltip, shortcut, groupRef, isInvalid, isDisabled, isRequired, icon: Icon, placeholder, wrapperClassName, tooltipClassName, inputClassName, iconClassName, type = "text", ...inputProps }) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    // Check if the input has a leading icon or tooltip
    const hasTrailingIcon = tooltip || isInvalid;
    const hasLeadingIcon = Icon;
    // If the input is inside a `TextFieldContext`, use its context to simplify applying styles
    const context = useContext(TextFieldContext);
    // One size (Figma Input field, 2026-11-27): 36px, Text sm, 16px icons. Below `md` the text is
    // 16px on a 20px line (same 36px height): iOS zooms the page into any field under 16px.
    const styles = sortCx({
        root: cx("px-3 py-2 text-sm max-md:text-md/5", hasLeadingIcon && "pl-9", hasTrailingIcon && "pr-9"),
        iconLeading: "left-3 size-4",
        iconTrailing: "right-3",
        shortcut: "pr-1.5",
    });
    return (_jsxs(AriaGroup, { isDisabled, isInvalid, ref: groupRef, className: ({ isFocusWithin, isDisabled, isInvalid }) => cx("group/input relative flex w-full flex-row place-content-center place-items-center rounded-md bg-primary ring-1 ring-primary transition-shadow ring-inset", isFocusWithin && !isDisabled && "ring-2 ring-brand", 
        // Disabled state styles
        // Figma Input field State=Disabled: bg-disabled_subtle fill, border-disabled, text-disabled value, fg-disabled leading icon.
        isDisabled && "cursor-not-allowed bg-disabled_subtle ring-disabled", "group-disabled:cursor-not-allowed group-disabled:bg-disabled_subtle group-disabled:ring-disabled", 
        // Invalid state styles
        isInvalid && "ring-error_subtle", "group-invalid:ring-error_subtle", 
        // Invalid state with focus-within styles
        isInvalid && isFocusWithin && "ring-2 ring-error", isFocusWithin && "group-invalid:ring-2 group-invalid:ring-error", context?.wrapperClassName, wrapperClassName), children: [Icon && (_jsx(Icon, { className: cx("pointer-events-none absolute text-fg-quaternary group-data-disabled/input:text-fg-disabled", styles.iconLeading, context?.iconClassName, iconClassName) })), _jsx(AriaInput, { ...inputProps, ref: ref, required: isRequired, type: type === "password" && isPasswordVisible ? "text" : type, placeholder: placeholder, className: cx("m-0 w-full bg-transparent text-primary ring-0 outline-hidden placeholder:text-placeholder autofill:rounded-md autofill:text-primary disabled:cursor-not-allowed disabled:text-disabled", styles.root, context?.inputClassName, inputClassName) }), tooltip && type !== "password" && (_jsx(Tooltip, { title: tooltip, placement: "top", children: _jsx(TooltipTrigger, { "aria-label": tooltip, className: cx("absolute cursor-pointer text-fg-quaternary outline-focus-ring transition group-invalid/input:hidden hover:text-fg-quaternary_hover focus-visible:text-fg-quaternary_hover", styles.iconTrailing, context?.tooltipClassName, tooltipClassName), children: _jsx(Help, { className: "size-4" }) }) })), type !== "password" && (_jsx(Info, { className: cx("pointer-events-none absolute hidden size-4 text-fg-error-secondary group-invalid/input:block", styles.iconTrailing, context?.tooltipClassName, tooltipClassName) })), type === "password" && (_jsx(AriaButton, { "aria-label": strings.input.togglePassword, onClick: () => setIsPasswordVisible(!isPasswordVisible), className: cx("absolute flex cursor-pointer items-center justify-center text-fg-quaternary outline-focus-ring transition hover:text-fg-quaternary_hover focus-visible:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2", styles.iconTrailing), children: isPasswordVisible ? _jsx(EyeOff, { className: "size-4" }) : _jsx(Eye, { className: "size-4" }) })), shortcut && (_jsx("div", { className: cx("pointer-events-none absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex", styles.shortcut), children: _jsx("span", { "aria-hidden": "true", className: "pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset", children: typeof shortcut === "string" ? shortcut : "⌘K" }) }))] }));
};
InputBase.displayName = "InputBase";
const TextFieldContext = createContext({});
export const TextField = ({ className, inputClassName, wrapperClassName, iconClassName, tooltipClassName, ...props }) => {
    return (_jsx(TextFieldContext.Provider, { value: { inputClassName, wrapperClassName, iconClassName, tooltipClassName }, children: _jsx(AriaTextField, { ...props, "data-input-wrapper": true, className: (state) => cx("group flex h-max w-full flex-col items-start justify-start gap-1.5", typeof className === "function" ? className(state) : className) }) }));
};
TextField.displayName = "TextField";
/** A single-line text field with label, hint, optional leading icon, tooltip and shortcut. */
export const Input = ({ placeholder, icon: Icon, label, hint, shortcut, hideRequiredIndicator, className, ref, groupRef, tooltip, iconClassName, inputClassName, wrapperClassName, tooltipClassName, type = "text", ...props }) => {
    return (_jsx(TextField, { "aria-label": !label ? placeholder : undefined, ...props, className: className, children: ({ isRequired, isInvalid }) => (_jsxs(_Fragment, { children: [label && (_jsx(Label, { isRequired: hideRequiredIndicator ? !hideRequiredIndicator : isRequired, isInvalid: isInvalid, children: label })), _jsx(InputBase, { ref,
                    groupRef,
                    placeholder,
                    icon: Icon,
                    shortcut,
                    iconClassName,
                    inputClassName,
                    wrapperClassName,
                    tooltipClassName,
                    tooltip,
                    type }), hint && _jsx(HintText, { isInvalid: isInvalid, children: hint })] })) }));
};
Input.displayName = "Input";
