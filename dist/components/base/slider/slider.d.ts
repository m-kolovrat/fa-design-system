import type { SliderProps as AriaSliderProps } from "react-aria-components";
declare const styles: {
    default: string;
    bottom: string;
    "top-floating": string;
};
export interface SliderProps extends AriaSliderProps {
    /** Visible label above the track; it also names the slider. Without it, pass `aria-label`. */
    label?: string;
    /** Where the value shows: `default` (hidden), `bottom` (below the thumb), `top-floating` (a bubble above) */
    labelPosition?: keyof typeof styles;
    /** Formats the value text; overrides `formatOptions` */
    labelFormatter?: (value: number) => string;
    /** The value (controlled): a number, or `[min, max]` for a range */
    value?: AriaSliderProps["value"];
    /** The initial value (uncontrolled) */
    defaultValue?: AriaSliderProps["defaultValue"];
    /**
     * The smallest value
     * @default 0
     */
    minValue?: AriaSliderProps["minValue"];
    /**
     * The largest value
     * @default 100
     */
    maxValue?: AriaSliderProps["maxValue"];
    /**
     * The amount each step changes the value by
     * @default 1
     */
    step?: AriaSliderProps["step"];
    /** `Intl.NumberFormatOptions` for the value text and the announced value. Defaults to the value as a whole percent (`60` → "60%") */
    formatOptions?: AriaSliderProps["formatOptions"];
    /** Called while the value changes */
    onChange?: AriaSliderProps["onChange"];
    /** Called when the person lets go */
    onChangeEnd?: AriaSliderProps["onChangeEnd"];
    /** Disables the slider (disabled tokens) */
    isDisabled?: AriaSliderProps["isDisabled"];
}
/** Picks a number, or a range with two thumbs, by dragging along a track. */
export declare const Slider: ({ label, labelPosition, minValue, maxValue, labelFormatter, formatOptions, className, ...rest }: SliderProps) => import("react").JSX.Element;
export {};
