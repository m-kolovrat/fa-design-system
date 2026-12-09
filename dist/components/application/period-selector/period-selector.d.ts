import { type ToggleButtonGroupProps as AriaToggleButtonGroupProps } from "react-aria-components";
/** Every period a chart can offer, in display order. The labels are the same in Norwegian. */
export declare const PERIODS: readonly ["1D", "5D", "1M", "3M", "6M", "YTD", "1Y", "3Y", "5Y", "10Y"];
export type Period = (typeof PERIODS)[number];
export interface PeriodOption {
    id: Period;
    /** The change over the period in percent (`0.42` shows "+0,42%"). Shown under the label when set. */
    change?: number;
}
export declare const styles: {
    common: {
        root: string;
        item: string;
        change: string;
    };
    layouts: {
        fit: string;
        scroll: string;
    };
};
export interface PeriodSelectorProps extends Omit<AriaToggleButtonGroupProps, "children" | "selectionMode" | "selectedKeys" | "defaultSelectedKeys" | "onSelectionChange" | "disallowEmptySelection" | "orientation"> {
    /** The periods the chart has data for. They always show in the fixed order of `PERIODS`. */
    periods: PeriodOption[];
    /** Figma "Layout". @default "fit" */
    layout?: keyof typeof styles.layouts;
    /** The selected period (controlled). */
    selectedPeriod?: Period;
    /** The period selected at first (uncontrolled). */
    defaultSelectedPeriod?: Period;
    /** Called with the newly selected period. */
    onPeriodChange?: (period: Period) => void;
    /**
     * Names the group for screen readers.
     * @default "Periode"
     */
    "aria-label"?: string;
    className?: string;
}
/** Chart periods with an optional change under each label. Place it directly under the chart it controls. */
export declare const PeriodSelector: ({ periods, layout, selectedPeriod, defaultSelectedPeriod, onPeriodChange, className, "aria-label": ariaLabel, ...otherProps }: PeriodSelectorProps) => import("react").JSX.Element;
