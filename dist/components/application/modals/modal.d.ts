import type { ReactNode } from "react";
import type { DialogRenderProps as AriaDialogRenderProps, ModalOverlayProps as AriaModalOverlayProps } from "react-aria-components";
import { DialogTrigger as AriaDialogTrigger } from "react-aria-components";
export interface ModalProps extends Omit<AriaModalOverlayProps, "children" | "className"> {
    /**
     * How the modal renders below the `sm` breakpoint (Figma "Breakpoint"):
     * - `sheet` — Mobile sheet: full width from the bottom, top corners rounded, grab handle,
     *   as tall as its content up to the viewport minus a 48px gap.
     * - `fullscreen` — Mobile full screen: fills the viewport, no radius. Use for forms and long content.
     * From `sm` up both render as the centered Desktop modal.
     * @default "sheet"
     */
    mobile?: "sheet" | "fullscreen";
    /** Desktop width of the modal (`sm:max-w-*`). Defaults to `sm:max-w-120` (480px, the Figma frame). */
    className?: string;
    /** `ModalHeader`, `ModalBody` and `ModalFooter`, or `({ close }) => …` to close from a button. */
    children: ReactNode | ((renderProps: AriaDialogRenderProps) => ReactNode);
    /** Whether a click on the overlay closes the modal. Escape closes it either way. */
    isDismissable?: boolean;
    /** Stops Escape from closing the modal. */
    isKeyboardDismissDisabled?: boolean;
    /** Controlled open state. Leave it out inside `Modal.Trigger`, which opens and closes it. */
    isOpen?: boolean;
    /** Called when the modal opens or closes (controlled use, with `isOpen`). */
    onOpenChange?: (isOpen: boolean) => void;
}
/** A fixed header and footer around a scrolling body; a bottom sheet or full screen on mobile. */
declare const ModalComponent: ({ mobile, className, children, isDismissable, ...props }: ModalProps) => import("react").JSX.Element;
export interface ModalHeaderProps {
    /** The modal's title; also its accessible name. */
    title: ReactNode;
    /** Shown next to the title. A string renders a small brand `Badge`; pass an element for anything else. */
    badge?: ReactNode;
    /** Supporting text under the title. */
    description?: ReactNode;
    /** Figma "Close button". Closes the modal via the React Aria `close` slot. @default true */
    showCloseButton?: boolean;
    /** Figma "Divider" — a border-secondary line under the header. @default true */
    divider?: boolean;
    /** Layout classes only. */
    className?: string;
}
/** Figma `_Modal header`: title, optional badge and description, and the close button. */
export declare const ModalHeader: ({ title, badge, description, showCloseButton, divider, className }: ModalHeaderProps) => import("react").JSX.Element;
export interface ModalBodyProps {
    /** The content. The body is already `flex-col gap-4` with padding. */
    children: ReactNode;
    /** Layout classes only. */
    className?: string;
}
/** Figma "Body" slot. Scrolls when the content is taller than the space between header and footer. */
export declare const ModalBody: ({ children, className }: ModalBodyProps) => import("react").JSX.Element;
export interface ModalFooterProps {
    /** Figma "Actions" slot: usually the buttons, secondary first and primary last. Use `size="lg"` to match Figma. */
    children: ReactNode;
    /** Figma "Divider" — a border-secondary line above the footer. @default true */
    divider?: boolean;
    /** Layout classes only. */
    className?: string;
}
/** Figma `_Modal footer`: the actions. Equal-width buttons on mobile, right aligned from `sm` up. */
export declare const ModalFooter: ({ children, divider, className }: ModalFooterProps) => import("react").JSX.Element;
export declare const Modal: typeof ModalComponent & {
    /** Wraps the button that opens the modal and the `Modal` itself. */
    Trigger: typeof AriaDialogTrigger;
};
export {};
