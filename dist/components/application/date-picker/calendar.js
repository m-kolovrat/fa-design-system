"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Fragment, useState } from "react";
import { getLocalTimeZone, today } from "@internationalized/date";
import { ChevronLeft, ChevronRight } from "fa-icons";
import { Calendar as AriaCalendar, CalendarContext as AriaCalendarContext, CalendarGrid as AriaCalendarGrid, CalendarGridBody as AriaCalendarGridBody, CalendarGridHeader as AriaCalendarGridHeader, CalendarHeaderCell as AriaCalendarHeaderCell, Heading as AriaHeading, useSlottedContext, } from "react-aria-components";
import { Button } from "../../base/buttons/button.js";
import { InputDateBase } from "../../base/input/input-date.js";
import { cx } from "../../../utils/cx.js";
import { mergeDatePickerLabels } from "../../../utils/strings.js";
import { CalendarCell } from "./cell.js";
export const CalendarContextProvider = ({ children }) => {
    const [value, setValue] = useState(null);
    const [focusedValue, onFocusChange] = useState();
    // React Aria's Calendar context widened `onChange` to support multiple selection
    // (`selectionMode="multiple"`). This calendar is single-select, so collapse any
    // array value down to the first entry.
    const onChange = (next) => {
        setValue(Array.isArray(next) ? (next[0] ?? null) : next);
    };
    return _jsx(AriaCalendarContext.Provider, { value: { value, onChange, focusedValue, onFocusChange }, children: children });
};
/** A one-month calendar, for inline use or inside a custom picker. */
export const Calendar = ({ highlightedDates, className, children, labels: labelsProp, ...props }) => {
    const labels = mergeDatePickerLabels(labelsProp);
    const context = useSlottedContext(AriaCalendarContext);
    const ContextWrapper = context ? Fragment : CalendarContextProvider;
    return (_jsx(ContextWrapper, { children: _jsx(AriaCalendar, { ...props, className: (state) => cx("flex flex-col gap-3", typeof className === "function" ? className(state) : className), children: ({ state }) => (_jsxs(_Fragment, { children: [_jsxs("header", { className: "flex items-center justify-between", children: [_jsx(Button, { slot: "previous", iconLeading: ChevronLeft, size: "sm", color: "tertiary", className: "size-8" }), _jsx(AriaHeading, { className: "text-sm font-semibold text-fg-secondary" }), _jsx(Button, { slot: "next", iconLeading: ChevronRight, size: "sm", color: "tertiary", className: "size-8" })] }), children || (_jsxs("div", { className: "flex gap-3", children: [_jsx(InputDateBase, { "aria-label": labels.dateInput, className: "flex-1" }), _jsx(Button, { slot: null, size: "sm", color: "secondary", onClick: () => {
                                    state.setValue(today(getLocalTimeZone()));
                                    state.setFocusedDate(today(getLocalTimeZone()));
                                }, children: labels.today })] })), _jsxs(AriaCalendarGrid, { weekdayStyle: "short", className: "w-max", children: [_jsx(AriaCalendarGridHeader, { className: "border-b-4 border-transparent", children: (day) => (_jsx(AriaCalendarHeaderCell, { className: "p-0", children: _jsx("div", { className: "flex size-10 items-center justify-center text-sm font-medium text-secondary", children: day.slice(0, 2) }) })) }), _jsx(AriaCalendarGridBody, { className: "[&_td]:p-0 [&_tr]:border-b-4 [&_tr]:border-transparent [&_tr:last-of-type]:border-none", children: (date) => (_jsx(CalendarCell, { date: date, isHighlighted: highlightedDates?.some((highlightedDate) => date.compare(highlightedDate) === 0) })) })] })] })) }) }));
};
