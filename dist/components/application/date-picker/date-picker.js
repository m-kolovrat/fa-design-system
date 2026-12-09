"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { getLocalTimeZone, today } from "@internationalized/date";
import { useControlledState } from "@react-stately/utils";
import { Calendar as CalendarIcon } from "fa-icons";
import { useDateFormatter } from "react-aria";
import { DatePicker as AriaDatePicker, Dialog as AriaDialog, Group as AriaGroup, Popover as AriaPopover } from "react-aria-components";
import { Button } from "../../base/buttons/button.js";
import { Label } from "../../base/input/label.js";
import { useBreakpoint } from "../../../hooks/use-breakpoint.js";
import { cx } from "../../../utils/cx.js";
import { mergeDatePickerLabels } from "../../../utils/strings.js";
import { Calendar } from "./calendar.js";
const defaultHighlightedDates = [today(getLocalTimeZone())];
/** A button that opens a calendar popover with Cancel / Apply, for picking one date. */
export const DatePicker = ({ label, labels: labelsProp, value: valueProp, defaultValue, onChange, onApply, onCancel, onOpenChange, size = "sm", highlightedDates = defaultHighlightedDates, className, ...props }) => {
    const labels = mergeDatePickerLabels(labelsProp);
    // Figma _Date picker menu: Cancel and Apply are sm (36px, level with the date inputs) on desktop, md on mobile for a larger tap target.
    const footerButtonSize = useBreakpoint("md") ? "sm" : "md";
    const formatter = useDateFormatter({
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    // `value` is the committed date; `draft` holds the calendar's selection while the popover is
    // open (undefined when closed), so Cancel, Escape or a click outside drop it.
    const [value, setValue] = useControlledState(valueProp, defaultValue || null, onChange);
    const [draft, setDraft] = useState(undefined);
    const pickerValue = draft === undefined ? value : draft;
    const formattedDate = value ? formatter.format(value.toDate(getLocalTimeZone())) : labels.empty;
    return (_jsxs(AriaDatePicker, { "aria-label": label ? undefined : labels.date, shouldCloseOnSelect: false, ...props, value: pickerValue, onChange: setDraft, onOpenChange: (isOpen) => {
            if (!isOpen)
                setDraft(undefined);
            onOpenChange?.(isOpen);
        }, className: (state) => cx(label && "flex flex-col items-start gap-1.5", typeof className === "function" ? className(state) : className), children: [label && _jsx(Label, { children: label }), _jsx(AriaGroup, { children: _jsx(Button, { size: size, color: "secondary", iconLeading: CalendarIcon, children: formattedDate }) }), _jsx(AriaPopover, { offset: 8, placement: "bottom right", className: ({ isEntering, isExiting }) => cx("origin-(--trigger-anchor-point) will-change-transform", isEntering &&
                    "duration-moderate ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5", isExiting &&
                    "duration-fast ease-out animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5"), children: _jsx(AriaDialog, { "aria-label": label ?? labels.date, className: "rounded-2xl bg-primary shadow-xl ring ring-secondary_alt", children: ({ close }) => (_jsxs(_Fragment, { children: [_jsx("div", { className: "flex px-6 py-5", children: _jsx(Calendar, { highlightedDates: highlightedDates }) }), _jsxs("div", { className: "grid grid-cols-2 gap-3 border-t border-secondary p-4", children: [_jsx(Button, { size: footerButtonSize, color: "secondary", onClick: () => {
                                            onCancel?.();
                                            close();
                                        }, children: labels.cancel }), _jsx(Button, { size: footerButtonSize, color: "primary", onClick: () => {
                                            setValue(pickerValue);
                                            onApply?.(pickerValue);
                                            close();
                                        }, children: labels.apply })] })] })) }) })] }));
};
