import type { FocusEventHandler, PointerEventHandler, RefAttributes, RefObject } from "react";
import React from "react";
import type { ComboBoxProps as AriaComboBoxProps, GroupProps as AriaGroupProps, ListBoxProps as AriaListBoxProps, Key } from "react-aria-components";
import type { ListData } from "react-stately";
import type { IconComponentType } from "../badges/badge-types.js";
import { type SelectItemType } from "./select-shared.js";
import { SelectItem } from "./select-item.js";
interface TagSelectValueProps extends AriaGroupProps {
    shortcut?: boolean;
    isDisabled?: boolean;
    placeholder?: string;
    shortcutClassName?: string;
    icon?: IconComponentType | null;
    ref?: RefObject<HTMLDivElement | null>;
    onFocus?: FocusEventHandler;
    onPointerEnter?: PointerEventHandler;
}
export interface TagSelectProps extends Omit<AriaComboBoxProps<SelectItemType>, "children" | "items">, RefAttributes<HTMLDivElement> {
    /** Helper text displayed below the input */
    hint?: string;
    /** Field label displayed above the input */
    label?: string;
    /** Tooltip text for the help icon next to the label */
    tooltip?: string;
    /** Placeholder text in the search field */
    placeholder?: string;
    /** Shows a "⌘K" hint in the field */
    shortcut?: boolean;
    /** The options (`SelectItemType[]`) */
    items?: SelectItemType[];
    /** Classes on the popover */
    popoverClassName?: string;
    /** Classes on the shortcut hint */
    shortcutClassName?: string;
    /** The chosen items as a `useListData()` list (required); shown as tags */
    selectedItems: ListData<SelectItemType>;
    /** Leading icon component */
    icon?: IconComponentType | null;
    /** A render function for each item: `(item) => <TagSelect.Item … />` */
    children: AriaListBoxProps<SelectItemType>["children"];
    /** Called with the id of a tag that was removed */
    onItemCleared?: (key: Key) => void;
    /** Called with the id of an item that was chosen */
    onItemInserted?: (key: Key) => void;
    /** The text shown in a tag; defaults to the item's `label` */
    valueFormatter?: (item: SelectItemType) => string;
}
export declare const TagSelectBase: ({ items, children, selectedItems, onItemCleared, onItemInserted, valueFormatter, shortcut, placeholder, icon, name: _name, className, ...props }: TagSelectProps) => React.JSX.Element;
export declare const TagSelectTagsValue: ({ shortcut, placeholder, shortcutClassName, icon: Icon, isDisabled: _isDisabled, ...otherProps }: TagSelectValueProps) => React.JSX.Element;
/** A combo box whose chosen items show as removable tags inside the field. Items are `TagSelect.Item`. */
declare const TagSelect: typeof TagSelectBase & {
    Item: typeof SelectItem;
};
export { TagSelect };
