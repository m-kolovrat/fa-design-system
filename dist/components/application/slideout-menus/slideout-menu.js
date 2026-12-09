"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Modal as AriaModal, ModalOverlay as AriaModalOverlay } from "react-aria-components";
import { CloseButton } from "../../base/buttons/close-button.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
export const ModalOverlay = (props) => {
    return (_jsx(AriaModalOverlay, { ...props, className: (state) => cx("fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-end bg-overlay/70 pl-6 outline-hidden md:pl-10", state.isEntering && "duration-slower ease-drawer animate-in fade-in", state.isExiting && "duration-slow ease-drawer animate-out fade-out", typeof props.className === "function" ? props.className(state) : props.className) }));
};
ModalOverlay.displayName = "ModalOverlay";
export const Modal = (props) => (_jsx(AriaModal, { ...props, className: (state) => cx("inset-y-0 right-0 h-full w-full max-w-100 shadow-xl transition", state.isEntering && "duration-slower ease-drawer animate-in slide-in-from-right", state.isExiting && "duration-slow ease-drawer animate-out slide-out-to-right", typeof props.className === "function" ? props.className(state) : props.className) }));
Modal.displayName = "Modal";
export const Dialog = (props) => (_jsx(AriaDialog, { role: "dialog", ...props, className: cx("relative flex size-full flex-col items-start gap-6 overflow-y-auto bg-primary ring-1 ring-secondary_alt outline-hidden", props.className) }));
Dialog.displayName = "Dialog";
/** A panel that slides in from the right over the page. */
const Menu = ({ children, dialogClassName, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...props }) => {
    return (_jsx(ModalOverlay, { ...props, children: _jsx(Modal, { className: (state) => cx(typeof props.className === "function" ? props.className(state) : props.className), children: (state) => (_jsx(Dialog, { "aria-labelledby": ariaLabelledBy, "aria-label": ariaLabelledBy ? undefined : (ariaLabel ?? strings.slideoutMenu), className: dialogClassName, children: ({ close }) => {
                    return typeof children === "function" ? children({ ...state, close }) : children;
                } })) }) }));
};
Menu.displayName = "SlideoutMenu";
/** `SlideoutMenu.Content`: the scrolling middle. A plain `div`; the dialog is already the landmark. */
const Content = (props) => {
    return _jsx("div", { ...props, className: cx("flex size-full flex-col gap-6 overflow-y-auto overscroll-auto px-4 md:px-6", props.className) });
};
Content.displayName = "SlideoutContent";
/** `SlideoutMenu.Header`: the title area, with a close button in the corner. */
const Header = ({ className, children, onClose, ...props }) => {
    return (_jsxs("header", { ...props, className: cx("relative z-1 w-full px-4 pt-6 md:px-6", className), children: [children, _jsx(CloseButton, { size: "sm", className: "absolute top-3 right-3 shrink-0", onClick: onClose })] }));
};
Header.displayName = "SlideoutHeader";
/** `SlideoutMenu.Footer`: the actions, with a top divider. */
const Footer = (props) => {
    return _jsx("footer", { ...props, className: cx("w-full p-4 shadow-[inset_0px_1px_0px_0px] shadow-border-secondary md:px-6", props.className) });
};
Footer.displayName = "SlideoutFooter";
const SlideoutMenu = Menu;
SlideoutMenu.displayName = "SlideoutMenu";
SlideoutMenu.Trigger = AriaDialogTrigger;
SlideoutMenu.Content = Content;
SlideoutMenu.Header = Header;
SlideoutMenu.Footer = Footer;
export { SlideoutMenu };
