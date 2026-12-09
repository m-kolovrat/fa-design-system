"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { ChevronUpDown } from "fa-icons";
import { Button as AriaButton, MenuItem as AriaMenuItem } from "react-aria-components";
import { Avatar } from "../avatar/avatar.js";
import { Dropdown } from "./dropdown.js";
import { cx } from "../../../utils/cx.js";
import { RadioButtonBase } from "../radio-buttons/radio-buttons.js";
const accounts = [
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
export const DropdownAccountBreadcrumb = () => {
    const [selectedAccountKey, setSelectedAccountKey] = useState("sander");
    const selectedAccount = accounts.find((account) => account.id === selectedAccountKey);
    return (_jsxs(Dropdown.Root, { children: [_jsxs(AriaButton, { className: ({ isPressed, isFocusVisible }) => cx("flex cursor-pointer items-center gap-1.5 rounded-md outline-0 outline-offset-2 outline-focus-ring", (isPressed || isFocusVisible) && "outline-2"), children: [_jsx("div", { className: "flex rounded-md bg-primary p-0.5 ring-[0.5px] ring-secondary ring-inset", children: _jsx(Avatar, { size: "xs", src: selectedAccount?.avatar, className: "shadow-md", contentClassName: "rounded-sm before:hidden" }) }), _jsx("span", { className: "text-sm font-semibold text-primary", children: selectedAccount?.name }), _jsx(ChevronUpDown, { className: "size-3 shrink-0 text-fg-quaternary" })] }), _jsx(Dropdown.Popover, { className: "w-62", placement: "bottom left", children: _jsx(Dropdown.Menu, { disallowEmptySelection: true, selectionMode: "single", selectedKeys: [selectedAccountKey], onSelectionChange: (keys) => setSelectedAccountKey(Array.from(keys).join()), className: "flex flex-col gap-1 px-1.5 py-1.5", children: accounts.map((account) => (_jsx(AriaMenuItem, { id: account.id, textValue: account.name, className: (state) => cx("relative w-full cursor-pointer rounded-sm px-2 py-2 text-left outline-focus-ring transition hover:bg-primary_hover focus:z-10 focus-visible:outline-2 focus-visible:outline-offset-2", state.isSelected && "bg-primary_hover"), children: ({ isSelected }) => (_jsxs(_Fragment, { children: [_jsxs("figure", { className: "group flex min-w-0 flex-1 items-center gap-1.5", children: [_jsx("div", { className: "flex rounded-lg bg-primary p-0.5 ring-[0.5px] ring-secondary ring-inset", children: _jsx(Avatar, { size: "sm", src: account.avatar, className: "shadow-md", contentClassName: "rounded-md before:hidden" }) }), _jsxs("figcaption", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "text-sm font-semibold text-primary", children: account.name }), _jsx("p", { className: "truncate text-sm text-tertiary", children: account.email })] })] }), _jsx(RadioButtonBase, { isSelected: isSelected, className: "absolute top-2 right-2" })] })) }, account.name))) }) })] }));
};
