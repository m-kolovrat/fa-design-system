"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ToggleButton as AriaToggleButton, ToggleButtonGroup as AriaToggleButtonGroup, } from "react-aria-components";
import { cx, sortCx } from "../../../utils/cx.js";
import { formatNumber } from "../../../utils/format-number.js";
/** Every period a chart can offer, in display order. The labels are the same in Norwegian. */
export const PERIODS = ["1D", "5D", "1M", "3M", "6M", "YTD", "1Y", "3Y", "5Y", "10Y"];
export const styles = sortCx({
    common: {
        // The row scrolls sideways when the periods don't fit; it never wraps.
        root: "flex w-full [scrollbar-width:none] gap-1 overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden",
        // Figma _Period item: Text sm/Medium, 16×6 padding, radius-sm. Default has no fill; Hover is gray; Current
        // follows the Button brand tab; Focus is only the ring (inset, so the scrolling row doesn't clip it).
        item: [
            "flex shrink-0 cursor-pointer flex-col items-center rounded-sm px-4 py-1.5 text-sm font-medium whitespace-nowrap text-quaternary outline-focus-ring transition",
            "hover:bg-primary_hover hover:text-secondary focus-visible:outline-2 focus-visible:-outline-offset-2",
            "selected:bg-brand-primary_alt selected:text-brand-secondary",
        ].join(" "),
        change: "text-xs tabular-nums",
    },
    layouts: {
        // Figma Layout=Fit: the periods share the width. Below their natural width they stop shrinking and the row scrolls.
        fit: "flex-1",
        // Figma Layout=Scroll: natural width, left aligned.
        scroll: "",
    },
});
/** Norwegian change: `+0,42%`, `-1,10%`, `0,00%`. */
const formatChange = (percent) => `${formatNumber(percent, { sign: true })}%`;
/** Chart periods with an optional change under each label. Place it directly under the chart it controls. */
export const PeriodSelector = ({ periods, layout = "fit", selectedPeriod, defaultSelectedPeriod, onPeriodChange, className, "aria-label": ariaLabel = "Periode", ...otherProps }) => {
    const sorted = [...periods].sort((a, b) => PERIODS.indexOf(a.id) - PERIODS.indexOf(b.id));
    const rootRef = useRef(null);
    const [current, setCurrent] = useState(selectedPeriod ?? defaultSelectedPeriod);
    const shown = selectedPeriod ?? current;
    // When the row scrolls, keep the selected period in view (it can start past the right edge on mobile).
    useEffect(() => {
        const root = rootRef.current;
        const item = root?.querySelector("[data-selected]");
        if (!root || !item || root.scrollWidth <= root.clientWidth)
            return;
        root.scrollLeft = item.offsetLeft - (root.clientWidth - item.offsetWidth) / 2;
    }, [shown]);
    return (_jsx(AriaToggleButtonGroup, { ...otherProps, ref: rootRef, "aria-label": ariaLabel, selectionMode: "single", disallowEmptySelection: true, selectedKeys: selectedPeriod ? [selectedPeriod] : undefined, defaultSelectedKeys: defaultSelectedPeriod ? [defaultSelectedPeriod] : undefined, onSelectionChange: (keys) => {
            const [period] = keys;
            if (!period)
                return;
            setCurrent(period);
            onPeriodChange?.(period);
        }, className: cx(styles.common.root, className), children: sorted.map(({ id, change }) => (_jsxs(AriaToggleButton, { id: id, className: cx(styles.common.item, styles.layouts[layout]), children: [id, change !== undefined && (_jsx("span", { className: cx(styles.common.change, change > 0 && "text-success-primary", change < 0 && "text-error-primary", change === 0 && "text-tertiary"), children: formatChange(change) }))] }, id))) }));
};
