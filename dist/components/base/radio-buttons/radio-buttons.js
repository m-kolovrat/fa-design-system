"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Radio as AriaRadio, RadioGroup as AriaRadioGroup, } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
/** The visual circle only, for use inside other components (menus, cards); not a control on its own. */
export const RadioButtonBase = ({ className, isFocusVisible, isSelected, isDisabled }) => {
    return (_jsx("div", { className: cx("flex size-4 shrink-0 cursor-pointer appearance-none items-center justify-center rounded-full bg-primary ring-1 ring-primary ring-inset", isSelected && "bg-brand-solid ring-brand-solid", 
        // Figma _Checkbox base Type=Radio State=Disabled: bg-disabled_subtle, border-disabled, dot in fg-disabled_subtle.
        isDisabled && "cursor-not-allowed bg-disabled_subtle ring-disabled", isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring", className), children: _jsx("div", { className: cx("size-1.5 rounded-full bg-fg-white opacity-0 transition-inherit-all", isSelected && "opacity-100", isDisabled && "bg-fg-disabled_subtle") }) }));
};
RadioButtonBase.displayName = "RadioButtonBase";
/** One option in a `RadioGroup`, with a label and hint. */
export const RadioButton = ({ label, hint, className, ...ariaRadioProps }) => {
    return (_jsx(AriaRadio, { ...ariaRadioProps, className: (state) => cx("relative flex items-start gap-2", state.isDisabled && "cursor-not-allowed", typeof className === "function" ? className(state) : className), children: ({ isSelected, isDisabled, isFocusVisible }) => (_jsxs(_Fragment, { children: [_jsx(RadioButtonBase, { isSelected: isSelected, isDisabled: isDisabled, isFocusVisible: isFocusVisible, className: label || hint ? "mt-0.5" : "" }), (label || hint) && (_jsxs("div", { className: "inline-flex flex-col", children: [label && _jsx("p", { className: "text-sm font-medium text-secondary select-none", children: label }), hint && (_jsx("span", { className: "text-sm text-tertiary", onClick: (event) => event.stopPropagation(), children: hint }))] }))] })) }));
};
RadioButton.displayName = "RadioButton";
/** A set of `RadioButton`s of which one can be chosen. Name it with `aria-label` or a visible heading. */
export const RadioGroup = ({ children, className, ...props }) => {
    return (_jsx(AriaRadioGroup, { ...props, className: cx("flex flex-col gap-4", className), children: children }));
};
// react-docgen-typescript gives every function in this file the first `.displayName` it finds unless
// the function sets its own; without this, RadioGroup is documented as "RadioButtonBase" and dropped.
RadioGroup.displayName = "RadioGroup";
