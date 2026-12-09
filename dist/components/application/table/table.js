"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowDown, ChevronUpDown, Copy, Help, Pen, Trash } from "fa-icons";
import { Cell as AriaCell, Collection as AriaCollection, Column as AriaColumn, Group as AriaGroup, Row as AriaRow, Table as AriaTable, TableBody as AriaTableBody, TableHeader as AriaTableHeader, useTableOptions, } from "react-aria-components";
import { CardHeader } from "../card-header/card-header.js";
import { Checkbox } from "../../base/checkbox/checkbox.js";
import { Dropdown } from "../../base/dropdown/dropdown.js";
import { Tooltip, TooltipTrigger } from "../../base/tooltip/tooltip.js";
import { cx } from "../../../utils/cx.js";
export const TableRowActionsDropdown = () => (_jsxs(Dropdown.Root, { children: [_jsx(Dropdown.DotsButton, {}), _jsx(Dropdown.Popover, { className: "w-min", children: _jsxs(Dropdown.Menu, { children: [_jsx(Dropdown.Item, { icon: Pen, children: _jsx("span", { className: "pr-4", children: "Edit" }) }), _jsx(Dropdown.Item, { icon: Copy, children: _jsx("span", { className: "pr-4", children: "Copy link" }) }), _jsx(Dropdown.Item, { icon: Trash, children: _jsx("span", { className: "pr-4", children: "Delete" }) })] }) })] }));
/** `TableCard.Root`: the card around a table, its header and its pagination. */
const TableCardRoot = ({ children, className, ...props }) => {
    return (
    // The card surface every card has (page-patterns "Surfaces"): 16px radius, border, no shadow.
    // `data-table-card` lets pagination inside line up with the table's 20px cell sides.
    _jsx("div", { ...props, "data-table-card": true, className: cx("overflow-hidden rounded-2xl border border-secondary bg-primary_alt", className), children: children }));
};
/**
 * `TableCard.Header`: the card header above a table. It is `CardHeader` (one header for every card since 2026-11-27),
 * with the table card's own layout: 16px top and bottom and 20px sides from `md` (level with the table's cells),
 * and below `md` the trailing content drops under the title.
 */
const TableCardHeader = ({ title, badge, description, contentTrailing, className }) => {
    return (_jsx(CardHeader, { title: title, badge: badge, description: description, actions: contentTrailing, 
        // `relative` and the unwrapped trailing slot keep what table cards relied on before the merge: trailing
        // content may position itself absolutely in the header (the demos' dots menu) without leaving a gap.
        className: cx("relative max-md:flex-col max-md:items-start md:items-start [&>div:nth-child(2)]:contents", "py-4 md:px-5", className) }));
};
/** A data table: `Table.Header` with `Table.Head`s, and `Table.Body` with `Table.Row`s of `Table.Cell`s. */
const TableRoot = ({ className, ...props }) => {
    return (_jsx("div", { className: "overflow-x-auto", children: _jsx(AriaTable, { className: (state) => cx("w-full overflow-x-hidden", typeof className === "function" ? className(state) : className), ...props }) }));
};
TableRoot.displayName = "Table";
/** `Table.Header`: the header row. */
const TableHeader = ({ columns, children, bordered = true, className, ...props }) => {
    const { selectionBehavior, selectionMode } = useTableOptions();
    return (_jsxs(AriaTableHeader, { ...props, className: (state) => cx("relative h-9 bg-secondary", 
        // Row border—using an "after" pseudo-element to avoid the border taking up space.
        bordered &&
            "[&>tr>th]:after:pointer-events-none [&>tr>th]:after:absolute [&>tr>th]:after:inset-x-0 [&>tr>th]:after:bottom-0 [&>tr>th]:after:h-px [&>tr>th]:after:bg-border-secondary [&>tr>th]:focus-visible:after:bg-transparent", typeof className === "function" ? className(state) : className), children: [selectionBehavior === "toggle" && (_jsx(AriaColumn, { className: "relative w-9 py-2 pr-0 pl-4 md:pl-5", children: selectionMode === "multiple" && (_jsx("div", { className: "flex items-start", children: _jsx(Checkbox, { slot: "selection" }) })) })), _jsx(AriaCollection, { items: columns, children: children })] }));
};
TableHeader.displayName = "TableHeader";
/** `Table.Head`: one column heading. */
const TableHead = ({ className, tooltip, label, children, ...props }) => {
    const { selectionBehavior } = useTableOptions();
    return (_jsx(AriaColumn, { ...props, className: (state) => cx(
        // Figma Table header cell: 20px side padding, the same as the cells below.
        "relative px-5 py-2 outline-hidden focus-visible:z-1 focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-bg-primary focus-visible:ring-inset", selectionBehavior === "toggle" && "nth-2:pl-3", state.allowsSorting && "cursor-pointer", typeof className === "function" ? className(state) : className), children: (state) => {
            // Figma _Table header label State=Hover: label text-tertiary, sort and help icons fg-quaternary_hover.
            const isHovered = state.allowsSorting && state.isHovered;
            const sortIconClassName = cx("text-fg-quaternary", isHovered && "text-fg-quaternary_hover");
            return (_jsxs(AriaGroup, { className: "flex items-center gap-1", children: [_jsxs("div", { className: "flex items-center gap-1", children: [label && (_jsx("span", { className: cx("text-xs font-semibold whitespace-nowrap text-quaternary", isHovered && "text-tertiary"), children: label })), typeof children === "function" ? children(state) : children] }), tooltip && (_jsx(Tooltip, { title: tooltip, placement: "top", children: _jsx(TooltipTrigger, { "aria-label": tooltip, className: cx("cursor-pointer text-fg-quaternary outline-focus-ring hover:text-fg-quaternary_hover focus-visible:text-fg-quaternary_hover", isHovered && "text-fg-quaternary_hover"), children: _jsx(Help, { className: "size-4" }) }) })), state.allowsSorting &&
                        (state.sortDirection ? (_jsx(ArrowDown, { className: cx("size-3", sortIconClassName, state.sortDirection === "ascending" && "rotate-180") })) : (_jsx(ChevronUpDown, { size: 12, className: sortIconClassName })))] }));
        } }));
};
TableHead.displayName = "TableHead";
/** `Table.Row`: one row of cells. */
const TableRow = ({ columns, children, className, highlightSelectedRow = true, ...props }) => {
    const { selectionBehavior } = useTableOptions();
    return (_jsxs(AriaRow, { ...props, className: (state) => cx("relative outline-focus-ring transition after:pointer-events-none hover:bg-secondary focus-visible:outline-2 focus-visible:-outline-offset-2", 
        // Figma Table cell: 64px rows.
        "h-16", highlightSelectedRow && "selected:bg-secondary", 
        // Row border—using an "after" pseudo-element to avoid the border taking up space.
        "[&>td]:after:absolute [&>td]:after:inset-x-0 [&>td]:after:bottom-0 [&>td]:after:h-px [&>td]:after:w-full [&>td]:after:bg-border-secondary last:[&>td]:after:hidden [&>td]:focus-visible:after:opacity-0 focus-visible:[&>td]:after:opacity-0", typeof className === "function" ? className(state) : className), children: [selectionBehavior === "toggle" && (_jsx(AriaCell, { className: "relative py-2 pr-0 pl-4 md:pl-5", children: _jsx("div", { className: "flex items-end", children: _jsx(Checkbox, { slot: "selection" }) }) })), _jsx(AriaCollection, { items: columns, children: children })] }));
};
TableRow.displayName = "TableRow";
/**
 * `Table.Cell`: `text-sm text-primary` by default. Give it `leadText`, `supportingText` and `leading` for the Figma
 * text and avatar cells; put anything else (a `Badge`, a change value, `ButtonUtility`) in `children`.
 */
const TableCell = ({ className, children, leadText, supportingText, leading, ...props }) => {
    const { selectionBehavior } = useTableOptions();
    return (_jsx(AriaCell, { ...props, className: (state) => cx("relative text-sm text-primary outline-focus-ring focus-visible:z-1 focus-visible:outline-2 focus-visible:-outline-offset-2", "px-5 py-3", selectionBehavior === "toggle" && "nth-2:pl-3", typeof className === "function" ? className(state) : className), children: (state) => {
            const content = typeof children === "function" ? children(state) : children;
            if (leadText === undefined && supportingText === undefined && leading === undefined)
                return content;
            // Figma Table cell: the leading visual 12px before a stack of lead and supporting text, each one line.
            // `w-0 min-w-full` keeps the text out of the column's natural width, so a long name truncates to the
            // column instead of widening it; give the column its width on `Table.Head` (`w-full`, `w-1/3`, `min-w-48`).
            return (_jsxs("div", { className: "flex w-0 min-w-full items-center gap-3", children: [leading && _jsx("div", { className: "shrink-0", children: leading }), (leadText !== undefined || supportingText !== undefined) && (_jsxs("div", { className: "min-w-0 flex-1", children: [leadText !== undefined && _jsx("p", { className: "truncate text-sm text-primary", children: leadText }), supportingText !== undefined && _jsx("p", { className: "truncate text-sm text-tertiary", children: supportingText })] })), content] }));
        } }));
};
TableCell.displayName = "TableCell";
const TableCard = {
    Root: TableCardRoot,
    Header: TableCardHeader,
};
const Table = TableRoot;
Table.Body = AriaTableBody;
Table.Cell = TableCell;
Table.Head = TableHead;
Table.Header = TableHeader;
Table.Row = TableRow;
export { Table, TableCard };
