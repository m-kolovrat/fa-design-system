"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { Search } from "fa-icons";
import { FocusScope, useFilter, useFocusManager } from "react-aria";
import { ComboBox as AriaComboBox, Group as AriaGroup, Input as AriaInput, ListBox as AriaListBox, ComboBoxStateContext } from "react-aria-components";
import { useListData } from "react-stately";
import { Avatar } from "../avatar/avatar.js";
import { HintText } from "../input/hint-text.js";
import { Label } from "../input/label.js";
import { Popover } from "./popover.js";
import { styles } from "./select-shared.js";
import { TagCloseX } from "../tags/base-components/tag-close-x.js";
import { useResizeObserver } from "../../../hooks/use-resize-observer.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
import { SelectItem } from "./select-item.js";
const TagSelectContext = createContext({
    selectedKeys: [],
    selectedItems: {},
    onRemove: () => { },
    onInputChange: () => { },
});
export const TagSelectBase = ({ items, children, selectedItems, onItemCleared, onItemInserted, valueFormatter, shortcut, placeholder = strings.select.searchPlaceholder, icon, 
// Omit name to avoid conflicts with the `Select` component
name: _name, className, ...props }) => {
    const { contains } = useFilter({ sensitivity: "base" });
    const selectedKeys = selectedItems.items.map((item) => item.id);
    const filter = useCallback((item, filterText) => {
        return !selectedKeys.includes(item.id) && contains(item.label || item.supportingText || "", filterText);
    }, [contains, selectedKeys]);
    const accessibleList = useListData({
        initialItems: items,
        filter,
    });
    const onRemove = useCallback((keys) => {
        const key = keys.values().next().value;
        if (!key)
            return;
        selectedItems.remove(key);
        onItemCleared?.(key);
    }, [selectedItems, onItemCleared]);
    const onSelectionChange = (id) => {
        if (!id) {
            return;
        }
        const item = accessibleList.getItem(id);
        if (!item) {
            return;
        }
        if (!selectedKeys.includes(id)) {
            selectedItems.append(item);
            onItemInserted?.(id);
        }
        accessibleList.setFilterText("");
    };
    const onInputChange = (value) => {
        accessibleList.setFilterText(value);
    };
    const placeholderRef = useRef(null);
    const [popoverWidth, setPopoverWidth] = useState("");
    // Resize observer for popover width
    const onResize = useCallback(() => {
        if (!placeholderRef.current)
            return;
        let divRect = placeholderRef.current?.getBoundingClientRect();
        setPopoverWidth(divRect.width + "px");
    }, [placeholderRef, setPopoverWidth]);
    useResizeObserver({
        ref: placeholderRef,
        onResize: onResize,
        box: "border-box",
    });
    return (_jsx(TagSelectContext.Provider, { value: {
            selectedKeys,
            selectedItems,
            onInputChange,
            onRemove,
            valueFormatter,
        }, children: _jsx(_Fragment, { children: _jsx(AriaComboBox, { allowsEmptyCollection: true, menuTrigger: "focus", items: accessibleList.items, onInputChange: onInputChange, inputValue: accessibleList.filterText, 
                // This keeps the combobox popover open and the input value unchanged when an item is selected.
                value: null, onChange: onSelectionChange, className: (state) => cx("flex flex-col gap-1.5", typeof className === "function" ? className(state) : className), ...props, children: (state) => (_jsxs(_Fragment, { children: [props.label && (_jsx(Label, { isRequired: state.isRequired, tooltip: props.tooltip, children: props.label })), _jsx(TagSelectTagsValue, { shortcut: shortcut, ref: placeholderRef, placeholder: placeholder, icon: icon, 
                            // This is a workaround to correctly calculating the trigger width
                            // while using ResizeObserver wasn't 100% reliable.
                            onFocus: onResize, onPointerEnter: onResize }), _jsx(Popover, { triggerRef: placeholderRef, style: { width: popoverWidth }, className: props?.popoverClassName, children: _jsx(AriaListBox, { selectionMode: "multiple", className: "size-full outline-hidden", children: children }) }), props.hint && (_jsx(HintText, { isInvalid: state.isInvalid, className: "text-xs", children: props.hint }))] })) }) }) }));
};
const InnerTagSelect = ({ isDisabled, shortcut, shortcutClassName, placeholder }) => {
    const focusManager = useFocusManager();
    const tagSelectContext = useContext(TagSelectContext);
    const comboBoxStateContext = useContext(ComboBoxStateContext);
    const handleInputKeyDown = (event) => {
        const isCaretAtStart = event.currentTarget.selectionStart === 0 && event.currentTarget.selectionEnd === 0;
        if (!isCaretAtStart && event.currentTarget.value !== "") {
            return;
        }
        switch (event.key) {
            case "Backspace":
            case "ArrowLeft":
                focusManager?.focusPrevious({ wrap: false, tabbable: false });
                break;
            case "ArrowRight":
                focusManager?.focusNext({ wrap: false, tabbable: false });
                break;
        }
    };
    // Ensure dropdown opens on click even if input is already focused
    const handleInputMouseDown = (_event) => {
        if (comboBoxStateContext && !comboBoxStateContext.isOpen) {
            comboBoxStateContext.open();
        }
    };
    const handleTagKeyDown = (event, value) => {
        // Do nothing when tab is clicked to move focus from the tag to the input element.
        if (event.key === "Tab") {
            return;
        }
        event.preventDefault();
        const isFirstTag = tagSelectContext?.selectedItems?.items?.[0]?.id === value;
        switch (event.key) {
            case " ":
            case "Enter":
            case "Backspace":
                if (isFirstTag) {
                    focusManager?.focusNext({ wrap: false, tabbable: false });
                }
                else {
                    focusManager?.focusPrevious({ wrap: false, tabbable: false });
                }
                tagSelectContext.onRemove(new Set([value]));
                break;
            case "ArrowLeft":
                focusManager?.focusPrevious({ wrap: false, tabbable: false });
                break;
            case "ArrowRight":
                focusManager?.focusNext({ wrap: false, tabbable: false });
                break;
            case "Escape":
                comboBoxStateContext?.close();
                break;
        }
    };
    const isSelectionEmpty = tagSelectContext?.selectedItems?.items?.length === 0;
    return (_jsxs("div", { className: "relative flex w-full min-w-0 flex-1 flex-row flex-wrap items-center justify-start gap-1.5", children: [!isSelectionEmpty &&
                tagSelectContext?.selectedItems?.items?.map((value) => (_jsxs("span", { className: cx("flex min-w-0 items-center rounded-sm bg-primary px-1 py-0.75 ring-1 ring-primary ring-inset"), children: [_jsx(Avatar, { size: "xs", alt: value?.label, src: value?.avatarUrl, className: "size-4" }), _jsx("p", { className: cx("ml-1 truncate text-xs font-medium whitespace-nowrap text-secondary select-none"), children: tagSelectContext.valueFormatter ? tagSelectContext.valueFormatter(value) : value?.label }), _jsx(TagCloseX, { size: "sm", isDisabled: isDisabled, className: "ml-0.75", 
                            // For workaround, onKeyDown is added to the button
                            onKeyDown: (event) => handleTagKeyDown(event, value.id), onPress: () => tagSelectContext.onRemove(new Set([value.id])) })] }, value.id))), _jsxs("div", { className: cx("relative flex min-w-12 flex-1 flex-row items-center", !isSelectionEmpty && "ml-0.5", shortcut && "min-w-[30%]"), children: [_jsx(AriaInput, { placeholder: placeholder, onKeyDown: handleInputKeyDown, onMouseDown: handleInputMouseDown, className: cx("w-full flex-[1_0_0] appearance-none bg-transparent text-ellipsis text-primary caret-alpha-black/90 outline-hidden placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed", styles.text) }), shortcut && (_jsx("div", { "aria-hidden": "true", className: cx("absolute inset-y-0.5 right-0.5 z-10 hidden items-center rounded-r-[inherit] bg-linear-to-r from-transparent to-bg-primary to-40% pl-8 md:flex", shortcutClassName, styles.shortcut), children: _jsx("span", { className: cx("pointer-events-none rounded px-1 py-px text-xs font-medium text-quaternary ring-1 ring-secondary select-none ring-inset", isDisabled && "bg-transparent"), children: "\u2318K" }) }))] })] }));
};
export const TagSelectTagsValue = ({ shortcut, placeholder, shortcutClassName, icon: Icon = Search, 
// Omit this prop to avoid invalid HTML attribute warning
isDisabled: _isDisabled, ...otherProps }) => {
    const tagSelectContext = useContext(TagSelectContext);
    const selectedItemsCount = tagSelectContext.selectedKeys.length;
    return (_jsx(AriaGroup, { ...otherProps, className: ({ isFocusWithin, isDisabled }) => cx("relative flex w-full items-center rounded-md bg-primary shadow-xs ring-1 ring-primary outline-hidden transition ring-inset", isDisabled && "cursor-not-allowed bg-disabled_subtle shadow-none ring-disabled [&_input]:text-disabled", isFocusWithin && "ring-2 ring-brand", 
        // Icon styles
        "*:data-icon:shrink-0 *:data-icon:text-fg-quaternary", styles.root, 
        // Overwrite vertical padding when there are selected items
        // to prevent height jump because the tags are taller than the input text.
        selectedItemsCount > 0 && "py-1.5"), children: ({ isDisabled }) => (_jsxs(_Fragment, { children: [Icon && _jsx(Icon, { "data-icon": true, className: "pointer-events-none" }), _jsx(FocusScope, { contain: false, autoFocus: false, restoreFocus: false, children: _jsx(InnerTagSelect, { isDisabled: isDisabled, shortcut: shortcut, shortcutClassName: shortcutClassName, placeholder: placeholder }) })] })) }));
};
/** A combo box whose chosen items show as removable tags inside the field. Items are `TagSelect.Item`. */
const TagSelect = TagSelectBase;
TagSelect.Item = SelectItem;
export { TagSelect };
