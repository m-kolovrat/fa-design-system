import type { RefAttributes } from "react";
import type { PopoverProps as AriaPopoverProps } from "react-aria-components";
type PopoverProps = AriaPopoverProps & RefAttributes<HTMLElement>;
export declare const Popover: (props: PopoverProps) => import("react").JSX.Element;
export {};
