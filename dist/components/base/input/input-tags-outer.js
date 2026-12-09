"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useId, useRef, useState } from "react";
import { HintText } from "./hint-text.js";
import { InputBase } from "./input.js";
import { Label } from "./label.js";
import { Tag, TagGroup, TagList } from "../tags/tags.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
/** Like `InputTags`, with the tags listed below the field. */
export const InputTagsOuter = ({ label, hint, tooltip, placeholder, isRequired, isDisabled, isInvalid, allowDuplicates = false, maxTags, value, defaultValue, onChange, onTagAdded, onTagRemoved, validate, className, hideRequiredIndicator, }) => {
    const id = useId();
    const inputId = `input-tags-outer-${id}`;
    const hintId = `input-tags-outer-hint-${id}`;
    const isControlled = value !== undefined;
    const idCounter = useRef(0);
    const nextId = () => `tag-${idCounter.current++}`;
    const [inputValue, setInputValue] = useState("");
    const [internalEntries, setInternalEntries] = useState(() => (defaultValue ?? []).map((label) => ({ id: nextId(), label })));
    const prevControlledValue = useRef([]);
    const controlledEntries = useRef([]);
    const entries = (() => {
        if (!isControlled)
            return internalEntries;
        const prev = prevControlledValue.current;
        if (prev === value)
            return controlledEntries.current;
        const oldEntries = controlledEntries.current;
        const newEntries = [];
        const usedOldIndices = new Set();
        for (const label of value) {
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
            removeTag(key.toString());
        }
    }, [removeTag]);
    const handleInputKeyDown = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            if (addTag(inputValue)) {
                setInputValue("");
            }
        }
    };
    return (_jsxs("div", { className: cx("flex flex-col gap-1.5", className), children: [_jsxs("div", { className: "flex flex-col gap-1.5", children: [label && (_jsx(Label, { htmlFor: inputId, isRequired: hideRequiredIndicator ? false : isRequired, children: label })), _jsx(InputBase, { id: inputId, "aria-describedby": hint ? hintId : undefined, "aria-invalid": isInvalid || undefined, "aria-required": isRequired || undefined, tooltip: tooltip, placeholder: placeholder, isInvalid: isInvalid, isDisabled: isDisabled, value: inputValue, onChange: (e) => setInputValue(e.currentTarget.value), onKeyDown: handleInputKeyDown })] }), entries.length > 0 && (_jsx(TagGroup, { label: label || strings.input.tags, size: "sm", onRemove: handleRemove, children: _jsx(TagList, { className: "flex flex-wrap gap-1.5 focus:outline-hidden", items: entries, children: (item) => (_jsx(Tag, { id: item.id, isDisabled: isDisabled, children: item.label })) }) })), hint && (_jsx(HintText, { id: hintId, isInvalid: isInvalid, className: "text-xs", children: hint }))] }));
};
