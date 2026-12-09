"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ChevronDown, Search } from "fa-icons";
import { Autocomplete, SearchField, useFilter } from "react-aria-components";
import { Button } from "../buttons/button.js";
import { Dropdown } from "./dropdown.js";
import { InputBase } from "../input/input.js";
export const DropdownSearchSimple = () => {
    const [selectedUsers, setSelectedUsers] = useState(new Set(["kari", "ola"]));
    let { contains } = useFilter({ sensitivity: "base" });
    return (_jsxs(Dropdown.Root, { children: [_jsx(Button, { size: "sm", className: "group", color: "secondary", iconTrailing: (props) => _jsx(ChevronDown, { "data-icon": "trailing", ...props, className: "size-4!" }), children: "Manage access" }), _jsx(Dropdown.Popover, { className: "w-60", children: _jsxs(Autocomplete, { filter: contains, children: [_jsx(SearchField, { className: "flex gap-3 border-b border-secondary p-3", children: _jsx(InputBase, { placeholder: "Search", icon: Search }) }), _jsxs(Dropdown.Menu, { selectionMode: "multiple", selectedKeys: selectedUsers, onSelectionChange: setSelectedUsers, children: [_jsx(Dropdown.Item, { id: "kari", textValue: "Kari Nordmann", selectionIndicator: "checkbox", children: "Kari Nordmann" }), _jsx(Dropdown.Item, { id: "ola", textValue: "Ola Hansen", selectionIndicator: "checkbox", children: "Ola Hansen" }), _jsx(Dropdown.Item, { id: "ingrid", textValue: "Ingrid Berg", selectionIndicator: "checkbox", children: "Ingrid Berg" }), _jsx(Dropdown.Item, { id: "magnus", textValue: "Magnus Johansen", selectionIndicator: "checkbox", children: "Magnus Johansen" }), _jsx(Dropdown.Item, { id: "sofie", textValue: "Sofie Larsen", selectionIndicator: "checkbox", children: "Sofie Larsen" }), _jsx(Dropdown.Item, { id: "henrik", textValue: "Henrik Olsen", selectionIndicator: "checkbox", children: "Henrik Olsen" }), _jsx(Dropdown.Item, { id: "ida", textValue: "Ida Pedersen", selectionIndicator: "checkbox", children: "Ida Pedersen" }), _jsx(Dropdown.Item, { id: "erik", textValue: "Erik Nilsen", selectionIndicator: "checkbox", children: "Erik Nilsen" }), _jsx(Dropdown.Item, { id: "nora", textValue: "Nora Kristiansen", selectionIndicator: "checkbox", children: "Nora Kristiansen" })] })] }) })] }));
};
