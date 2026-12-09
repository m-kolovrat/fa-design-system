"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { isValidElement, useCallback, useContext, useRef, useState } from "react";
import { Search } from "fa-icons";
import { ComboBox as AriaComboBox, Group as AriaGroup, Input as AriaInput, ListBox as AriaListBox, ComboBoxStateContext } from "react-aria-components";
import { HintText } from "../input/hint-text.js";
import { Label } from "../input/label.js";
import { Popover } from "./popover.js";
import { styles } from "./select-shared.js";
import { useResizeObserver } from "../../../hooks/use-resize-observer.js";
import { cx } from "../../../utils/cx.js";
import { isReactComponent } from "../../../utils/is-react-component.js";
import { strings } from "../../../utils/strings.js";
const ComboBoxValue = ({ shortcut, placeholder, shortcutClassName, icon: IconProp, ref, ...otherProps }) => {
    const state = useContext(ComboBoxStateContext);
    const value = state?.selectedItem?.value || null;
    const inputValue = state?.inputValue || null;
    const first = inputValue?.split(value?.supportingText)?.[0] || "";
    const last = inputValue?.split(first)[1];
    return (_jsxs(AriaGroup, { ref: ref, ...otherProps, className: ({ isFocusWithin, isDisabled }) => cx("relative flex w-full items-center gap-2 rounded-md bg-primary shadow-xs ring-1 ring-primary outline-hidden transition-shadow ring-inset", isDisabled && "cursor-not-allowed bg-disabled_subtle shadow-none ring-disabled [&_input]:text-disabled [&_p]:text-disabled", 
        // Invalid: the ComboBox root carries `data-invalid`
        "in-data-invalid:ring-error_subtle", isFocusWithin && "ring-2 ring-brand in-data-invalid:ring-error", 
        // Icon styles
        "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary", styles.root), children: [isReactComponent(IconProp) ? (_jsx(IconProp, { "data-icon": true, className: "pointer-events-none", "aria-hidden": "true" })) : isValidElement(IconProp) ? (IconProp) : (_jsx(Search, { "data-icon": true, className: "pointer-events-none", "aria-hidden": "true" })), _jsxs("div", { className: "relative flex w-full items-center", children: [inputValue && (_jsxs("span", { className: cx("absolute top-1/2 z-0 inline-flex w-full -translate-y-1/2 truncate", styles.textContainer), "aria-hidden": "true", children: [_jsx("p", { className: cx("font-medium text-primary", styles.text), children: first }), last && _jsx("p", { className: cx("-ml-0.75 text-tertiary", styles.text), children: last })] })), _jsx(AriaInput, { placeholder: placeholder, className: cx("z-10 w-full appearance-none bg-transparent text-transparent caret-alpha-black/90 placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed", styles.text) })] }), shortcut && (_jsx("div", { className: cx("absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex", styles.shortcut, shortcutClassName), children: _jsx("span", { className: "pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset", "aria-hidden": "true", children: "\u2318K" }) }))] }));
};
/** A select you can type in to filter the options (`Select.ComboBox`). */
export const ComboBox = ({ placeholder = strings.select.searchPlaceholder, shortcut = true, children, items, shortcutClassName, icon, hideRequiredIndicator, ...otherProps }) => {
    const placeholderRef = useRef(null);
    const [popoverWidth, setPopoverWidth] = useState("");
    // Resize observer for popover width
    const onResize = useCallback(() => {
        if (!placeholderRef.current)
            return;
        const divRect = placeholderRef.current?.getBoundingClientRect();
        setPopoverWidth(divRect.width + "px");
    }, [placeholderRef, setPopoverWidth]);
    useResizeObserver({
        ref: placeholderRef,
        box: "border-box",
        onResize,
    });
    return (_jsx(_Fragment, { children: _jsx(AriaComboBox, { menuTrigger: "focus", ...otherProps, children: (state) => (_jsxs("div", { className: "flex flex-col gap-1.5", children: [otherProps.label && (_jsx(Label, { isRequired: hideRequiredIndicator ? false : state.isRequired, tooltip: otherProps.tooltip, children: otherProps.label })), _jsx(ComboBoxValue, { ref: placeholderRef, placeholder: placeholder, shortcut: shortcut, shortcutClassName: shortcutClassName, icon: icon, 
                        // This is a workaround to correctly calculating the trigger width
                        // while using ResizeObserver wasn't 100% reliable.
                        onFocus: onResize, onPointerEnter: onResize }), _jsx(Popover, { triggerRef: placeholderRef, style: { width: popoverWidth }, className: otherProps.popoverClassName, children: _jsx(AriaListBox, { items: items, className: "size-full outline-hidden", children: children }) }), otherProps.hint && (_jsx(HintText, { isInvalid: state.isInvalid, className: "text-xs", children: otherProps.hint }))] })) }) }));
};
