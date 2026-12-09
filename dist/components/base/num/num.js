"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { cx } from "../../../utils/cx.js";
import { formatNumber } from "../../../utils/format-number.js";
/** How long the changed digits stay green or red after an update. A new update restarts it. */
const HIGHLIGHT_MS = 700;
/**
 * Any figure on a page: a price, a value, a change, a count. Formats it the Norwegian way (`1.234,50`,
 * `+0,42%`). With `live`, an update colours the digits from the first one that changed, green or red for
 * 700 ms, as on TradingView; nothing moves. Has no style of its own: font, size, weight and colour come from
 * where it sits.
 */
export const Num = ({ value, decimals = 2, sign = false, prefix, suffix, live = false, className }) => {
    const text = formatNumber(value, { decimals, sign });
    const [previous, setPrevious] = useState({ value, text });
    const [mark, setMark] = useState(null);
    // Compare with the last text while rendering, so the colour arrives with the new digits. A value that
    // rounds to the same text doesn't count as a change.
    if (text !== previous.text) {
        setPrevious({ value, text });
        if (live) {
            let from = 0;
            while (from < text.length && text[from] === previous.text[from])
                from++;
            setMark({ from, direction: value > previous.value ? "up" : "down", id: (mark?.id ?? 0) + 1 });
        }
    }
    // The colour comes off by removing the class from the span, not by rendering again: a page with hundreds of
    // ticking figures would otherwise render each one twice per update. The span is keyed by update, so the
    // next update renders a new, coloured one. A new update restarts the timer.
    const changed = useRef(null);
    useEffect(() => {
        if (!mark)
            return;
        const timer = setTimeout(() => changed.current?.removeAttribute("class"), HIGHLIGHT_MS);
        return () => clearTimeout(timer);
    }, [mark]);
    return (_jsxs("span", { className: cx("tabular-nums", className), children: [prefix, live && mark ? (_jsxs(_Fragment, { children: [text.slice(0, mark.from), _jsx("span", { ref: changed, className: mark.direction === "up" ? "text-success-primary" : "text-error-primary", children: text.slice(mark.from) }, mark.id)] })) : (text), suffix] }));
};
