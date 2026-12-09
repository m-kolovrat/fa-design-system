"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Slider as AriaSlider, SliderOutput as AriaSliderOutput, SliderThumb as AriaSliderThumb, SliderTrack as AriaSliderTrack } from "react-aria-components";
import { Label } from "../input/label.js";
import { cx, sortCx } from "../../../utils/cx.js";
import { formatNumber } from "../../../utils/format-number.js";
const styles = sortCx({
    default: "hidden",
    bottom: "absolute top-2 left-1/2 -translate-x-1/2 translate-y-full text-md font-medium text-primary",
    "top-floating": "absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-md bg-primary px-2 py-1.5 text-xs font-semibold text-secondary shadow-lg ring-1 ring-secondary_alt",
});
/** Picks a number, or a range with two thumbs, by dragging along a track. */
export const Slider = ({ label, labelPosition = "default", minValue = 0, maxValue = 100, labelFormatter, formatOptions, className, ...rest }) => {
    // The value itself is the percent (60 → "60%"), so the default never rescales it. These options name the value
    // for screen readers; the visible default label is written with `formatNumber`, which has no space before `%`.
    const defaultFormatOptions = {
        style: "unit",
        unit: "percent",
        maximumFractionDigits: 0,
    };
    return (_jsxs(AriaSlider, { ...rest, minValue, maxValue, formatOptions: formatOptions ?? defaultFormatOptions, className: (state) => cx("flex flex-col", label && labelPosition === "top-floating" ? "gap-11" : "gap-3", state.isDisabled && "cursor-not-allowed", typeof className === "function" ? className(state) : className), children: [label && _jsx(Label, { children: label }), _jsx(AriaSliderTrack, { className: "relative h-6 w-full", children: ({ state: { values, getThumbValue, getThumbPercent, getFormattedValue }, isDisabled: isTrackDisabled }) => {
                    const left = values.length === 1 ? 0 : getThumbPercent(0);
                    const width = values.length === 1 ? getThumbPercent(0) : getThumbPercent(1) - left;
                    return (_jsxs(_Fragment, { children: [_jsx("span", { className: "absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-quaternary" }), _jsx("span", { 
                                // No Figma token design yet: the filled range and the value turn grey, the thumb keeps its shape.
                                className: cx("absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-fg-brand-secondary", isTrackDisabled && "bg-fg-disabled_subtle"), style: {
                                    left: `${left * 100}%`,
                                    width: `${width * 100}%`,
                                } }), values.map((_, index) => {
                                return (_jsx(AriaSliderThumb, { index: index, className: ({ isFocusVisible, isDragging, isDisabled }) => cx("top-1/2 box-border size-6 cursor-grab rounded-full shadow-md ring-2 ring-inset", isDisabled ? "bg-primary ring-(--color-border-disabled)" : "bg-slider-handle-bg ring-slider-handle-border", isFocusVisible && "outline-2 outline-offset-2 outline-focus-ring", isDragging && "cursor-grabbing", isDisabled && "cursor-not-allowed"), children: _jsx(AriaSliderOutput, { className: cx("whitespace-nowrap", styles[labelPosition], isTrackDisabled && "text-disabled"), children: labelFormatter
                                            ? labelFormatter(getThumbValue(index))
                                            : formatOptions
                                                ? getFormattedValue(getThumbValue(index))
                                                : `${formatNumber(getThumbValue(index), { decimals: 0 })}%` }) }, index));
                            })] }));
                } })] }));
};
