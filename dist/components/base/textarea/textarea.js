"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { TextArea as AriaTextArea, TextField as AriaTextField } from "react-aria-components";
import { HintText } from "../input/hint-text.js";
import { Label } from "../input/label.js";
import { cx } from "../../../utils/cx.js";
// The resize handle's two diagonal strokes, drawn with gradients so they take the
// `border-primary` token and switch with the theme. Each gradient fills a square whose
// anti-diagonal is one stroke: (2,2)–(10,10) and (7,7)–(11,11) on an 18-unit grid.
const resizeStroke = "linear-gradient(to bottom right, transparent calc(50% - 0.5px), var(--color-border-primary) calc(50% - 0.5px), var(--color-border-primary) calc(50% + 0.5px), transparent calc(50% + 0.5px))";
const resizeHandleBg = `${resizeStroke}, ${resizeStroke}`;
/** The `<textarea>` alone, for composing a custom React Aria field. */
export const TextAreaBase = ({ className, ...props }) => {
    return (_jsx(AriaTextArea, { ...props, style: { "--resize-handle-bg": resizeHandleBg }, className: (state) => cx("w-full scroll-py-3 rounded-md bg-primary text-primary ring-1 ring-primary transition ring-inset placeholder:text-placeholder autofill:rounded-md autofill:text-primary focus:outline-hidden", 
        // One size (2026-11-27), matching the sm Input field: Text sm, 12px padding.
        "p-3 text-sm max-md:text-md/5", 
        // Resize handle
        "[&::-webkit-resizer]:bg-(image:--resize-handle-bg) [&::-webkit-resizer]:[background-size:44.44%_44.44%,22.22%_22.22%] [&::-webkit-resizer]:[background-position:20%_20%,50%_50%] [&::-webkit-resizer]:bg-no-repeat", state.isFocused && !state.isDisabled && "ring-2 ring-brand", state.isDisabled && "cursor-not-allowed bg-disabled_subtle text-disabled ring-disabled", state.isInvalid && "ring-error_subtle", state.isInvalid && state.isFocused && "ring-2 ring-error", typeof className === "function" ? className(state) : className) }));
};
TextAreaBase.displayName = "TextAreaBase";
/** A multi-line text field with label, hint and tooltip. */
export const TextArea = ({ label, hint, tooltip, textAreaRef, hideRequiredIndicator, textAreaClassName, placeholder, className, rows, cols, ...props }) => {
    return (_jsx(AriaTextField, { ...props, className: (state) => cx("group flex h-max w-full flex-col items-start justify-start gap-1.5", typeof className === "function" ? className(state) : className), children: ({ isInvalid, isRequired }) => (_jsxs(_Fragment, { children: [label && (_jsx(Label, { isRequired: hideRequiredIndicator ? !hideRequiredIndicator : isRequired, tooltip: tooltip, children: label })), _jsx(TextAreaBase, { placeholder: placeholder, className: textAreaClassName, ref: textAreaRef, rows: rows, cols: cols }), hint && (_jsx(HintText, { isInvalid: isInvalid, size: "sm", children: hint }))] })) }));
};
TextArea.displayName = "TextArea";
