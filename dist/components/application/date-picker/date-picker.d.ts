import type { DatePickerProps as AriaDatePickerProps, DateValue } from "react-aria-components";
import { type ButtonProps } from "../../base/buttons/button.js";
import { type DatePickerLabels } from "../../../utils/strings.js";
export interface DatePickerProps extends AriaDatePickerProps<DateValue> {
    /** Visible label above the trigger; it also names the picker. */
    label?: string;
    /** Overrides the built-in Norwegian texts (`strings.datePicker` in `utils/strings`): buttons, presets, empty text, name. */
    labels?: DatePickerLabels;
    /** Called with the committed date when Apply is clicked, after `onChange`. The popover closes after it. */
    onApply?: (value: DateValue | null) => void;
    /** Called when Cancel is clicked; the selection reverts to the committed date and the popover closes. */
    onCancel?: () => void;
    /** The size of the trigger button (Button sizes). */
    size?: ButtonProps["size"];
    /** The selected date (controlled). */
    value?: AriaDatePickerProps<DateValue>["value"];
    /** The date selected at first (uncontrolled). */
    defaultValue?: AriaDatePickerProps<DateValue>["defaultValue"];
    /** Called with the new date when Apply commits it. Clicks in the calendar are a draft until then. */
    onChange?: AriaDatePickerProps<DateValue>["onChange"];
    /** The earliest date that can be picked. */
    minValue?: AriaDatePickerProps<DateValue>["minValue"];
    /** The latest date that can be picked. */
    maxValue?: AriaDatePickerProps<DateValue>["maxValue"];
    /** Returns `true` for dates that can't be picked (closed market days, sold-out dates). */
    isDateUnavailable?: AriaDatePickerProps<DateValue>["isDateUnavailable"];
    /** Disables the trigger button. */
    isDisabled?: AriaDatePickerProps<DateValue>["isDisabled"];
    /** The dates to mark with a dot in the calendar. Defaults to today. */
    highlightedDates?: DateValue[];
}
/** A button that opens a calendar popover with Cancel / Apply, for picking one date. */
export declare const DatePicker: ({ label, labels: labelsProp, value: valueProp, defaultValue, onChange, onApply, onCancel, onOpenChange, size, highlightedDates, className, ...props }: DatePickerProps) => import("react").JSX.Element;
