"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Help } from "fa-icons";
import { Label as AriaLabel } from "react-aria-components";
import { Tooltip, TooltipTrigger } from "../tooltip/tooltip.js";
import { cx } from "../../../utils/cx.js";
/** The field label, for composing a custom React Aria field; it links up through React Aria slots. */
export const Label = ({ isInvalid, isRequired, tooltip, tooltipDescription, tooltipLabel, className, ...props }) => {
    return (_jsxs(AriaLabel
    // Used for conditionally hiding/showing the label element via CSS:
    // <Input label="Visible only on mobile" className="lg:**:data-label:hidden" />
    // or
    // <Input label="Visible only on mobile" className="lg:label:hidden" />
    , { "data-label": "true", ...props, className: cx("flex cursor-default items-center gap-0.5 text-sm font-medium text-secondary", className), children: [props.children, _jsx("span", { className: cx("hidden text-secondary", isRequired && "block", typeof isRequired === "undefined" && "group-required:block", isInvalid && "text-error-primary", typeof isInvalid === "undefined" && "group-invalid:text-error-primary"), children: "*" }), tooltip && (_jsx(Tooltip, { title: tooltip, description: tooltipDescription, placement: "top", children: _jsx(TooltipTrigger
                // `TooltipTrigger` inherits the disabled state from the parent form field
                // but we don't that. We want the tooltip be enabled even if the parent
                // field is disabled.
                , { 
                    // `TooltipTrigger` inherits the disabled state from the parent form field
                    // but we don't that. We want the tooltip be enabled even if the parent
                    // field is disabled.
                    isDisabled: false, "aria-label": tooltipLabel ?? tooltip, className: "cursor-pointer text-fg-quaternary outline-focus-ring transition hover:text-fg-quaternary_hover focus-visible:text-fg-quaternary_hover", children: _jsx(Help, { className: "size-4" }) }) }))] }));
};
Label.displayName = "Label";
