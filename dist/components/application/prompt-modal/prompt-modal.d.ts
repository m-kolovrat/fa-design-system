import type { ReactNode } from "react";
import type { DialogRenderProps as AriaDialogRenderProps, ModalOverlayProps as AriaModalOverlayProps } from "react-aria-components";
import { DialogTrigger as AriaDialogTrigger } from "react-aria-components";
export interface PromptModalProps extends Omit<AriaModalOverlayProps, "children" | "className"> {
    /** Width of the card (`max-w-*`). Defaults to `max-w-100` (400px). */
    className?: string;
    /** `PromptModalHeader`, an optional body and `PromptModalActions`, or `({ close }) => …` to close from a button. */
    children: ReactNode | ((renderProps: AriaDialogRenderProps) => ReactNode);
    /** Whether a click on the overlay closes the prompt. Escape closes it either way. */
    isDismissable?: boolean;
    /** Stops Escape from closing the prompt. */
    isKeyboardDismissDisabled?: boolean;
    /** Controlled open state. Leave it out inside `PromptModal.Trigger`, which opens and closes it. */
    isOpen?: boolean;
    /** Called when the prompt opens or closes (controlled use, with `isOpen`). */
    onOpenChange?: (isOpen: boolean) => void;
}
/** A short, focused modal: a header (usually with a featured icon), an optional body and the actions. */
declare const PromptModalComponent: ({ className, children, isDismissable, ...props }: PromptModalProps) => import("react").JSX.Element;
export interface PromptModalHeaderProps {
    /**
     * Figma "Type": `left` = Left aligned, `center` = Center aligned, `horizontal` = Horizontal left aligned
     * (icon beside the text from `sm` up, stacked on mobile like Figma's mobile breakpoint).
     * @default "left"
     */
    align?: "left" | "center" | "horizontal";
    /** Usually a `<FeaturedIcon size="lg" />`. */
    icon?: ReactNode;
    /** The prompt's title; also its accessible name. */
    title: ReactNode;
    /** Supporting text under the title. */
    description?: ReactNode;
    /** Figma "X close button". Closes the parent prompt modal via the React Aria `close` slot. @default true */
    showCloseButton?: boolean;
    /** Figma "Padding bottom" — 20px below the text. Turn off when the body sits flush under the header. @default true */
    paddingBottom?: boolean;
    /** Figma "Divider" — a border-secondary line under the header. @default false */
    divider?: boolean;
    /** Layout classes only. */
    className?: string;
}
/** Figma `_Prompt modal header`: icon, title, description and the close button. */
export declare const PromptModalHeader: ({ align, icon, title, description, showCloseButton, paddingBottom, divider, className, }: PromptModalHeaderProps) => import("react").JSX.Element;
export interface PromptModalActionsProps {
    /**
     * Figma "Type":
     * - `vertical` — Vertical fill container: full-width buttons stacked, first child on top.
     * - `horizontal` — Horizontal fill container: equal-width buttons side by side from `sm` up
     *   (pass secondary first, primary last); stacked with primary on top on mobile.
     * - `horizontal-right` — Horizontal right aligned: `leading` content (e.g. a checkbox) on the left,
     *   buttons on the right; buttons stacked above `leading` on mobile.
     * @default "horizontal"
     */
    layout?: "vertical" | "horizontal" | "horizontal-right";
    /** Left-hand content for `horizontal-right`, e.g. a `Checkbox` and a `link-gray` button. */
    leading?: ReactNode;
    /** Figma "Divider" — a border-secondary line above the actions. @default false */
    divider?: boolean;
    /** The buttons. Use `size="lg"` to match Figma; destructive prompts pass `color="primary-destructive"`. */
    children: ReactNode;
    /** Layout classes only. */
    className?: string;
}
/** Figma `_Prompt modal actions`: the buttons, in one of three layouts. */
export declare const PromptModalActions: ({ layout, leading, divider, children, className }: PromptModalActionsProps) => import("react").JSX.Element;
export declare const PromptModal: typeof PromptModalComponent & {
    /** Wraps the button that opens the prompt modal and the `PromptModal` itself. */
    Trigger: typeof AriaDialogTrigger;
};
export {};
