import type { FC, ReactNode, RefAttributes } from "react";
import type { ComboBoxProps as AriaComboBoxProps, ListBoxProps as AriaListBoxProps } from "react-aria-components";
import { type CommonProps, type SelectItemType } from "./select-shared.js";
type ComboBoxAriaProps = AriaComboBoxProps<SelectItemType>;
export interface ComboBoxProps extends Omit<AriaComboBoxProps<SelectItemType>, "children" | "items">, RefAttributes<HTMLDivElement>, CommonProps {
    /**
     * Shows a "⌘K" hint in the field. Set `false` unless the shortcut is really bound
     * @default true
     */
    shortcut?: boolean;
    /** The options (`SelectItemType[]`) */
    items?: SelectItemType[];
    /** Classes on the popover (its width) */
    popoverClassName?: string;
    /** Classes on the shortcut hint */
    shortcutClassName?: string;
    /** Leading icon component displayed before the input. */
    icon?: FC | ReactNode;
    /** A render function for each item: `(item) => <Select.Item … />` */
    children: AriaListBoxProps<SelectItemType>["children"];
    /** The selected item id (controlled) */
    value?: ComboBoxAriaProps["value"];
    /** Called with the selected item id */
    onChange?: ComboBoxAriaProps["onChange"];
    /** Called with the typed text */
    onInputChange?: ComboBoxAriaProps["onInputChange"];
    /** Whether a value is required: adds `*` to the label */
    isRequired?: ComboBoxAriaProps["isRequired"];
    /** Whether the field is disabled */
    isDisabled?: ComboBoxAriaProps["isDisabled"];
    /** Whether the field is invalid: red ring on the field, and the `hint` turns red */
    isInvalid?: ComboBoxAriaProps["isInvalid"];
}
/** A select you can type in to filter the options (`Select.ComboBox`). */
export declare const ComboBox: ({ placeholder, shortcut, children, items, shortcutClassName, icon, hideRequiredIndicator, ...otherProps }: ComboBoxProps) => import("react").JSX.Element;
export {};
