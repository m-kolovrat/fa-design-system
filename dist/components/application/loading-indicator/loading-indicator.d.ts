export interface LoadingIndicatorProps {
    /**
     * The visual style of the loading indicator.
     * @default 'line-simple'
     */
    type?: "line-simple" | "line-spinner" | "dot-circle";
    /**
     * The size of the loading indicator.
     * @default 'sm'
     */
    size?: "sm" | "md" | "lg" | "xl";
    /**
     * Optional text label displayed below the indicator.
     */
    label?: string;
    /** The accessible name when there is no visible `label`. */
    "aria-label"?: string;
}
/** A spinner for content that is loading, with an optional label under it. Announced as a status. */
export declare const LoadingIndicator: ({ type, size, label, "aria-label": ariaLabel }: LoadingIndicatorProps) => import("react").JSX.Element;
