"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Checkbox as AriaCheckbox } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
/** The visual box only, for use inside other components (menus, cards); never a form control on its own. */
export const CheckboxBase = ({ className, isSelected, isDisabled, isIndeterminate, isInvalid, isFocusVisible = false }) => {
    return (_jsxs("div", { className: cx("relative flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded bg-primary ring-1 ring-primary ring-inset", 
        // The error ring Input and Select use; a checked box keeps its brand fill.
        isInvalid && "ring-error_subtle", (isSelected || isIndeterminate) && "bg-brand-solid ring-brand-solid", 
        // Figma _Checkbox base State=Disabled: bg-disabled_subtle, border-disabled, check in fg-disabled_subtle.
        isDisabled && "cursor-not-allowed bg-disabled_subtle ring-disabled", isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring", className), children: [_jsx("svg", { "aria-hidden": "true", viewBox: "0 0 14 14", fill: "none", className: cx("pointer-events-none absolute h-3 w-2.5 text-fg-white opacity-0 transition-inherit-all", isDisabled && "text-fg-disabled_subtle", isIndeterminate && "opacity-100"), children: _jsx("path", { d: "M2.91675 7H11.0834", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) }), _jsx("svg", { "aria-hidden": "true", viewBox: "0 0 14 14", fill: "none", className: cx("pointer-events-none absolute size-3 text-fg-white opacity-0 transition-inherit-all", isDisabled && "text-fg-disabled_subtle", isSelected && !isIndeterminate && "opacity-100"), children: _jsx("path", { d: "M11.6666 3.5L5.24992 9.91667L2.33325 7", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }) })] }));
};
CheckboxBase.displayName = "CheckboxBase";
/** A box the person checks to turn one option on or off, with an optional label and hint. */
export const Checkbox = ({ label, hint, className, ...ariaCheckboxProps }) => {
    return (_jsx(AriaCheckbox, { ...ariaCheckboxProps, className: (state) => cx("relative flex items-start gap-2", state.isDisabled && "cursor-not-allowed", typeof className === "function" ? className(state) : className), children: ({ isSelected, isIndeterminate, isDisabled, isInvalid, isFocusVisible }) => (_jsxs(_Fragment, { children: [_jsx(CheckboxBase, { isSelected: isSelected, isIndeterminate: isIndeterminate, isDisabled: isDisabled, isInvalid: isInvalid, isFocusVisible: isFocusVisible, className: label || hint ? "mt-0.5" : "" }), (label || hint) && (_jsxs("div", { className: "inline-flex flex-col", children: [label && _jsx("p", { className: "text-sm font-medium text-secondary select-none", children: label }), hint && (_jsx("span", { className: cx("text-sm text-tertiary", isInvalid && "text-error-primary"), onClick: (event) => event.stopPropagation(), children: hint }))] }))] })) }));
};
Checkbox.displayName = "Checkbox";
