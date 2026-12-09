"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useId, useRef, useState } from "react";
import { ChevronDown, Search } from "fa-icons";
import { useFilter } from "react-aria";
import { Autocomplete as AriaAutocomplete, Button as AriaButton, Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Input as AriaInput, ListBox as AriaListBox, Popover as AriaPopover, SearchField as AriaSearchField, } from "react-aria-components";
import { Button } from "../buttons/button.js";
import { HintText } from "../input/hint-text.js";
import { Label } from "../input/label.js";
import { FeaturedIcon } from "../../foundations/featured-icon/featured-icon.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
import { SelectItem } from "./select-item.js";
import { styles } from "./select-shared.js";
const searchStyles = { wrapper: "py-1", root: "px-3 py-2 gap-2 *:data-icon:size-4", text: "text-sm max-md:text-md/5" };
const MultiSelectFooter = ({ onReset, onSelectAll, labels: labelsProp, className }) => {
    const labels = { ...strings.multiSelect, ...labelsProp };
    return (_jsxs("div", { className: cx("flex items-center justify-between border-t border-secondary p-3", className), children: [_jsx(Button, { size: "sm", color: "secondary", onClick: onReset, children: labels.reset }), _jsx(Button, { size: "sm", color: "secondary", onClick: onSelectAll, children: labels.selectAll })] }));
};
const MultiSelectEmptyState = ({ title = strings.multiSelect.noResults, description = strings.multiSelect.noResultsDescription, onClearSearch, clearSearchLabel = strings.multiSelect.clearSearch, className, }) => (_jsxs("div", { className: cx("flex flex-col items-center gap-3 px-4 py-4", className), children: [_jsxs("div", { className: "flex flex-col items-center gap-3", children: [_jsx(FeaturedIcon, { icon: Search, size: "sm", color: "gray", theme: "modern" }), _jsxs("div", { className: "flex flex-col items-center gap-0.5 text-center text-sm", children: [_jsx("p", { className: "font-semibold text-primary", children: title }), _jsx("p", { className: "text-tertiary", children: description })] })] }), onClearSearch && (_jsx(Button, { size: "sm", color: "link-color", onClick: onClearSearch, children: clearSearchLabel }))] }));
const MultiSelectRoot = ({ items, children, selectedKeys, defaultSelectedKeys, onSelectionChange, isDisabled, isRequired, isInvalid, placeholder: placeholderProp, label, hint, tooltip, hideRequiredIndicator, popoverClassName, className, onReset, onSelectAll, showFooter = true, showSearch = true, emptyStateTitle, emptyStateDescription, selectedCountFormatter, supportingText, labels: labelsProp, }) => {
    const labels = { ...strings.multiSelect, ...labelsProp };
    const placeholder = placeholderProp ?? labels.placeholder;
    const { contains } = useFilter({ sensitivity: "base" });
    const [searchValue, setSearchValue] = useState("");
    const triggerRef = useRef(null);
    const [popoverWidth, setPopoverWidth] = useState("");
    const onResize = useCallback(() => {
        if (!triggerRef.current)
            return;
        const rect = triggerRef.current.getBoundingClientRect();
        setPopoverWidth(rect.width + "px");
    }, []);
    const id = useId();
    const labelId = `multi-select-label-${id}`;
    const valueId = `multi-select-value-${id}`;
    const hintId = `multi-select-hint-${id}`;
    // Uncontrolled use keeps its own selection, so the trigger count and the footer work either way.
    const [uncontrolledKeys, setUncontrolledKeys] = useState(defaultSelectedKeys ?? new Set());
    const isControlled = selectedKeys !== undefined;
    const currentKeys = isControlled ? selectedKeys : uncontrolledKeys;
    const setSelection = useCallback((keys) => {
        if (!isControlled)
            setUncontrolledKeys(keys);
        onSelectionChange?.(keys);
    }, [isControlled, onSelectionChange]);
    const handleReset = useCallback(() => {
        setSelection(new Set());
        onReset?.();
    }, [setSelection, onReset]);
    const handleSelectAll = useCallback(() => {
        setSelection(items ? new Set(items.filter((item) => !item.isDisabled).map((item) => item.id)) : "all");
        onSelectAll?.();
    }, [setSelection, items, onSelectAll]);
    const selectedCount = currentKeys === "all" ? (items?.length ?? 0) : currentKeys.size;
    const hasSelection = selectedCount > 0;
    const handleClearSearch = useCallback(() => {
        setSearchValue("");
    }, []);
    return (_jsx(_Fragment, { children: _jsxs("div", { className: cx("flex flex-col gap-1.5", className), children: [label && (_jsx(Label, { id: labelId, isRequired: hideRequiredIndicator ? false : isRequired, isInvalid: isInvalid, tooltip: tooltip, children: label })), _jsxs(AriaDialogTrigger, { children: [_jsx(AriaButton, { ref: triggerRef, isDisabled: isDisabled, onClick: onResize, "aria-labelledby": label ? `${labelId} ${valueId}` : undefined, "aria-describedby": hint ? hintId : undefined, "aria-invalid": isInvalid || undefined, "aria-required": isRequired || undefined, className: (state) => cx("relative flex w-full cursor-pointer items-center rounded-md bg-primary shadow-xs ring-1 ring-primary outline-hidden transition ring-inset", (state.isFocusVisible || state.isPressed) && "ring-2 ring-brand", isInvalid && "ring-error_subtle", isInvalid && (state.isFocusVisible || state.isPressed) && "ring-2 ring-error", state.isDisabled && "cursor-not-allowed bg-disabled_subtle shadow-none ring-disabled [&_span]:text-disabled"), children: _jsxs("span", { id: valueId, className: cx("flex w-full items-center truncate text-left", styles.root, "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary"), children: [hasSelection ? (_jsxs("span", { className: cx("flex items-center", styles.textContainer), children: [_jsx("span", { className: cx("font-medium text-primary", styles.text), children: selectedCountFormatter ? selectedCountFormatter(selectedCount) : labels.selectedCount(selectedCount) }), supportingText && _jsx("span", { className: cx("text-tertiary", styles.text), children: supportingText })] })) : (_jsx("span", { className: cx("text-placeholder", styles.text), children: placeholder })), _jsx(ChevronDown, { "aria-hidden": "true", className: "ml-auto size-4 shrink-0 text-fg-quaternary" })] }) }), _jsx(AriaPopover, { placement: "bottom", offset: 4, containerPadding: 0, style: { width: popoverWidth || undefined }, className: (state) => cx("w-(--trigger-width) origin-(--trigger-anchor-point) overflow-hidden rounded-md bg-primary shadow-lg ring-1 ring-secondary_alt outline-hidden will-change-transform", state.isEntering &&
                                "duration-moderate ease-out animate-in fade-in placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5", state.isExiting &&
                                "duration-fast ease-out animate-out fade-out placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5", popoverClassName), children: _jsxs(AriaDialog, { className: "outline-hidden", children: [_jsxs(AriaAutocomplete, { filter: contains, inputValue: searchValue, onInputChange: setSearchValue, children: [showSearch && (_jsx("div", { className: cx("border-b border-secondary", searchStyles.wrapper), children: _jsx(AriaSearchField, { "aria-label": labels.search, value: searchValue, onChange: setSearchValue, autoFocus: true, children: _jsxs("div", { className: cx("flex items-center", searchStyles.root), children: [_jsx(Search, { "data-icon": true, "aria-hidden": "true", className: "shrink-0 text-fg-quaternary" }), _jsx(AriaInput, { placeholder: labels.search, className: cx("w-full appearance-none bg-transparent text-primary caret-alpha-black/90 outline-hidden placeholder:text-placeholder", searchStyles.text) })] }) }) })), _jsx(AriaListBox, { "aria-label": label || labels.options, items: items, selectionMode: "multiple", selectedKeys: currentKeys, onSelectionChange: setSelection, renderEmptyState: () => (_jsx(MultiSelectEmptyState, { title: emptyStateTitle ?? labels.noResults, description: emptyStateDescription ?? labels.noResultsDescription, clearSearchLabel: labels.clearSearch, onClearSearch: searchValue ? handleClearSearch : undefined })), className: cx("overflow-y-auto py-1 outline-hidden", "max-h-68"), children: children })] }), showFooter && _jsx(MultiSelectFooter, { onReset: handleReset, onSelectAll: handleSelectAll, labels: labels })] }) })] }), hint && (_jsx(HintText, { id: hintId, isInvalid: isInvalid, className: "text-xs", children: hint }))] }) }));
};
const MultiSelect = MultiSelectRoot;
MultiSelect.Item = SelectItem;
MultiSelect.Footer = MultiSelectFooter;
MultiSelect.EmptyState = MultiSelectEmptyState;
export { MultiSelect };
