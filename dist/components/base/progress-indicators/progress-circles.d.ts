export interface ProgressCircleProps {
    /** The current value */
    value: number;
    /** The minimum value */
    min?: number;
    /** The maximum value */
    max?: number;
    /** The ring width (required): `xxs` 64px, `xs` 160, `sm` 200, `md` 240, `lg` 280. The half circle is half as high */
    size: "xxs" | "xs" | "sm" | "md" | "lg";
    /** Text above the value (below the ring at `xxs`) */
    label?: string;
    /** Formats the value text; gets the raw value and the percentage. Defaults to a rounded "NN%" */
    valueFormatter?: (value: number, valueInPercentage: number) => string | number;
    /** The accessible name. Defaults to `label`; pass it when there is no `label`. */
    "aria-label"?: string;
}
/** A ring that fills with the progress, with the value in the middle. */
export declare const ProgressBarCircle: ({ value, min, max, size, label, valueFormatter, "aria-label": ariaLabel }: ProgressCircleProps) => import("react").JSX.Element;
/** A half ring (gauge) that fills with the progress, with the value below the arc. */
export declare const ProgressBarHalfCircle: ({ value, min, max, size, label, valueFormatter, "aria-label": ariaLabel }: ProgressCircleProps) => import("react").JSX.Element;
