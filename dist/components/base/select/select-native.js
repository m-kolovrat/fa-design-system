"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from "react";
import { ChevronDown } from "fa-icons";
import { HintText } from "../input/hint-text.js";
import { Label } from "../input/label.js";
import { cx } from "../../../utils/cx.js";
// One size (Figma Select, 2026-11-27): 36px, Text sm, 16px chevron.
const styles = {
    root: "py-2 pl-3 text-sm max-md:text-md/5",
    icon: "size-4 right-2.5",
};
/** The browser's own `<select>`, styled like the other fields; also the addon inside an `InputGroup`. */
export const NativeSelect = ({ label, hint, options, className, selectClassName, ...props }) => {
    const id = useId();
    const selectId = props.id ?? `select-native-${id}`;
    const hintId = `select-native-hint-${id}`;
    const describedBy = [hint ? hintId : undefined, props["aria-describedby"]].filter(Boolean).join(" ") || undefined;
    return (_jsxs("div", { className: cx("w-full in-data-input-wrapper:w-max", className), children: [label && (_jsx(Label, { htmlFor: selectId, className: "mb-1.5", children: label })), _jsxs("div", { className: "relative grid w-full items-center", children: [_jsx("select", { ...props, id: selectId, "aria-describedby": describedBy, className: cx("appearance-none rounded-md bg-primary font-medium text-primary shadow-xs ring-1 ring-primary outline-hidden transition ring-inset placeholder:text-fg-quaternary focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-not-allowed disabled:bg-disabled_subtle disabled:text-disabled disabled:shadow-none disabled:ring-disabled", styles.root, 
                        // Styles when the select is within an `InputGroup`
                        "in-data-input-wrapper:flex in-data-input-wrapper:h-full in-data-input-wrapper:gap-1 in-data-input-wrapper:bg-inherit in-data-input-wrapper:px-3 in-data-input-wrapper:py-2 in-data-input-wrapper:font-normal in-data-input-wrapper:text-tertiary in-data-input-wrapper:shadow-none in-data-input-wrapper:ring-transparent", 
                        // Styles for the select when `TextField` is disabled
                        "in-data-input-wrapper:group-disabled:pointer-events-none in-data-input-wrapper:group-disabled:cursor-not-allowed in-data-input-wrapper:group-disabled:bg-transparent", 
                        // Border radius and text within `InputGroup`
                        "in-data-input-wrapper:text-sm in-data-input-wrapper:in-data-leading:rounded-r-none in-data-input-wrapper:in-data-trailing:rounded-l-none in-data-input-wrapper:max-md:text-md/5", 
                        // For "leading" dropdown within `InputGroup`
                        "in-data-input-wrapper:in-data-leading:pr-3.5", 
                        // For "trailing" dropdown within `InputGroup`
                        "in-data-input-wrapper:in-data-trailing:pr-6.5", selectClassName), children: options.map((opt) => (_jsx("option", { value: opt.value, disabled: opt.disabled, children: opt.label }, opt.value))) }), _jsx(ChevronDown, { "aria-hidden": "true", className: cx("pointer-events-none absolute text-fg-quaternary", styles.icon, 
                        // Styles for the icon when the select is within an `InputGroup`
                        "in-data-input-wrapper:right-0 in-data-input-wrapper:size-4", 
                        // For "trailing" dropdown within `InputGroup`
                        "in-data-input-wrapper:in-data-trailing:right-3") })] }), hint && (_jsx(HintText, { className: "mt-2", id: hintId, children: hint }))] }));
};
