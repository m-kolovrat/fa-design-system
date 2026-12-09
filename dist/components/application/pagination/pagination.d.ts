import type { PaginationLabels, PaginationRootProps } from "./pagination-base.js";
export type PaginationProps = Partial<Omit<PaginationRootProps, "children">>;
/** Under a page-level list (article archive, search results): link-gray prev / page numbers / next. */
export declare const PaginationPageDefault: ({ page, total, className, ...props }: PaginationProps) => import("react").JSX.Element;
/** Under a page-level list, with outlined prev / next buttons. */
export declare const PaginationPageMinimalCenter: ({ page, total, className, ...props }: PaginationProps) => import("react").JSX.Element;
/** The bottom row inside a card or `Table`: prev / page numbers / next. Ignores `className`. */
export declare const PaginationCardDefault: ({ page, total, ...props }: PaginationProps) => import("react").JSX.Element;
export interface PaginationCardMinimalProps {
    /** The current page. */
    page?: number;
    /** The total number of pages. */
    total?: number;
    /** The number of items per page. */
    pageSize?: number;
    /**
     * The alignment of the pagination.
     * @default left
     */
    align?: "left" | "center" | "right";
    /** The class name of the pagination component. */
    className?: string;
    /** The function to call when the page changes. */
    onPageChange?: (page: number) => void;
    /** The function to call when the page size changes. */
    onPageSizeChange?: (pageSize: number) => void;
    /** Overrides the built-in Norwegian texts (`strings.pagination` in `utils/strings`). */
    labels?: Partial<PaginationLabels>;
}
/** Card bottom without page numbers: "Side X av Y" and a page-size select between prev and next. */
export declare const PaginationCardMinimal: ({ page, total, pageSize, align: alignProp, onPageChange, className, onPageSizeChange, labels: labelsProp, }: PaginationCardMinimalProps) => import("react").JSX.Element;
export interface PaginationButtonGroupProps extends Partial<Omit<PaginationRootProps, "children">> {
    /**
     * The alignment of the pagination.
     * @default left
     */
    align?: "left" | "center" | "right";
}
/** Card bottom as one segmented `ButtonGroup`. */
export declare const PaginationButtonGroup: ({ align: alignProp, page, total, ...props }: PaginationButtonGroupProps) => import("react").JSX.Element;
export interface PaginationCardAdvancedProps {
    /** The current page. */
    page?: number;
    /** The total number of pages. */
    total?: number;
    /** The number of items per page. */
    pageSize?: number;
    /**
     * The alignment of the pagination.
     * @default space-between
     */
    align?: "space-between" | "center";
    /** The class name of the pagination component. */
    className?: string;
    /** The function to call when the page changes. */
    onPageChange?: (page: number) => void;
    /** The function to call when the page size changes. */
    onPageSizeChange?: (pageSize: number) => void;
    /** Overrides the built-in Norwegian texts (`strings.pagination` in `utils/strings`). */
    labels?: Partial<PaginationLabels>;
}
/** Data tables: page input, rows per page, first / last. */
export declare const PaginationCardAdvanced: ({ page, total, pageSize, align: alignProp, onPageChange, className, onPageSizeChange, labels: labelsProp, }: PaginationCardAdvancedProps) => import("react").JSX.Element;
