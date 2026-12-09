import type { ReactNode } from "react";
import type { ButtonProps as AriaButtonProps, TooltipProps as AriaTooltipProps, TooltipTriggerComponentProps as AriaTooltipTriggerComponentProps } from "react-aria-components";
type AriaTriggerProps = AriaTooltipTriggerComponentProps;
export interface TooltipProps extends AriaTooltipTriggerComponentProps, Omit<AriaTooltipProps, "children"> {
    /**
     * The title of the tooltip.
     */
    title: ReactNode;
    /**
     * The description of the tooltip.
     */
    description?: ReactNode;
    /**
     * Whether to show the arrow on the tooltip.
     *
     * @default false
     */
    arrow?: boolean;
    /**
     * Delay in milliseconds before the tooltip is shown.
     *
     * @default 300
     */
    delay?: number;
    /**
     * Delay in milliseconds before the tooltip closes.
     * @default 0
     */
    closeDelay?: AriaTriggerProps["closeDelay"];
    /**
     * Where the tooltip opens: `top`, `bottom`, `left`, `right`, `top left`, `bottom right`, … (React Aria `Placement`).
     * @default top
     */
    placement?: AriaTooltipProps["placement"];
    /**
     * Distance in px from the trigger.
     * @default 6
     */
    offset?: AriaTooltipProps["offset"];
    /** `"focus"` opens the tooltip on focus only, not on hover */
    trigger?: AriaTriggerProps["trigger"];
    /** Keeps the tooltip from opening */
    isDisabled?: AriaTriggerProps["isDisabled"];
    /** Whether it is open (controlled) */
    isOpen?: AriaTriggerProps["isOpen"];
    /** Whether it is open at first (uncontrolled) */
    defaultOpen?: AriaTriggerProps["defaultOpen"];
    /** Called when it opens or closes */
    onOpenChange?: AriaTriggerProps["onOpenChange"];
}
/** A short label that appears on hover or focus of its trigger (a `TooltipTrigger` or a library button). */
export declare const Tooltip: ({ title, description, children, arrow, delay, closeDelay, trigger, isDisabled, isOpen, defaultOpen, offset, crossOffset, placement, onOpenChange, ...tooltipProps }: TooltipProps) => import("react").JSX.Element;
export interface TooltipTriggerProps extends AriaButtonProps {
    /** Called when the trigger is pressed */
    onPress?: AriaButtonProps["onPress"];
    /** Layout and color classes; the button is unstyled (`h-max w-max`) apart from the focus ring */
    className?: AriaButtonProps["className"];
}
/** An unstyled button with the focus ring that opens a `Tooltip` around non-button content (an icon, a value). Give it an `aria-label`. */
export declare const TooltipTrigger: ({ children, className, ...buttonProps }: TooltipTriggerProps) => import("react").JSX.Element;
export {};
