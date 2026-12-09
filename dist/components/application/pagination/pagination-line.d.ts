import type { PaginationRootProps } from "./pagination-base.js";
export interface PaginationLineProps extends Omit<PaginationRootProps, "children"> {
    /** The size of the pagination line. */
    size?: "md" | "lg";
    /** Whether the pagination is displayed in a card. */
    framed?: boolean;
}
/** Position in a carousel or onboarding steps (few pages), as line segments. */
export declare const PaginationLine: ({ framed, className, size, ...props }: PaginationLineProps) => import("react").JSX.Element;
