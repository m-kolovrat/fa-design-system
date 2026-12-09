export interface FormatNumberOptions {
    /** Digits after the comma: 2 for prices and percentages, 0 for counts, up to 4 for rates. @default 2 */
    decimals?: number;
    /** Show + on positive values and - on negative ones (for changes). Zero never gets a sign. @default false */
    sign?: boolean;
}
/**
 * The `Intl` locale and options that produce the Norwegian figure format: a dot between thousands, a comma
 * before decimals, a hyphen for minus. `de-DE` rather than `nb-NO`, which puts a space between thousands and
 * uses a real minus sign. Percent is a `%` suffix, never `style: "percent"` (that adds a space before `%`).
 */
export declare const numberFormat: ({ decimals, sign }?: FormatNumberOptions) => {
    locale: string;
    format: {
        minimumFractionDigits: number;
        maximumFractionDigits: number;
        signDisplay: "exceptZero" | "negative";
    };
};
/**
 * A figure in the Norwegian format: `1.234,50`, `60.278`, `+0,42`, `-1,10`.
 * Add `%` or a currency after it yourself (`${formatNumber(0.42, { sign: true })}%` → `+0,42%`).
 */
export declare const formatNumber: (value: number, { decimals, sign }?: FormatNumberOptions) => string;
