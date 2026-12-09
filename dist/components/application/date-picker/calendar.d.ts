import type { PropsWithChildren, ReactNode } from "react";
import type { CalendarProps as AriaCalendarProps, DateValue } from "react-aria-components";
import { type DatePickerLabels } from "../../../utils/strings.js";
export declare const CalendarContextProvider: ({ children }: PropsWithChildren) => import("react").JSX.Element;
export interface CalendarProps extends AriaCalendarProps<DateValue> {
    /** The dates to highlight. */
    highlightedDates?: DateValue[];
    /**
     * The content to render between the header and the calendar grid.
     * If not provided, a default layout will be rendered with a date input and a today button.
     */
    children?: ReactNode;
    /** Overrides the "I dag" button and the date input's name (`strings.datePicker.today` / `.dateInput`). */
    labels?: DatePickerLabels;
}
/** A one-month calendar, for inline use or inside a custom picker. */
export declare const Calendar: ({ highlightedDates, className, children, labels: labelsProp, ...props }: CalendarProps) => import("react").JSX.Element;
