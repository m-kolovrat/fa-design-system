import { type FlagName } from "fa-icons";
import type { SelectItemType } from "../components/base/select/select.js";
interface Country {
    name: string;
    /** ISO 3166-1 alpha-2 code. */
    code: string;
    flag: FlagName;
    phoneCode: string;
    phoneMask?: string;
}
/**
 * Countries that have a flag in Figma (Fa Design System → Flag), with their country code, flag, phone code, and phone mask.
 */
export declare const countries: Country[];
/**
 * Phone code options for the select component.
 */
export declare const phoneCodeOptions: SelectItemType[];
/**
 * Country options for the select component.
 */
export declare const countriesOptions: SelectItemType[];
export default countries;
