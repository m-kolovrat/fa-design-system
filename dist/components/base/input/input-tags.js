"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useId, useRef, useState } from "react";
import { Help, Info } from "fa-icons";
import { Group as AriaGroup, Input as AriaInput } from "react-aria-components";
import { HintText } from "./hint-text.js";
import { Label } from "./label.js";
import { Tag, TagGroup, TagList } from "../tags/tags.js";
import { Tooltip, TooltipTrigger } from "../tooltip/tooltip.js";
import { cx, sortCx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
/** Free-text tags inside the field: Enter adds one, Backspace on an empty field moves to the last tag. */
export const InputTags = ({ label, hint, tooltip, placeholder, isRequired, isDisabled, isInvalid, allowDuplicates = false, maxTags, value, defaultValue, onChange, onTagAdded, onTagRemoved, validate, className, hideRequiredIndicator, }) => {
    const id = useId();
    const inputId = `input-tags-${id}`;
    const hintId = `input-tags-hint-${id}`;
    const isControlled = value !== undefined;
    const idCounter = useRef(0);
    const nextId = () => idCounter.current++;
    const inputRef = useRef(null);
    const tagGroupRef = useRef(null);
    const [inputValue, setInputValue] = useState("");
    const [internalEntries, setInternalEntries] = useState(() => (defaultValue ?? []).map((label) => ({ id: nextId(), label })));
    // For controlled mode, maintain stable IDs across renders so React keys don't shift
    const prevControlledValue = useRef([]);
    const controlledEntries = useRef([]);
    const entries = (() => {
        if (!isControlled)
            return internalEntries;
        const prev = prevControlledValue.current;
        if (prev === value)
            return controlledEntries.current;
        // Reconcile: reuse existing IDs for tags that haven't changed position,
        // assign new IDs only for genuinely new entries
        const oldEntries = controlledEntries.current;
        const newEntries = [];
        const usedOldIndices = new Set();
        for (const label of value) {
            // Try to find a matching old entry (same label, not yet used)
            const oldIndex = oldEntries.findIndex((e, i) => e.label === label && !usedOldIndices.has(i));
            if (oldIndex !== -1) {
                usedOldIndices.add(oldIndex);
                newEntries.push(oldEntries[oldIndex]);
            }
            else {
                newEntries.push({ id: nextId(), label });
            }
        }
        prevControlledValue.current = value;
        controlledEntries.current = newEntries;
        return newEntries;
    })();
    const tags = entries.map((e) => e.label);
    const addTag = useCallback((text) => {
        const trimmed = text.trim();
        if (!trimmed)
            return false;
        if (!allowDuplicates && tags.includes(trimmed))
            return false;
        if (maxTags && tags.length >= maxTags)
            return false;
        if (validate && !validate(trimmed))
            return false;
        const newEntry = { id: nextId(), label: trimmed };
        const newEntries = [...entries, newEntry];
        if (!isControlled) {
            setInternalEntries(newEntries);
        }
        onChange?.(newEntries.map((e) => e.label));
        onTagAdded?.(trimmed);
        return true;
    }, [tags, entries, isControlled, allowDuplicates, maxTags, validate, onChange, onTagAdded]);
    const removeTag = useCallback((id) => {
        const entry = entries.find((e) => e.id === id);
        if (!entry)
            return;
        const newEntries = entries.filter((e) => e.id !== id);
        if (!isControlled) {
            setInternalEntries(newEntries);
        }
        onChange?.(newEntries.map((e) => e.label));
        onTagRemoved?.(entry.label);
    }, [entries, isControlled, onChange, onTagRemoved]);
    const handleRemove = useCallback((keys) => {
        for (const key of keys) {
            removeTag(key);
        }
        if (entries.length - keys.size <= 0) {
            setTimeout(() => inputRef.current?.focus(), 0);
        }
    }, [removeTag, entries.length]);
    const focusLastTag = useCallback(() => {
        const tagEls = tagGroupRef.current?.querySelectorAll('[role="row"]');
        if (tagEls && tagEls.length > 0) {
            tagEls[tagEls.length - 1].focus();
        }
    }, []);
    const handleInputKeyDown = (event) => {
        const input = event.currentTarget;
        const isCaretAtStart = input.selectionStart === 0 && input.selectionEnd === 0;
        switch (event.key) {
            case "Enter":
                event.preventDefault();
                if (addTag(inputValue)) {
                    setInputValue("");
                }
                break;
            case "Backspace":
                if (isCaretAtStart && inputValue === "") {
                    focusLastTag();
                }
                break;
            case "ArrowLeft":
                if (isCaretAtStart) {
                    focusLastTag();
                }
                break;
        }
    };
    const handleTagGroupKeyDown = (event) => {
        if (event.key === "ArrowRight") {
            const tagEls = tagGroupRef.current?.querySelectorAll('[role="row"]');
            if (tagEls && tagEls.length > 0) {
                const lastTag = tagEls[tagEls.length - 1];
                if (document.activeElement === lastTag || lastTag.contains(document.activeElement)) {
                    inputRef.current?.focus();
                }
            }
        }
    };
    const isEmpty = entries.length === 0;
    const hasTrailingIcon = tooltip || isInvalid;
    // One size (Figma Input field Type=Tags, 2026-11-27): 36px, Text sm, sm tags.
    const styles = sortCx({
        root: cx("gap-2 px-3 py-2 text-sm max-md:text-md/5", !isEmpty && "py-1.5 pl-2", hasTrailingIcon && "pr-9"),
        iconTrailing: "right-3",
    });
    return (_jsxs("div", { className: cx("flex flex-col gap-1.5", className), children: [label && (_jsx(Label, { htmlFor: inputId, isRequired: hideRequiredIndicator ? false : isRequired, children: label })), _jsx(AriaGroup, { isDisabled: isDisabled, isInvalid: isInvalid, className: ({ isFocusWithin, isDisabled, isInvalid }) => cx("group/input relative flex w-full items-center rounded-md bg-primary ring-1 ring-primary outline-hidden transition ring-inset", isDisabled && "cursor-not-allowed bg-disabled_subtle ring-disabled", isFocusWithin && !isDisabled && "ring-2 ring-brand", isInvalid && !isFocusWithin && "ring-error_subtle", isInvalid && isFocusWithin && "ring-2 ring-error", styles.root), children: ({ isDisabled }) => (_jsxs(_Fragment, { children: [_jsxs("div", { className: cx("relative flex w-full flex-1 flex-row flex-wrap items-center justify-start gap-1.5"), children: [!isEmpty && (_jsx("div", { ref: tagGroupRef, onKeyDown: handleTagGroupKeyDown, className: "contents", children: _jsx(TagGroup, { label: label || strings.input.tags, size: "sm", onRemove: handleRemove, className: "contents", children: _jsx(TagList, { className: "flex flex-wrap gap-1.5 focus:outline-hidden", items: entries, children: (item) => (_jsx(Tag, { id: item.id, isDisabled: isDisabled, className: "focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-[-2px] focus-visible:outline-hidden", children: item.label })) }) }) })), _jsx("div", { className: "relative flex min-w-[20%] flex-1 flex-row items-center", children: _jsx(AriaInput, { ref: inputRef, id: inputId, "aria-describedby": hint ? hintId : undefined, "aria-invalid": isInvalid || undefined, "aria-required": isRequired || undefined, type: "text", value: inputValue, disabled: isDisabled, placeholder: isEmpty ? placeholder : undefined, onChange: (e) => setInputValue(e.target.value), onKeyDown: handleInputKeyDown, className: "w-full flex-[1_0_0] appearance-none bg-transparent text-ellipsis text-primary caret-alpha-black/90 outline-hidden placeholder:text-placeholder focus:outline-hidden disabled:cursor-not-allowed" }) })] }), tooltip && (_jsx(Tooltip, { title: tooltip, placement: "top", children: _jsx(TooltipTrigger, { "aria-label": tooltip, className: cx("absolute cursor-pointer text-fg-quaternary transition group-invalid/input:hidden hover:text-fg-quaternary_hover focus-visible:text-fg-quaternary_hover", styles.iconTrailing), children: _jsx(Help, { className: "size-4" }) }) })), _jsx(Info, { "aria-hidden": "true", className: cx("pointer-events-none absolute hidden size-4 text-fg-error-secondary group-invalid/input:block", styles.iconTrailing) })] })) }), hint && (_jsx(HintText, { id: hintId, isInvalid: isInvalid, className: "text-xs", children: hint }))] }));
};
