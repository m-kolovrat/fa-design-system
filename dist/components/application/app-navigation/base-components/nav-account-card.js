"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef } from "react";
import { BookOpen, ChevronUpDown, Logout, Plus, Settings, User } from "fa-icons";
import { useFocusManager } from "react-aria";
import { Button as AriaButton, Dialog as AriaDialog, DialogTrigger as AriaDialogTrigger, Popover as AriaPopover } from "react-aria-components";
import { AvatarLabelGroup } from "../../../base/avatar/avatar-label-group.js";
import { Button } from "../../../base/buttons/button.js";
import { RadioButtonBase } from "../../../base/radio-buttons/radio-buttons.js";
import { useBreakpoint } from "../../../../hooks/use-breakpoint.js";
import { cx } from "../../../../utils/cx.js";
const placeholderAccounts = [
    {
        id: "sander",
        name: "Sander Bakken",
        email: "sander.bakken@finansavisen.no",
        avatar: "/images/avatars/sander-bakken.svg",
        status: "online",
    },
    {
        id: "thea",
        name: "Thea Haugen",
        email: "thea.haugen@finansavisen.no",
        avatar: "/images/avatars/thea-haugen.svg",
        status: "online",
    },
];
export const NavAccountMenu = ({ className, selectedAccountId = "kari", ...dialogProps }) => {
    const focusManager = useFocusManager();
    const dialogRef = useRef(null);
    const onKeyDown = useCallback((e) => {
        switch (e.key) {
            case "ArrowDown":
                focusManager?.focusNext({ tabbable: true, wrap: true });
                break;
            case "ArrowUp":
                focusManager?.focusPrevious({ tabbable: true, wrap: true });
                break;
        }
    }, [focusManager]);
    useEffect(() => {
        const element = dialogRef.current;
        if (element) {
            element.addEventListener("keydown", onKeyDown);
        }
        return () => {
            if (element) {
                element.removeEventListener("keydown", onKeyDown);
            }
        };
    }, [onKeyDown]);
    return (_jsxs(AriaDialog, { ...dialogProps, ref: dialogRef, className: cx("w-66 rounded-xl bg-secondary_alt shadow-lg ring ring-secondary_alt outline-hidden", className), children: [_jsxs("div", { className: "rounded-xl bg-primary ring-1 ring-secondary", children: [_jsxs("div", { className: "flex flex-col gap-0.5 py-1.5", children: [_jsx(NavAccountCardMenuItem, { label: "View profile", icon: User, shortcut: "\u2318K->P" }), _jsx(NavAccountCardMenuItem, { label: "Account settings", icon: Settings, shortcut: "\u2318S" }), _jsx(NavAccountCardMenuItem, { label: "Documentation", icon: BookOpen })] }), _jsxs("div", { className: "flex flex-col gap-0.5 border-t border-secondary py-1.5", children: [_jsx("div", { className: "px-3 pt-1.5 pb-1 text-xs font-semibold text-tertiary", children: "Switch account" }), _jsx("div", { className: "flex flex-col gap-0.5 px-1.5", children: placeholderAccounts.map((account) => (_jsxs("button", { className: cx("relative w-full cursor-pointer rounded-sm px-2 py-1.5 text-left outline-focus-ring transition hover:bg-primary_hover focus:z-10 focus-visible:outline-2 focus-visible:outline-offset-2", account.id === selectedAccountId && "bg-primary_hover"), children: [_jsx(AvatarLabelGroup, { status: "online", size: "md", src: account.avatar, title: account.name, subtitle: account.email }), _jsx(RadioButtonBase, { isSelected: account.id === selectedAccountId, className: "absolute top-2 right-2" })] }, account.id))) })] }), _jsx("div", { className: "flex flex-col gap-2 px-2 pt-0.5 pb-2", children: _jsx(Button, { iconLeading: Plus, color: "secondary", size: "sm", children: "Add account" }) })] }), _jsx("div", { className: "pt-1 pb-1.5", children: _jsx(NavAccountCardMenuItem, { label: "Sign out", icon: Logout, shortcut: "\u2325\u21E7Q" }) })] }));
};
const NavAccountCardMenuItem = ({ icon: Icon, label, shortcut, ...buttonProps }) => {
    return (_jsx("button", { ...buttonProps, className: cx("group/item w-full cursor-pointer px-1.5 focus:outline-hidden", buttonProps.className), children: _jsxs("div", { className: cx("flex w-full items-center justify-between gap-3 rounded-sm p-2 group-hover/item:bg-primary_hover", 
            // Focus styles.
            "outline-focus-ring group-focus-visible/item:outline-2 group-focus-visible/item:outline-offset-2"), children: [_jsxs("div", { className: "flex gap-2 text-sm font-semibold text-secondary group-hover/item:text-secondary_hover", children: [Icon && _jsx(Icon, { className: "size-5 text-fg-quaternary group-hover/item:text-fg-quaternary_hover" }), " ", label] }), shortcut && (_jsx("kbd", { className: "flex rounded px-1 py-px font-body text-xs font-medium text-tertiary ring-1 ring-secondary ring-inset", children: shortcut }))] }) }));
};
export const NavAccountCard = ({ popoverPlacement, selectedAccountId = "sander", items = placeholderAccounts, avatarRounded, }) => {
    const triggerRef = useRef(null);
    const isDesktop = useBreakpoint("lg");
    const selectedAccount = items.find((account) => account.id === selectedAccountId);
    if (!selectedAccount) {
        console.warn(`Account with ID ${selectedAccountId} not found in <NavAccountCard />`);
        return null;
    }
    return (_jsxs("div", { ref: triggerRef, className: "relative flex items-center gap-3 rounded-xl p-3 ring-1 ring-secondary ring-inset", children: [_jsx(AvatarLabelGroup, { size: "md", src: selectedAccount.avatar, title: selectedAccount.name, subtitle: selectedAccount.email, status: selectedAccount.status, rounded: avatarRounded }), _jsxs(AriaDialogTrigger, { children: [_jsx(AriaButton, { className: "absolute top-2 right-2 flex cursor-pointer items-center justify-center rounded-sm p-1.5 text-fg-quaternary outline-focus-ring transition hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:outline-2 focus-visible:outline-offset-2 pressed:bg-primary_hover pressed:text-fg-quaternary_hover", children: _jsx(ChevronUpDown, { className: "size-4 shrink-0" }) }), _jsx(AriaPopover, { placement: popoverPlacement ?? (isDesktop ? "right bottom" : "top right"), triggerRef: triggerRef, offset: 8, className: ({ isEntering, isExiting }) => cx("origin-(--trigger-anchor-point) will-change-transform", isEntering &&
                            "duration-moderate ease-out animate-in fade-in placement-right:slide-in-from-left-0.5 placement-top:slide-in-from-bottom-0.5 placement-bottom:slide-in-from-top-0.5", isExiting &&
                            "duration-fast ease-out animate-out fade-out placement-right:slide-out-to-left-0.5 placement-top:slide-out-to-bottom-0.5 placement-bottom:slide-out-to-top-0.5"), children: _jsx(NavAccountMenu, { selectedAccountId: selectedAccountId, accounts: items }) })] })] }));
};
