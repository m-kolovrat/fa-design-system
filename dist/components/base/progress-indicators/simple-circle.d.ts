/** A fixed 64px ring with the percent in the middle. */
export declare const CircleProgressBar: (props: {
    /** The current value, between `min` and `max` */
    value: number;
    /**
     * The value at an empty ring.
     * @default 0
     */
    min?: number;
    /**
     * The value at a full ring.
     * @default 100
     */
    max?: number;
    /** The accessible name ("Profilen er fullført"). */
    "aria-label"?: string;
}) => import("react").JSX.Element;
