"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createContext, useContext } from "react";
import { ChevronDown, ChevronUp, Minus, Plus } from "fa-icons";
import { Button as AriaButton, Group as AriaGroup, Input as AriaInput, NumberField as AriaNumberField, } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
import { Button } from "../buttons/button.js";
import { HintText } from "./hint-text.js";
import { Label } from "./label.js";
const NumberFieldContext = createContext({});
// One size (Figma Input number, 2026-11-27): 36px, Text sm.
const inputStyles = "px-3 py-2 text-sm max-md:text-md/5";
export const InputNumberBase = ({ ref, groupRef, isInvalid, isDisabled, placeholder, wrapperClassName, inputClassName, orientation = "vertical", 
// Omit this prop to avoid invalid HTML attribute warning
isRequired: _isRequired, ...inputProps }) => {
    // If the input is inside a `TextFieldContext`, use its context to simplify applying styles
    const context = useContext(NumberFieldContext);
    return (_jsxs(AriaGroup, { isDisabled, isInvalid, ref: groupRef, className: ({ isFocusWithin, isDisabled, isInvalid }) => cx("relative flex w-full flex-row items-stretch rounded-md bg-primary outline-1 -outline-offset-1 outline-primary transition", isFocusWithin && !isDisabled && "outline-2 -outline-offset-2 outline-brand", 
        // Disabled state styles
        // Figma Input number State=Disabled: bg-disabled_subtle, border-disabled, text-disabled; the steppers keep 50% opacity.
        isDisabled && "cursor-not-allowed bg-disabled_subtle outline-(--color-border-disabled)", "group-disabled:cursor-not-allowed group-disabled:bg-disabled_subtle group-disabled:outline-(--color-border-disabled)", 
        // Invalid state styles
        isInvalid && "outline-error_subtle", "group-invalid:outline-error_subtle", 
        // Invalid state with focus-within styles
        isInvalid && isFocusWithin && "outline-2 -outline-offset-2 outline-error", isFocusWithin && "group-invalid:outline-2 group-invalid:-outline-offset-2 group-invalid:outline-error", context?.wrapperClassName, wrapperClassName), children: [orientation === "horizontal" && (_jsx(Button, { size: "sm", iconLeading: Minus, slot: "decrement", color: "tertiary", className: "static h-full rounded-r-none" })), _jsx(AriaInput, { ...inputProps, ref: ref, placeholder: placeholder, className: cx("m-0 w-full bg-transparent text-primary ring-0 outline-hidden placeholder:text-placeholder autofill:rounded-md autofill:text-primary disabled:cursor-not-allowed disabled:text-disabled", orientation === "horizontal" && "text-center", inputStyles, context?.inputClassName, inputClassName) }), orientation === "horizontal" && _jsx(Button, { size: "sm", iconLeading: Plus, slot: "increment", color: "tertiary", className: "static h-full rounded-l-none" }), orientation === "vertical" && (_jsxs("div", { className: cx("flex w-7 shrink-0 flex-col border-l border-primary"), children: [_jsx(AriaButton, { slot: "increment", className: "flex flex-1 cursor-pointer items-center justify-center text-fg-quaternary outline-brand transition hover:bg-primary_hover hover:text-fg-quaternary_hover disabled:cursor-not-allowed disabled:opacity-50", children: _jsx(ChevronUp, { className: "size-3" }) }), _jsx(AriaButton, { slot: "decrement", className: "flex flex-1 cursor-pointer items-center justify-center border-t border-primary text-fg-quaternary outline-brand transition hover:bg-primary_hover hover:text-fg-quaternary_hover disabled:cursor-not-allowed disabled:opacity-50", children: _jsx(ChevronDown, { className: "size-3" }) })] }))] }));
};
/** A number with stepper buttons and locale formatting; React Aria `NumberField`. */
export const InputNumber = ({ placeholder, label, hint, hideRequiredIndicator, className, ref, groupRef, inputClassName, wrapperClassName, orientation = "vertical", ...props }) => {
    return (_jsx(AriaNumberField, { ...props, className: (state) => cx("group flex h-max w-full flex-col items-start justify-start gap-1.5", typeof className === "function" ? className(state) : className), children: ({ isInvalid, isRequired }) => (_jsxs(_Fragment, { children: [label && (_jsx(Label, { isRequired: hideRequiredIndicator ? !hideRequiredIndicator : isRequired, isInvalid: isInvalid, children: label })), _jsx(InputNumberBase, { ref,
                    groupRef,
                    placeholder,
                    inputClassName,
                    wrapperClassName,
                    orientation }), hint && (_jsx(HintText, { isInvalid: isInvalid, className: "text-xs", children: hint }))] })) }));
};
