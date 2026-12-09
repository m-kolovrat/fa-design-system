import { type FC, type PropsWithChildren, type ReactNode, type RefAttributes } from "react";
import { type ToggleButtonGroupProps, type ToggleButtonProps } from "react-aria-components";
export declare const styles: {
    common: {
        root: string;
        icon: string;
    };
    sizes: {
        sm: {
            root: string;
            trailing: string;
            icon: string;
        };
        md: {
            root: string;
            trailing: string;
            icon: string;
        };
        lg: {
            root: string;
            trailing: string;
            icon: string;
        };
    };
};
type ButtonSize = keyof typeof styles.sizes;
export interface ButtonGroupItemProps extends ToggleButtonProps, RefAttributes<HTMLButtonElement> {
    /** The item's key; `selectedKeys` refer to it. Unique within the group */
    id?: ToggleButtonProps["id"];
    /** Icon component or element before the text (JSX for a `Dot`) */
    iconLeading?: FC<{
        className?: string;
    }> | ReactNode;
    /** Icon component or element after the text */
    iconTrailing?: FC<{
        className?: string;
    }> | ReactNode;
    /** Disables this item (Figma's disabled tokens, not `opacity-50`) */
    isDisabled?: ToggleButtonProps["isDisabled"];
    /** Not recommended: use `onPress` instead */
    onClick?: () => void;
    /** Layout classes only; never restyle a single item */
    className?: string;
}
/** One option in a `ButtonGroup`: a toggle button with optional icons. */
export declare const ButtonGroupItem: ({ iconLeading: IconLeading, iconTrailing: IconTrailing, children, className, ...otherProps }: PropsWithChildren<ButtonGroupItemProps>) => import("react").JSX.Element;
export interface ButtonGroupProps extends Omit<ToggleButtonGroupProps, "orientation">, RefAttributes<HTMLDivElement> {
    /** The size of every item: `sm` 36px, `md` 40px, `lg` 44px */
    size?: ButtonSize;
    /**
     * Whether one item or several can be selected
     * @default single
     */
    selectionMode?: ToggleButtonGroupProps["selectionMode"];
    /** The selected item ids (controlled) */
    selectedKeys?: ToggleButtonGroupProps["selectedKeys"];
    /** The initially selected item ids (uncontrolled) */
    defaultSelectedKeys?: ToggleButtonGroupProps["defaultSelectedKeys"];
    /** Called with the new set of selected ids */
    onSelectionChange?: ToggleButtonGroupProps["onSelectionChange"];
    /** Keeps one item selected: pressing the selected item doesn't clear it */
    disallowEmptySelection?: ToggleButtonGroupProps["disallowEmptySelection"];
    /** Disables every item */
    isDisabled?: ToggleButtonGroupProps["isDisabled"];
    /** Layout classes only */
    className?: string;
}
/** A row of joined toggle buttons for choosing one or a few views or filters (1D / 1U / 1Å). */
export declare const ButtonGroup: ({ children, size, className, ...otherProps }: ButtonGroupProps) => import("react").JSX.Element;
export {};
