"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { endOfMonth, endOfWeek, getLocalTimeZone, startOfMonth, startOfWeek, today } from "@internationalized/date";
import { useControlledState } from "@react-stately/utils";
import { Calendar as CalendarIcon } from "fa-icons";
import { useDateFormatter } from "react-aria";
import { DateRangePicker as AriaDateRangePicker, Dialog as AriaDialog, Group as AriaGroup, Popover as AriaPopover, useLocale } from "react-aria-components";
import { Button } from "../../base/buttons/button.js";
import { InputDateBase } from "../../base/input/input-date.js";
import { Label } from "../../base/input/label.js";
import { useBreakpoint } from "../../../hooks/use-breakpoint.js";
import { cx } from "../../../utils/cx.js";
import { mergeDatePickerLabels } from "../../../utils/strings.js";
import { RangeCalendar, RangePresetButton } from "./range-calendar.js";
const now = today(getLocalTimeZone());
const defaultHighlightedDates = [today(getLocalTimeZone())];
/** A button that opens a two-month range calendar with presets (today, this week, last month, …) and Cancel / Apply. */
export const DateRangePicker = ({ label, labels: labelsProp, value: valueProp, defaultValue, onChange, onApply, onCancel, onOpenChange, size = "sm", highlightedDates = defaultHighlightedDates, className, ...props }) => {
    const { locale } = useLocale();
    const labels = mergeDatePickerLabels(labelsProp);
    // Figma _Date picker menu: Cancel and Apply are sm (36px, level with the date inputs) on desktop, md on mobile for a larger tap target.
    const footerButtonSize = useBreakpoint("md") ? "sm" : "md";
    const formatter = useDateFormatter({
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    // `value` is the committed range; `draft` holds the calendar's selection while the popover is
    // open (undefined when closed), so Cancel, Escape or a click outside drop it.
    const [value, setValue] = useControlledState(valueProp, defaultValue || null, onChange);
    const [draft, setDraft] = useState(undefined);
    const pickerValue = draft === undefined ? value : draft;
    const [focusedValue, setFocusedValue] = useState(null);
    const formattedStartDate = value?.start ? formatter.format(value.start.toDate(getLocalTimeZone())) : labels.empty;
    const formattedEndDate = value?.end ? formatter.format(value.end.toDate(getLocalTimeZone())) : labels.empty;
    const presets = useMemo(() => ({
        today: { label: labels.presets.today, value: { start: now, end: now } },
        yesterday: { label: labels.presets.yesterday, value: { start: now.subtract({ days: 1 }), end: now.subtract({ days: 1 }) } },
        thisWeek: { label: labels.presets.thisWeek, value: { start: startOfWeek(now, locale), end: endOfWeek(now, locale) } },
        lastWeek: {
            label: labels.presets.lastWeek,
            value: {
                start: startOfWeek(now, locale).subtract({ weeks: 1 }),
                end: endOfWeek(now, locale).subtract({ weeks: 1 }),
            },
        },
        thisMonth: { label: labels.presets.thisMonth, value: { start: startOfMonth(now), end: endOfMonth(now) } },
        lastMonth: {
            label: labels.presets.lastMonth,
            value: {
                start: startOfMonth(now).subtract({ months: 1 }),
                end: endOfMonth(now.subtract({ months: 1 })),
            },
        },
        thisYear: { label: labels.presets.thisYear, value: { start: startOfMonth(now.set({ month: 1 })), end: endOfMonth(now.set({ month: 12 })) } },
        lastYear: {
            label: labels.presets.lastYear,
            value: {
                start: startOfMonth(now.set({ month: 1 }).subtract({ years: 1 })),
                end: endOfMonth(now.set({ month: 12 }).subtract({ years: 1 })),
            },
        },
        allTime: {
            label: labels.presets.allTime,
            value: {
                start: now.set({ year: 2000, month: 1, day: 1 }),
                end: now,
            },
        },
    }), [locale, labels.presets]);
    return (_jsxs(AriaDateRangePicker, { "aria-label": label ? undefined : labels.range, shouldCloseOnSelect: false, ...props, value: pickerValue, onChange: setDraft, onOpenChange: (isOpen) => {
            if (!isOpen)
                setDraft(undefined);
            onOpenChange?.(isOpen);
        }, className: (state) => cx(label && "flex flex-col items-start gap-1.5", typeof className === "function" ? className(state) : className), children: [label && _jsx(Label, { children: label }), _jsx(AriaGroup, { children: _jsx(Button, { size: size, color: "secondary", iconLeading: CalendarIcon, children: !value ? _jsx("span", { className: "text-placeholder", children: labels.emptyRange }) : `${formattedStartDate} – ${formattedEndDate}` }) }), _jsx(AriaPopover, { placement: "bottom right", offset: 8, className: ({ isEntering, isExiting }) => cx("origin-(--trigger-anchor-point) will-change-transform", isEntering &&
                    "duration-moderate ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5", isExiting &&
                    "duration-fast ease-out animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5"), children: _jsx(AriaDialog, { "aria-label": label ?? labels.range, className: "flex rounded-2xl bg-primary shadow-xl ring ring-secondary_alt focus:outline-hidden", children: ({ close }) => (_jsxs(_Fragment, { children: [_jsx("div", { className: "hidden w-38 flex-col gap-0.5 border-r border-solid border-secondary p-3 lg:flex", children: Object.values(presets).map((preset) => (_jsx(RangePresetButton, { value: preset.value, onClick: () => {
                                        setDraft(preset.value);
                                        setFocusedValue(preset.value.start);
                                    }, children: preset.label }, preset.label))) }), _jsxs("div", { className: "flex flex-col", children: [_jsx(RangeCalendar, { focusedValue: focusedValue, onFocusChange: setFocusedValue, highlightedDates: highlightedDates, presets: {
                                            lastWeek: presets.lastWeek,
                                            lastMonth: presets.lastMonth,
                                            lastYear: presets.lastYear,
                                        } }), _jsxs("div", { className: "flex justify-between gap-3 border-t border-secondary p-4", children: [_jsxs("div", { className: "hidden items-center gap-2 md:flex", children: [_jsx(InputDateBase, { slot: "start" }), _jsx("div", { className: "text-md text-quaternary", children: "\u2013" }), _jsx(InputDateBase, { slot: "end" })] }), _jsxs("div", { className: "grid w-full grid-cols-2 gap-3 md:flex md:w-auto", children: [_jsx(Button, { size: footerButtonSize, color: "secondary", onClick: () => {
                                                            onCancel?.();
                                                            close();
                                                        }, children: labels.cancel }), _jsx(Button, { size: footerButtonSize, color: "primary", onClick: () => {
                                                            setValue(pickerValue);
                                                            onApply?.(pickerValue);
                                                            close();
                                                        }, children: labels.apply })] })] })] })] })) }) })] }));
};
