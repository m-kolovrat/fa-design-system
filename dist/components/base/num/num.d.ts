import { type ReactNode } from "react";
import { type FormatNumberOptions } from "../../../utils/format-number.js";
export interface NumProps extends FormatNumberOptions {
    /** The figure. */
    value: number;
    /** Set before the digits (`"$"`). */
    prefix?: ReactNode;
    /** Set after the digits (`"%"`, `" kr"`). */
    suffix?: ReactNode;
    /**
     * The figure comes from a live market feed: when it updates, the digits that changed turn green (up) or
     * red (down) for 700 ms. Only for prices, values and volumes that move on their own while the reader
     * watches; never for a figure that changed because the reader picked a period, an instrument, a filter or
     * a page. @default false
     */
    live?: boolean;
    className?: string;
}
/**
 * Any figure on a page: a price, a value, a change, a count. Formats it the Norwegian way (`1.234,50`,
 * `+0,42%`). With `live`, an update colours the digits from the first one that changed, green or red for
 * 700 ms, as on TradingView; nothing moves. Has no style of its own: font, size, weight and colour come from
 * where it sits.
 */
export declare const Num: ({ value, decimals, sign, prefix, suffix, live, className }: NumProps) => import("react").JSX.Element;
