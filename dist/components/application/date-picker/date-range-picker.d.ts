import type { DateRangePickerProps as AriaDateRangePickerProps, DateRange, DateValue } from "react-aria-components";
import { type ButtonProps } from "../../base/buttons/button.js";
import { type DatePickerLabels } from "../../../utils/strings.js";
export interface DateRangePickerProps extends AriaDateRangePickerProps<DateValue> {
    /** Visible label above the trigger; it also names the picker. */
    label?: string;
    /** Overrides the built-in Norwegian texts (`strings.datePicker` in `utils/strings`): buttons, presets, empty text, name. */
    labels?: DatePickerLabels;
    /** The size of the trigger button (Button sizes). */
    size?: ButtonProps["size"];
    /** Called with the committed range when Apply is clicked, after `onChange`. The popover closes after it. */
    onApply?: (value: DateRange | null) => void;
    /** Called when Cancel is clicked; the selection reverts to the committed range and the popover closes. */
    onCancel?: () => void;
    /** The selected range, `{ start, end }` (controlled). */
    value?: AriaDateRangePickerProps<DateValue>["value"];
    /** The range selected at first (uncontrolled). */
    defaultValue?: AriaDateRangePickerProps<DateValue>["defaultValue"];
    /** Called with the new range when Apply commits it. Clicks in the calendar and presets are a draft until then. */
    onChange?: AriaDateRangePickerProps<DateValue>["onChange"];
    /** The earliest date that can be picked. */
    minValue?: AriaDateRangePickerProps<DateValue>["minValue"];
    /** The latest date that can be picked. */
    maxValue?: AriaDateRangePickerProps<DateValue>["maxValue"];
    /** Returns `true` for dates that can't be picked. */
    isDateUnavailable?: AriaDateRangePickerProps<DateValue>["isDateUnavailable"];
    /** Disables the trigger button. */
    isDisabled?: AriaDateRangePickerProps<DateValue>["isDisabled"];
    /** The dates to mark with a dot in the calendar. Defaults to today. */
    highlightedDates?: DateValue[];
}
/** A button that opens a two-month range calendar with presets (today, this week, last month, …) and Cancel / Apply. */
export declare const DateRangePicker: ({ label, labels: labelsProp, value: valueProp, defaultValue, onChange, onApply, onCancel, onOpenChange, size, highlightedDates, className, ...props }: DateRangePickerProps) => import("react").JSX.Element;
