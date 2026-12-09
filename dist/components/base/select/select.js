"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { isValidElement } from "react";
import { ChevronDown } from "fa-icons";
import { Button as AriaButton, ListBox as AriaListBox, Select as AriaSelect, SelectValue as AriaSelectValue } from "react-aria-components";
import { Avatar } from "../avatar/avatar.js";
import { HintText } from "../input/hint-text.js";
import { Label } from "../input/label.js";
import { cx } from "../../../utils/cx.js";
import { isReactComponent } from "../../../utils/is-react-component.js";
import { strings } from "../../../utils/strings.js";
import { ComboBox } from "./combobox.js";
import { Popover } from "./popover.js";
import { SelectItem } from "./select-item.js";
import { styles } from "./select-shared.js";
export { styles } from "./select-shared.js";
const SelectValue = ({ isOpen, isFocused, isDisabled, isInvalid, placeholder, icon, ref }) => {
    return (_jsx(AriaButton, { ref: ref, className: cx("relative flex w-full cursor-pointer items-center rounded-md bg-primary shadow-xs ring-1 ring-primary outline-hidden transition ring-inset", (isFocused || isOpen) && "ring-2 ring-brand", isInvalid && "ring-error_subtle", isInvalid && (isFocused || isOpen) && "ring-2 ring-error", 
        // Figma Select State=Disabled: bg-disabled_subtle, border-disabled, text-disabled value.
        isDisabled && "cursor-not-allowed bg-disabled_subtle shadow-none ring-disabled [&_p]:text-disabled"), children: _jsx(AriaSelectValue, { className: cx("flex h-max w-full items-center justify-start truncate text-left align-middle", styles.root, 
            // Icon styles
            "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary"), children: (state) => {
                const selectedItem = state.selectedItems[0];
                const Icon = selectedItem?.icon || icon;
                return (_jsxs(_Fragment, { children: [selectedItem?.avatarUrl ? (_jsx(Avatar, { size: "xs", src: selectedItem.avatarUrl, alt: selectedItem.label, className: "size-5" })) : isReactComponent(Icon) ? (_jsx(Icon, { "data-icon": true, "aria-hidden": "true" })) : isValidElement(Icon) ? (Icon) : null, selectedItem ? (_jsxs("section", { className: cx("flex w-full truncate", styles.textContainer), children: [_jsx("p", { className: cx("max-w-full shrink-0 truncate font-medium text-primary", styles.text), children: selectedItem?.label }), selectedItem?.supportingText && (_jsx("p", { className: cx("min-w-0 truncate text-tertiary", styles.text), children: selectedItem?.supportingText }))] })) : (_jsx("p", { className: cx("text-placeholder", styles.text), children: placeholder })), _jsx(ChevronDown, { "aria-hidden": "true", className: "ml-auto size-4 shrink-0 text-fg-quaternary" })] }));
            } }) }));
};
const SelectComponent = ({ placeholder = strings.select.placeholder, icon, children, items, label, hint, tooltip, hideRequiredIndicator, className, ...rest }) => {
    return (_jsx(_Fragment, { children: _jsx(AriaSelect, { ...rest, className: (state) => cx("flex flex-col gap-1.5", typeof className === "function" ? className(state) : className), children: (state) => (_jsxs(_Fragment, { children: [label && (_jsx(Label, { isRequired: hideRequiredIndicator ? false : state.isRequired, tooltip: tooltip, children: label })), _jsx(SelectValue, { ...state, placeholder, icon: icon }), _jsx(Popover, { className: rest.popoverClassName, children: _jsx(AriaListBox, { items: items, className: "size-full outline-hidden", children: children }) }), hint && (_jsx(HintText, { isInvalid: state.isInvalid, className: "text-xs", children: hint }))] })) }) }));
};
// Named `Select` (not `_Select`) so the Docs props table is labelled Select.
/** A field that opens a list to pick one value from. `Select.ComboBox` adds typing to filter; items are `Select.Item`. */
const Select = SelectComponent;
Select.ComboBox = ComboBox;
Select.Item = SelectItem;
export { Select };
