"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { HintText } from "./hint-text.js";
import { TextField } from "./input.js";
import { Label } from "./label.js";
import { cx, sortCx } from "../../../utils/cx.js";
/** Text joined to the side of an `InputGroup` (`https://`, `NOK`). */
export const InputPrefix = ({ children, ...props }) => (_jsx("span", { ...props, className: cx("flex text-tertiary ring-1 ring-border-primary ring-inset", 
    // Styles when the prefix is within an `InputGroup`
    "in-data-input-wrapper:in-data-leading:-mr-px in-data-input-wrapper:in-data-leading:rounded-l-md", "in-data-input-wrapper:in-data-trailing:-ml-px in-data-input-wrapper:in-data-trailing:rounded-r-md", "px-3 py-2 text-sm max-md:text-md/5", props.className), children: children }));
/** An input with a prefix inside the box, or addons (`InputGroup.Prefix`, a `NativeSelect`, a `Button`) joined to it. */
export const InputGroup = ({ prefix, leadingAddon, trailingAddon, label, hint, hideRequiredIndicator, children, ...props }) => {
    const hasLeading = !!leadingAddon;
    const hasTrailing = !!trailingAddon;
    const paddings = sortCx({
        input: cx(
        // Apply padding styles when select element is passed as a child
        hasLeading && "group-has-[&>select]:pr-9 group-has-[&>select]:pl-2", hasTrailing && (prefix ? "group-has-[&>select]:pr-6 group-has-[&>select]:pl-0" : "group-has-[&>select]:pr-6 group-has-[&>select]:pl-3")),
        leadingText: "pr-1.5 pl-3",
    });
    return (_jsx(TextField, { "aria-label": label || undefined, inputClassName: paddings.input, tooltipClassName: cx(hasTrailing && !hasLeading && "group-has-[&>select]:right-0"), wrapperClassName: cx("z-10", 
        // Apply styles based on the presence of leading or trailing elements
        hasLeading && "rounded-l-none", hasTrailing && "rounded-r-none", 
        // When select element is passed as a child
        "group-has-[&>select]:bg-transparent group-has-[&>select]:shadow-none group-has-[&>select]:ring-0 group-has-[&>select]:focus-within:ring-0"), ...props, children: ({ isDisabled, isInvalid, isRequired }) => (_jsxs(_Fragment, { children: [label && _jsx(Label, { isRequired: hideRequiredIndicator ? false : isRequired, children: label }), _jsxs("div", { className: cx("group relative flex h-max w-full flex-row justify-center rounded-md bg-primary transition", 
                    // Only apply focus ring when child is select and input is focused
                    "has-[&>select]:ring-1 has-[&>select]:ring-border-primary has-[&>select]:ring-inset has-[&>select]:has-[input:focus]:ring-2 has-[&>select]:has-[input:focus]:ring-border-brand", isDisabled && "cursor-not-allowed", isInvalid && "has-[&>select]:ring-border-error_subtle has-[&>select]:has-[input:focus]:ring-border-error"), children: [leadingAddon && (_jsx("section", { "data-leading": hasLeading || undefined, className: "group-disabled:text-disabled", children: leadingAddon })), prefix && (_jsx("span", { className: cx("my-auto grow group-disabled:text-disabled", paddings.leadingText), children: _jsx("p", { className: "text-sm text-tertiary max-md:text-md/5", children: prefix }) })), children, trailingAddon && (_jsx("section", { "data-trailing": hasTrailing || undefined, className: "group-disabled:text-disabled", children: trailingAddon }))] }), hint && _jsx(HintText, { isInvalid: isInvalid, children: hint })] })) }));
};
InputGroup.Prefix = InputPrefix;
InputGroup.displayName = "InputGroup";
