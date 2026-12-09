import type { ComponentPropsWithRef, HTMLAttributes, ReactNode, Ref, TdHTMLAttributes, ThHTMLAttributes } from "react";
import type { CellProps as AriaCellProps, ColumnProps as AriaColumnProps, RowProps as AriaRowProps, TableHeaderProps as AriaTableHeaderProps, TableProps as AriaTableProps } from "react-aria-components";
import { TableBody as AriaTableBody } from "react-aria-components";
export declare const TableRowActionsDropdown: () => import("react").JSX.Element;
export type TableCardRootProps = HTMLAttributes<HTMLDivElement>;
export interface TableCardHeaderProps {
    /** The title of the table card header. */
    title: string;
    /** Shown next to the title. A string renders a small gray modern `Badge`; pass an element for anything else. */
    badge?: ReactNode;
    /** The description of the table card header. */
    description?: string;
    /** Content on the right of the header (buttons, a search field, a dropdown). */
    contentTrailing?: ReactNode;
    /** The class name of the table card header. */
    className?: string;
}
export interface TableRootProps extends AriaTableProps, Omit<ComponentPropsWithRef<"table">, "className" | "slot" | "style"> {
    /** Names the table for screen readers (required unless `aria-labelledby` is set). */
    "aria-label"?: AriaTableProps["aria-label"];
    /** `single` or `multiple` adds a checkbox column for row selection. */
    selectionMode?: AriaTableProps["selectionMode"];
    /** The selected row ids (controlled). */
    selectedKeys?: AriaTableProps["selectedKeys"];
    /** Called with the new selection. */
    onSelectionChange?: AriaTableProps["onSelectionChange"];
    /** The sorted column and direction (controlled); pair with `allowsSorting` on `Table.Head`. */
    sortDescriptor?: AriaTableProps["sortDescriptor"];
    /** Called when a sortable column header is pressed. */
    onSortChange?: AriaTableProps["onSortChange"];
    /** Called when a row is pressed (open a detail view). */
    onRowAction?: AriaTableProps["onRowAction"];
}
/** A data table: `Table.Header` with `Table.Head`s, and `Table.Body` with `Table.Row`s of `Table.Cell`s. */
declare const TableRoot: {
    ({ className, ...props }: TableRootProps): import("react").JSX.Element;
    displayName: string;
};
export interface TableHeaderProps<T extends object> extends AriaTableHeaderProps<T>, Omit<ComponentPropsWithRef<"thead">, "children" | "className" | "slot" | "style"> {
    /**
     * A border-secondary line under the header row.
     * @default true
     */
    bordered?: boolean;
    /** The columns as data; render each with a `Table.Head` as children. */
    columns?: AriaTableHeaderProps<T>["columns"];
}
/** `Table.Header`: the header row. */
declare const TableHeader: {
    <T extends object>({ columns, children, bordered, className, ...props }: TableHeaderProps<T>): import("react").JSX.Element;
    displayName: string;
};
export interface TableHeadProps extends AriaColumnProps, Omit<ThHTMLAttributes<HTMLTableCellElement>, "children" | "className" | "style" | "id"> {
    /** The column's id; cells and the sort descriptor refer to it. */
    id?: AriaColumnProps["id"];
    /** The column heading. */
    label?: string;
    /** Help text in a tooltip on a help icon next to the label. */
    tooltip?: string;
    /** Marks the column whose cell names the row for screen readers (usually the first). */
    isRowHeader?: AriaColumnProps["isRowHeader"];
    /** Makes the column sortable (sort icon, `onSortChange` on the table). */
    allowsSorting?: AriaColumnProps["allowsSorting"];
}
/** `Table.Head`: one column heading. */
declare const TableHead: {
    ({ className, tooltip, label, children, ...props }: TableHeadProps): import("react").JSX.Element;
    displayName: string;
};
export interface TableRowProps<T extends object> extends AriaRowProps<T>, Omit<ComponentPropsWithRef<"tr">, "children" | "className" | "onClick" | "slot" | "style" | "id"> {
    /** The row's id, used for selection and `onRowAction`. */
    id?: AriaRowProps<T>["id"];
    /**
     * Gives selected rows the `bg-secondary` fill.
     * @default true
     */
    highlightSelectedRow?: boolean;
}
/** `Table.Row`: one row of cells. */
declare const TableRow: {
    <T extends object>({ columns, children, className, highlightSelectedRow, ...props }: TableRowProps<T>): import("react").JSX.Element;
    displayName: string;
};
export interface TableCellProps extends AriaCellProps, Omit<TdHTMLAttributes<HTMLTableCellElement>, "children" | "className" | "style" | "id"> {
    ref?: Ref<HTMLTableCellElement>;
    /** The main line (Figma "Lead text"): `text-sm text-primary`, regular. */
    leadText?: ReactNode;
    /** A second line under the lead text (Figma "Supporting text"): `text-sm text-tertiary`. */
    supportingText?: ReactNode;
    /**
     * A visual before the text (Figma `Type=Avatar`, `File type icon`, `Payment method`): an `Avatar` (`sm`), a
     * file-type icon or a payment icon.
     */
    leading?: ReactNode;
}
/**
 * `Table.Cell`: `text-sm text-primary` by default. Give it `leadText`, `supportingText` and `leading` for the Figma
 * text and avatar cells; put anything else (a `Badge`, a change value, `ButtonUtility`) in `children`.
 */
declare const TableCell: {
    ({ className, children, leadText, supportingText, leading, ...props }: TableCellProps): import("react").JSX.Element;
    displayName: string;
};
declare const TableCard: {
    Root: ({ children, className, ...props }: TableCardRootProps) => import("react").JSX.Element;
    Header: ({ title, badge, description, contentTrailing, className }: TableCardHeaderProps) => import("react").JSX.Element;
};
declare const Table: typeof TableRoot & {
    Body: typeof AriaTableBody;
    Cell: typeof TableCell;
    Head: typeof TableHead;
    Header: typeof TableHeader;
    Row: typeof TableRow;
};
export { Table, TableCard };
