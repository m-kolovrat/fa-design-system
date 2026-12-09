import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Badge } from "../../base/badges/badges.js";
import { cx, sortCx } from "../../../utils/cx.js";
export const styles = sortCx({
    common: {
        // One header for every card, table cards included (merged with `TableCard.Header` on 2026-11-27, which now
        // renders this component). 20px top and bottom; 16px sides on mobile, 24px from md.
        // Actions are centred on the text block (title row, and the supporting text when there is one).
        root: "flex items-center gap-4 px-4 py-5 md:px-6",
        divider: "border-b border-secondary",
        text: "flex min-w-0 flex-1 flex-col gap-0.5",
        titleRow: "flex min-w-0 flex-wrap items-center gap-2",
        // Text md/Semibold and a gray modern badge: the look of Figma's Table card header.
        title: "text-md font-semibold text-primary",
        // Figma "Supporting text": Text sm/Regular, text-tertiary, one line.
        description: "truncate text-sm text-tertiary",
        // Figma "Actions": sm (36px) Buttons, 12px apart.
        actions: "flex shrink-0 items-center gap-3",
    },
});
/** The header of a card: title with an optional badge and supporting text, and up to three actions on the right. */
export const CardHeader = ({ title, badge, description, actions, divider = true, headingLevel = 2, titleId, className }) => {
    const Heading = headingLevel === 3 ? "h3" : "h2";
    return (_jsxs("div", { className: cx(styles.common.root, divider && styles.common.divider, className), children: [_jsxs("div", { className: styles.common.text, children: [_jsxs("div", { className: styles.common.titleRow, children: [_jsx(Heading, { id: titleId, className: styles.common.title, children: title }), typeof badge === "string" ? (_jsx(Badge, { type: "modern", color: "gray", size: "sm", children: badge })) : (badge)] }), description && _jsx("p", { className: styles.common.description, children: description })] }), actions && _jsx("div", { className: styles.common.actions, children: actions })] }));
};
