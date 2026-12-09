"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ChevronDown, Trash } from "fa-icons";
import { Button as AriaButton } from "react-aria-components";
import { Dropdown } from "./dropdown.js";
import { cx } from "../../../utils/cx.js";
const permissions = [
    { id: "owner", label: "Owner" },
    { id: "can-edit", label: "Can edit" },
    { id: "can-view", label: "Can view" },
];
export const DropdownButtonLink = () => {
    const [selectedPermission, setSelectedPermission] = useState(permissions[1].id);
    return (_jsxs(Dropdown.Root, { children: [_jsxs(AriaButton, { className: ({ isPressed, isFocusVisible }) => cx("flex cursor-pointer items-center gap-1 rounded text-sm font-semibold text-tertiary outline-0 outline-offset-2 outline-focus-ring", (isPressed || isFocusVisible) && "outline-2"), children: [permissions.find((permission) => permission.id === selectedPermission.toString())?.label, _jsx(ChevronDown, { className: "size-3 shrink-0 text-fg-quaternary" })] }), _jsx(Dropdown.Popover, { className: "w-40", children: _jsxs(Dropdown.Menu, { children: [_jsx(Dropdown.Section, { selectionMode: "single", selectedKeys: [selectedPermission], onSelectionChange: (keys) => setSelectedPermission(typeof keys === "string" ? keys : keys.keys().toArray()[0]), children: permissions.map((permission) => (_jsx(Dropdown.Item, { id: permission.id, children: permission.label }, permission.id))) }), _jsx(Dropdown.Separator, {}), _jsx(Dropdown.Section, { children: _jsx(Dropdown.Item, { icon: Trash, children: "Delete" }) })] }) })] }));
};
