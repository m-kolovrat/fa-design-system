"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Heading as AriaHeading, Modal as AriaModal, ModalOverlay as AriaModalOverlay, } from "react-aria-components";
import { CloseButton } from "../../base/buttons/close-button.js";
import { cx } from "../../../utils/cx.js";
/** A short, focused modal: a header (usually with a featured icon), an optional body and the actions. */
const PromptModalComponent = ({ className, children, isDismissable = true, ...props }) => (_jsx(AriaModalOverlay, { ...props, isDismissable: isDismissable, className: (state) => cx("fixed inset-0 z-50 flex min-h-dvh w-full items-end justify-center bg-overlay/70 px-4 outline-hidden backdrop-blur-[6px] sm:items-center sm:justify-center sm:px-8", 
    // Vertical padding
    "pt-(--modal-pt) pb-(--modal-pb) [--modal-pb:clamp(16px,8vh,64px)] [--modal-pt:16px] sm:[--modal-pb:32px] sm:[--modal-pt:32px]", 
    // Animations
    state.isEntering && "duration-slower ease-out animate-in fade-in", state.isExiting && "duration-slow ease-out animate-out fade-out"), children: _jsx(AriaModal, { className: (state) => cx("w-full max-w-100 rounded-xl bg-primary align-middle shadow-xl outline-hidden max-sm:overflow-y-auto sm:rounded-2xl", 
        // Max height based on parent's vertical padding
        "max-h-[calc(var(--visual-viewport-height)-var(--modal-pt)-var(--modal-pb))]", 
        // Animations
        state.isEntering && "duration-slower ease-out animate-in zoom-in-95", state.isExiting && "duration-slow ease-out animate-out zoom-out-95", className), children: _jsx(AriaDialog, { className: "relative max-h-[inherit] w-full overflow-y-auto outline-hidden", children: children }) }) }));
/** Figma `_Prompt modal header`: icon, title, description and the close button. */
export const PromptModalHeader = ({ align = "left", icon, title, description, showCloseButton = true, paddingBottom = true, divider = false, className, }) => (_jsxs("div", { className: cx("relative flex flex-col", className), children: [_jsxs("div", { className: cx("flex flex-col gap-4 px-4 pt-5 sm:px-6 sm:pt-6", align === "center" && "items-center text-center", align === "horizontal" && "sm:flex-row", paddingBottom && "pb-5"), children: [icon, _jsxs("div", { className: cx("flex min-w-0 flex-col gap-0.5", 
                    // Keep text clear of the close button when it shares the first row.
                    showCloseButton && (!icon || align === "horizontal") && "sm:pr-8", showCloseButton && !icon && "pr-8"), children: [_jsx(AriaHeading, { slot: "title", className: "text-md font-semibold text-primary", children: title }), description && _jsx("p", { className: "text-sm text-tertiary", children: description })] })] }), divider && _jsx("div", { className: "w-full border-t border-secondary" }), showCloseButton && _jsx(CloseButton, { size: "lg", className: "absolute top-3 right-3" })] }));
/** Figma `_Prompt modal actions`: the buttons, in one of three layouts. */
export const PromptModalActions = ({ layout = "horizontal", leading, divider = false, children, className }) => (_jsxs("div", { className: cx("flex flex-col pt-6 sm:pt-8", className), children: [divider && _jsx("div", { className: "mb-4 w-full border-t border-secondary sm:mb-6" }), _jsx("div", { className: cx("flex gap-3 px-4 pb-4 sm:px-6 sm:pb-6", layout === "vertical" && "flex-col *:w-full", layout === "horizontal" && "flex-col-reverse *:w-full sm:flex-row sm:*:w-auto sm:*:flex-1", layout === "horizontal-right" && "flex-col-reverse sm:flex-row sm:items-center"), children: layout === "horizontal-right" ? (_jsxs(_Fragment, { children: [leading && _jsx("div", { className: "flex items-center gap-3", children: leading }), _jsx("div", { className: "flex flex-col-reverse gap-3 *:w-full sm:ml-auto sm:flex-row sm:*:w-auto", children: children })] })) : (children) })] }));
export const PromptModal = PromptModalComponent;
PromptModal.Trigger = AriaDialogTrigger;
