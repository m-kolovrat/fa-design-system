import { type ComponentPropsWithRef, type ReactNode, type RefAttributes } from "react";
import type { DialogProps as AriaDialogProps, ModalOverlayProps as AriaModalOverlayProps, ModalRenderProps as AriaModalRenderProps } from "react-aria-components";
import { DialogTrigger as AriaDialogTrigger } from "react-aria-components";
interface ModalOverlayProps extends AriaModalOverlayProps, RefAttributes<HTMLDivElement> {
}
export declare const ModalOverlay: {
    (props: ModalOverlayProps): import("react").JSX.Element;
    displayName: string;
};
interface ModalProps extends AriaModalOverlayProps, RefAttributes<HTMLDivElement> {
}
export declare const Modal: {
    (props: ModalProps): import("react").JSX.Element;
    displayName: string;
};
interface DialogProps extends AriaDialogProps, RefAttributes<HTMLElement> {
}
export declare const Dialog: {
    (props: DialogProps): import("react").JSX.Element;
    displayName: string;
};
export interface SlideoutMenuProps extends Omit<AriaModalOverlayProps, "children">, RefAttributes<HTMLDivElement> {
    /** `SlideoutMenu.Header`, `.Content` and `.Footer`, or `({ close }) => …` to close from a button. */
    children: ReactNode | ((children: AriaModalRenderProps & {
        close: () => void;
    }) => ReactNode);
    /** Classes on the inner dialog. */
    dialogClassName?: string;
    /** Whether a click on the overlay closes the panel (off by default). Escape closes it either way. */
    isDismissable?: boolean;
    /** Controlled open state. Leave it out inside `SlideoutMenu.Trigger`, which opens and closes it. */
    isOpen?: boolean;
    /** Called when the panel opens or closes (controlled use, with `isOpen`). */
    onOpenChange?: (isOpen: boolean) => void;
    /** The id of the panel's heading, which names the dialog. Preferred over `aria-label`. */
    "aria-labelledby"?: string;
    /** The dialog's accessible name when there is no heading to point at. */
    "aria-label"?: string;
}
/** A panel that slides in from the right over the page. */
declare const Menu: {
    ({ children, dialogClassName, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }: SlideoutMenuProps): import("react").JSX.Element;
    displayName: string;
};
/** `SlideoutMenu.Content`: the scrolling middle. A plain `div`; the dialog is already the landmark. */
declare const Content: {
    (props: ComponentPropsWithRef<"div">): import("react").JSX.Element;
    displayName: string;
};
export interface SlideoutHeaderProps extends ComponentPropsWithRef<"header"> {
    /** Called by the close button; pass the `close` from the menu's render function. */
    onClose?: () => void;
}
/** `SlideoutMenu.Header`: the title area, with a close button in the corner. */
declare const Header: {
    ({ className, children, onClose, ...props }: SlideoutHeaderProps): import("react").JSX.Element;
    displayName: string;
};
/** `SlideoutMenu.Footer`: the actions, with a top divider. */
declare const Footer: {
    (props: ComponentPropsWithRef<"footer">): import("react").JSX.Element;
    displayName: string;
};
declare const SlideoutMenu: typeof Menu & {
    Trigger: typeof AriaDialogTrigger;
    Content: typeof Content;
    Header: typeof Header;
    Footer: typeof Footer;
};
export { SlideoutMenu };
