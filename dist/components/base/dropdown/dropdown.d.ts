import { type FC, type RefAttributes } from "react";
import type { ButtonProps as AriaButtonProps, MenuItemProps as AriaMenuItemProps, MenuProps as AriaMenuProps, PopoverProps as AriaPopoverProps, SeparatorProps as AriaSeparatorProps } from "react-aria-components";
import { MenuTrigger as AriaMenuTrigger } from "react-aria-components";
export interface DropdownItemProps extends AriaMenuItemProps {
    /** The label of the item to be displayed (or pass it as `children`). */
    label?: string;
    /** An addon to be displayed on the right side of the item. */
    addon?: string;
    /** If true, the item will not have any styles. */
    unstyled?: boolean;
    /** An icon to be displayed on the left side of the item. */
    icon?: FC<{
        className?: string;
    }>;
    /** Avatar URL to be displayed on the left side of the item. */
    avatarUrl?: string;
    /**
     * The selection indicator to be displayed on the item when the menu has a `selectionMode`.
     * @default checkmark
     */
    selectionIndicator?: "checkmark" | "checkbox" | "radio" | "toggle" | "none";
    /** The item's key, used by `onAction` and `selectedKeys` */
    id?: AriaMenuItemProps["id"];
    /** Called when the item is chosen */
    onAction?: AriaMenuItemProps["onAction"];
    /** Makes the item a link */
    href?: AriaMenuItemProps["href"];
    /** The text for type-to-select when the label isn't plain text */
    textValue?: AriaMenuItemProps["textValue"];
    /** Disables the item (Figma's disabled tokens) */
    isDisabled?: AriaMenuItemProps["isDisabled"];
}
export interface DropdownMenuProps<T extends object> extends AriaMenuProps<T> {
    /** `single` or `multiple` makes the items selectable; they show their `selectionIndicator` */
    selectionMode?: AriaMenuProps<T>["selectionMode"];
    /** The selected item ids (controlled) */
    selectedKeys?: AriaMenuProps<T>["selectedKeys"];
    /** Called with the new set of selected ids */
    onSelectionChange?: AriaMenuProps<T>["onSelectionChange"];
    /** Called with the id of the item that was chosen */
    onAction?: AriaMenuProps<T>["onAction"];
}
export interface DropdownPopoverProps extends AriaPopoverProps {
    /**
     * Where the menu opens relative to its trigger
     * @default bottom right
     */
    placement?: AriaPopoverProps["placement"];
    /** Distance in px from the trigger */
    offset?: AriaPopoverProps["offset"];
    /** Width and other layout classes (the default width is `w-62`) */
    className?: AriaPopoverProps["className"];
}
export declare const Dropdown: {
    Root: typeof AriaMenuTrigger;
    Popover: (props: DropdownPopoverProps) => import("react").JSX.Element;
    Menu: <T extends object>(props: DropdownMenuProps<T>) => import("react").JSX.Element;
    Section: <T>(props: import("react-aria-components").MenuSectionProps<T> & React.RefAttributes<HTMLElement>) => import("react").ReactElement<unknown, string | React.JSXElementConstructor<any>> | null;
    SectionHeader: (props: import("react-aria-components").HeaderProps & React.RefAttributes<HTMLElement>) => React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | null;
    Item: ({ label, children, addon, icon: Icon, avatarUrl, unstyled, selectionIndicator, ...props }: DropdownItemProps) => import("react").JSX.Element;
    Separator: (props: AriaSeparatorProps) => import("react").JSX.Element;
    DotsButton: (props: AriaButtonProps & RefAttributes<HTMLButtonElement>) => import("react").JSX.Element;
};
