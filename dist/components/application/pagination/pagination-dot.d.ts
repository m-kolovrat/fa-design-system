import type { PaginationRootProps } from "./pagination-base.js";
export interface PaginationDotProps extends Omit<PaginationRootProps, "children"> {
    /** The size of the pagination dot. */
    size?: "md" | "lg";
    /** Whether the pagination uses brand colors. */
    isBrand?: boolean;
    /** Whether the pagination is displayed in a card. */
    framed?: boolean;
}
/** Position in a carousel or onboarding steps (few pages), as dots. */
export declare const PaginationDot: ({ framed, className, size, isBrand, ...props }: PaginationDotProps) => import("react").JSX.Element;
