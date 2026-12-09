import type { HTMLAttributes, PropsWithChildren } from "react";
import type { RangeCalendarProps as AriaRangeCalendarProps, DateValue } from "react-aria-components";
export declare const RangeCalendarContextProvider: ({ children }: PropsWithChildren) => import("react").JSX.Element;
interface RangePresetButtonProps extends HTMLAttributes<HTMLButtonElement> {
    value: {
        start: DateValue;
        end: DateValue;
    };
}
export declare const RangePresetButton: ({ value, className, children, ...props }: RangePresetButtonProps) => import("react").JSX.Element;
export interface RangeCalendarProps extends AriaRangeCalendarProps<DateValue> {
    /** Accepted for parity with `Calendar`, but not applied: `RangeCalendar` doesn't highlight dates yet. */
    highlightedDates?: DateValue[];
    /** The date presets to display. */
    presets?: Record<string, {
        label: string;
        value: {
            start: DateValue;
            end: DateValue;
        };
    }>;
    /** Whether to show out of range dates. */
    showOutOfRangeDates?: boolean;
    /** Whether to show presets on desktop. */
    showPresetsOnDesktop?: boolean;
    /** How many months show at once, e.g. `{ months: 2 }`. */
    visibleDuration?: AriaRangeCalendarProps<DateValue>["visibleDuration"];
}
/** A range calendar, for inline use or inside a custom range picker; can show presets. */
export declare const RangeCalendar: ({ highlightedDates, presets, visibleDuration, showOutOfRangeDates, showPresetsOnDesktop, ...props }: RangeCalendarProps) => import("react").JSX.Element;
export {};
