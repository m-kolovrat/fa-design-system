import type { FC, ReactNode, RefAttributes } from "react";
import type { SelectProps as AriaSelectProps } from "react-aria-components";
import { ComboBox } from "./combobox.js";
import { SelectItem } from "./select-item.js";
import { type CommonProps, type SelectItemType } from "./select-shared.js";
export { styles, type CommonProps, type SelectItemType } from "./select-shared.js";
type SelectAriaProps = AriaSelectProps<SelectItemType>;
export interface SelectProps extends Omit<AriaSelectProps<SelectItemType>, "children" | "items">, RefAttributes<HTMLDivElement>, CommonProps {
    /** The options (`SelectItemType[]`: `id`, `label`, `supportingText`, `icon`, `avatarUrl`, `isDisabled`) */
    items?: SelectItemType[];
    /** Classes on the popover (its width) */
    popoverClassName?: string;
    /** Leading icon component or element shown before the value */
    icon?: FC | ReactNode;
    /** A render function for each item: `(item) => <Select.Item … />` */
    children: ReactNode | ((item: SelectItemType) => ReactNode);
    /**
     * Placeholder text when no value is selected.
     * @default Select
     */
    placeholder?: string;
    /** The selected item id (controlled) */
    value?: SelectAriaProps["value"];
    /** The initially selected item id (uncontrolled) */
    defaultValue?: SelectAriaProps["defaultValue"];
    /** Called with the selected item id */
    onChange?: SelectAriaProps["onChange"];
    /** The form field name */
    name?: SelectAriaProps["name"];
    /** Whether a value is required: adds `*` to the label */
    isRequired?: SelectAriaProps["isRequired"];
    /** Whether the select is disabled */
    isDisabled?: SelectAriaProps["isDisabled"];
    /** Whether the select is invalid: red ring on the trigger, and the `hint` turns red */
    isInvalid?: SelectAriaProps["isInvalid"];
}
declare const SelectComponent: ({ placeholder, icon, children, items, label, hint, tooltip, hideRequiredIndicator, className, ...rest }: SelectProps) => import("react").JSX.Element;
/** A field that opens a list to pick one value from. `Select.ComboBox` adds typing to filter; items are `Select.Item`. */
declare const Select: typeof SelectComponent & {
    ComboBox: typeof ComboBox;
    Item: typeof SelectItem;
};
export { Select };
