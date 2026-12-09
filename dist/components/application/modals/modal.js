"use client";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Heading as AriaHeading, Modal as AriaModal, ModalOverlay as AriaModalOverlay, } from "react-aria-components";
import { Badge } from "../../base/badges/badges.js";
import { CloseButton } from "../../base/buttons/close-button.js";
import { cx } from "../../../utils/cx.js";
/** A fixed header and footer around a scrolling body; a bottom sheet or full screen on mobile. */
const ModalComponent = ({ mobile = "sheet", className, children, isDismissable = true, ...props }) => (_jsx(AriaModalOverlay, { ...props, isDismissable: isDismissable, className: (state) => cx("fixed inset-0 z-50 flex min-h-dvh w-full items-end justify-center bg-overlay/70 outline-hidden backdrop-blur-[6px] sm:items-center sm:px-8", 
    // Vertical padding: the sheet keeps a 48px gap at the top, full screen has none.
    "pt-(--modal-pt) pb-(--modal-pb) [--modal-pb:0px] sm:[--modal-pb:32px] sm:[--modal-pt:32px]", mobile === "sheet" ? "[--modal-pt:48px]" : "[--modal-pt:0px]", 
    // Animations
    state.isEntering && "duration-slower ease-out animate-in fade-in", state.isExiting && "duration-slow ease-out animate-out fade-out"), children: _jsx(AriaModal, { className: (state) => cx("flex w-full flex-col overflow-hidden bg-primary shadow-xl outline-hidden sm:max-w-120 sm:rounded-2xl", 
        // Max height based on the overlay's vertical padding
        "max-h-[calc(var(--visual-viewport-height)-var(--modal-pt)-var(--modal-pb))]", mobile === "sheet" && "rounded-t-2xl", mobile === "fullscreen" && "h-(--visual-viewport-height) shadow-none sm:h-auto sm:shadow-xl", 
        // Animations: zoom in on desktop, slide up from the bottom on mobile.
        state.isEntering && "duration-slower ease-out animate-in zoom-in-95 max-sm:ease-drawer max-sm:slide-in-from-bottom max-sm:zoom-in-100", state.isExiting && "duration-slow ease-out animate-out zoom-out-95 max-sm:ease-drawer max-sm:slide-out-to-bottom max-sm:zoom-out-100", className), children: _jsx(AriaDialog, { className: "flex max-h-[inherit] min-h-0 w-full flex-1 flex-col outline-hidden", children: (renderProps) => (_jsxs(_Fragment, { children: [mobile === "sheet" && _jsx(SheetHandle, {}), typeof children === "function" ? children(renderProps) : children] })) }) }) }));
/** Figma `_Sheet handle`. Decorative: the sheet closes with the close button, Escape or a tap on the overlay. */
const SheetHandle = () => (_jsx("div", { "aria-hidden": "true", className: "flex shrink-0 justify-center p-2 sm:hidden", children: _jsx("div", { className: "h-1 w-9 rounded-full bg-quaternary" }) }));
/** Figma `_Modal header`: title, optional badge and description, and the close button. */
export const ModalHeader = ({ title, badge, description, showCloseButton = true, divider = true, className }) => (_jsxs("div", { className: cx("flex shrink-0 items-start gap-4 px-4 py-5 sm:px-6", divider && "border-b border-secondary", className), children: [_jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [_jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [_jsx(AriaHeading, { slot: "title", className: "text-lg font-semibold text-primary", children: title }), typeof badge === "string" ? (_jsx(Badge, { type: "pill-color", color: "brand", size: "sm", children: badge })) : (badge)] }), description && _jsx("p", { className: "text-sm text-tertiary", children: description })] }), showCloseButton && (_jsx("div", { className: "flex h-7.5 items-center", children: _jsx(CloseButton, { size: "md" }) }))] }));
/** Figma "Body" slot. Scrolls when the content is taller than the space between header and footer. */
export const ModalBody = ({ children, className }) => (_jsx("div", { className: cx("flex min-h-0 flex-auto flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-6", className), children: children }));
/** Figma `_Modal footer`: the actions. Equal-width buttons on mobile, right aligned from `sm` up. */
export const ModalFooter = ({ children, divider = true, className }) => (_jsx("div", { className: cx(
    // Mobile: equal-width buttons side by side. From `sm` up: right aligned.
    "flex shrink-0 gap-3 px-4 pt-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))] *:flex-1 sm:justify-end sm:px-6 sm:pb-4 sm:*:flex-none", divider && "border-t border-secondary", className), children: children }));
export const Modal = ModalComponent;
Modal.Trigger = AriaDialogTrigger;
