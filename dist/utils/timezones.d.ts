import type { SelectItemType } from "../components/base/select/select.js";
/**
 * List of timezones with their timezone value, code and name.
 */
declare const timezones: {
    value: string;
    name: string;
    longName: string;
}[];
/**
 * Timezones options with timezone code as the label for the select component.
 */
export declare const timezonesOptions: SelectItemType[];
/**
 * Timezones options with full timezone name for the select component.
 */
export declare const timezonesOptionsWithLongName: SelectItemType[];
export default timezones;
