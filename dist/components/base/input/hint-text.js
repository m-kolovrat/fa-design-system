"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { Text as AriaText } from "react-aria-components";
import { cx } from "../../../utils/cx.js";
/** The text below a field; red when `isInvalid`. For composing a custom React Aria field. */
export const HintText = ({ isInvalid, className, size = "md", ...props }) => {
    return (_jsx(AriaText, { ...props, slot: isInvalid ? "errorMessage" : "description", className: cx("text-sm text-tertiary", 
        // Size
        size === "sm" && "text-xs", "in-data-input-wrapper:text-xs", 
        // Invalid state
        isInvalid && "text-error-primary", "group-invalid:text-error-primary", className) }));
};
HintText.displayName = "HintText";
