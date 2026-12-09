"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Switch as AriaSwitch } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
/** The visual switch only, used inside `Dropdown` items (`selectionIndicator="toggle"`); not a control on its own. */
export const ToggleBase = ({ className, isHovered, isDisabled, isFocusVisible, isSelected, slim, size = "sm" }) => {
    const styles = {
        default: {
            sm: {
                root: "h-5 w-9 p-0.5",
                switch: cx("size-4", isSelected && "translate-x-4"),
            },
            md: {
                root: "h-6 w-11 p-0.5",
                switch: cx("size-5", isSelected && "translate-x-5"),
            },
        },
        slim: {
            sm: {
                root: "h-4 w-8",
                switch: cx("size-4", isSelected && "translate-x-4"),
            },
            md: {
                root: "h-5 w-10",
                switch: cx("size-5", isSelected && "translate-x-5"),
            },
        },
    };
    const classes = slim ? styles.slim[size] : styles.default[size];
    return (_jsx("div", { className: cx("cursor-pointer rounded-full bg-tertiary ring-[0.5px] ring-secondary outline-focus-ring transition ring-inset", isSelected && "bg-brand-solid", isSelected && isHovered && "bg-brand-solid_hover", 
        // Figma _Toggle base State=Disabled: bg-disabled track (on or off), toggle-button-fg_disabled knob.
        isDisabled && "cursor-not-allowed bg-disabled", isFocusVisible && "outline-2 outline-offset-2", slim && "ring-1", slim && isSelected && "ring-transparent", slim && isDisabled && "ring-disabled_subtle", classes.root, className), children: _jsx("div", { className: cx(
            // The knob's travel is the state change itself, so it keeps its motion
            // while every hover in the library is instant.
            "rounded-full bg-fg-white shadow-sm transition duration-moderate ease-in-out", slim && "shadow-xs", slim && "border border-toggle-border", slim && isSelected && !isDisabled && "border-toggle-slim-border_pressed", slim && isSelected && isHovered && !isDisabled && "border-toggle-slim-border_pressed-hover", isDisabled && "bg-toggle-button-fg_disabled", classes.switch) }) }));
};
const styles = {
    sm: {
        root: "gap-2",
        textWrapper: "",
        label: "text-sm font-medium",
        hint: "text-sm",
    },
    md: {
        root: "gap-3",
        textWrapper: "gap-0.5",
        label: "text-md font-medium",
        hint: "text-md",
    },
};
/** A switch for a setting that applies at once, with an optional label and hint. */
export const Toggle = ({ label, hint, className, size = "sm", slim, ...ariaSwitchProps }) => {
    return (_jsx(AriaSwitch, { ...ariaSwitchProps, className: (state) => cx("relative flex w-max items-start", state.isDisabled && "cursor-not-allowed", styles[size].root, typeof className === "function" ? className(state) : className), children: ({ isSelected, isDisabled, isFocusVisible, isHovered }) => (_jsxs(_Fragment, { children: [_jsx(ToggleBase, { slim: slim, size: size, isHovered: isHovered, isDisabled: isDisabled, isFocusVisible: isFocusVisible, isSelected: isSelected, className: slim ? "mt-0.5" : "" }), (label || hint) && (_jsxs("div", { className: cx("flex flex-col", styles[size].textWrapper), children: [label && _jsx("p", { className: cx("text-secondary select-none", styles[size].label), children: label }), hint && (_jsx("span", { className: cx("text-tertiary", styles[size].hint), onClick: (event) => event.stopPropagation(), children: hint }))] }))] })) }));
};
