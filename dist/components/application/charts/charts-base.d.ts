import type { TooltipProps } from "recharts";
import type { Props as LegendContentProps } from "recharts/types/component/DefaultLegendContent";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import type { Props as DotProps } from "recharts/types/shape/Dot";
/**
 * Selects evenly spaced items from an array. Used for rendering
 * certain number of x-axis labels.
 * @param dataArray - The array of items to select from.
 * @param count - The number of items to select.
 * @returns The selected items.
 */
export declare const selectEvenlySpacedItems: <T extends readonly unknown[]>(dataArray: T, count: number) => Array<T[number]>;
/**
 * Renders the legend content for a chart.
 * @param reversed - Whether to reverse the payload.
 * @param payload - The payload of the legend.
 * @param align - The alignment of the legend.
 * @param layout - The layout of the legend.
 * @param className - The class name of the legend.
 * @returns The legend content.
 */
export declare const ChartLegendContent: ({ reversed, payload, align, layout, className, }: LegendContentProps & {
    /** Lists the series in reverse order (e.g. to match a stacked bar from the top). */
    reversed?: boolean;
    /** Layout classes only. */
    className?: string;
}) => import("react").JSX.Element;
export interface ChartTooltipContentProps extends TooltipProps<ValueType, NameType> {
    /** For a `RadialBarChart` (gauge): the title is the value, the subtitle the item's `name`. */
    isRadialChart?: boolean;
    /** For a `PieChart`: the title is the value, the subtitle the slice's `name`. */
    isPieChart?: boolean;
    /** The hovered point's label (set by Recharts' `Tooltip`). */
    label?: string;
    payload?: any;
}
/**
 * The Figma "Chart marker": pass as `<Tooltip content={<ChartTooltipContent />} />`. Recharts' `formatter`
 * and `labelFormatter` on the `Tooltip` format its lines.
 */
export declare const ChartTooltipContent: ({ active, payload, label, isRadialChart, isPieChart, formatter, labelFormatter }: ChartTooltipContentProps) => import("react").JSX.Element | null;
interface ChartActiveDotProps extends DotProps {
    payload?: any;
}
export declare const ChartActiveDot: ({ cx, cy }: ChartActiveDotProps) => import("react").JSX.Element;
export {};
