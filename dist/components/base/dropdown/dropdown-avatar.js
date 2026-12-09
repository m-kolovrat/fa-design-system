"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Help, Link, Logout, Moon, News, Settings, User } from "fa-icons";
import { Button as AriaButton, SubmenuTrigger } from "react-aria-components";
import { Avatar } from "../avatar/avatar.js";
import { Button } from "../buttons/button.js";
import { Dropdown } from "./dropdown.js";
import { cx } from "../../../utils/cx.js";
import { AvatarLabelGroup } from "../avatar/avatar-label-group.js";
export const DropdownAvatar = () => {
    const [selectedTheme, setSelectedTheme] = useState(new Set(["light-mode"]));
    return (_jsxs(Dropdown.Root, { children: [_jsx(AriaButton, { className: ({ isPressed, isFocusVisible }) => cx("group relative inline-flex cursor-pointer rounded-full outline-offset-2 outline-focus-ring", (isPressed || isFocusVisible) && "outline-2"), children: _jsx(Avatar, { alt: "Kari Nordmann", src: "/images/avatars/kari-nordmann.svg", size: "sm" }) }), _jsxs(Dropdown.Popover, { className: "w-60", children: [_jsx("div", { className: "flex gap-3 border-b border-secondary p-3", children: _jsx(AvatarLabelGroup, { size: "md", src: "/images/avatars/kari-nordmann.svg", status: "online", title: "Kari Nordmann", subtitle: "kari.nordmann@finansavisen.no" }) }), _jsxs(Dropdown.Menu, { children: [_jsx(Dropdown.Item, { icon: User, addon: "\u2318K->P", children: "View profile" }), _jsx(Dropdown.Item, { icon: Settings, addon: "\u2318S", children: "Settings" }), _jsx(Dropdown.Section, { selectionMode: "single", selectedKeys: selectedTheme, onSelectionChange: setSelectedTheme, children: _jsx(Dropdown.Item, { id: "dark-mode", icon: Moon, selectionIndicator: "toggle", children: "Dark mode" }) }), _jsx(Dropdown.Separator, {}), _jsx(Dropdown.Item, { icon: News, addon: "\u2318S", children: "Changelog" }), _jsxs(SubmenuTrigger, { children: [_jsx(Dropdown.Item, { icon: Help, children: "Support" }), _jsx(Dropdown.Popover, { placement: "right top", offset: -6, children: _jsxs(Dropdown.Menu, { children: [_jsx(Dropdown.Item, { children: "Help center" }), _jsx(Dropdown.Item, { children: "Contact support" }), _jsx(Dropdown.Item, { children: "Send feedback" })] }) })] }), _jsx(Dropdown.Item, { icon: Link, children: "API" })] }), _jsx("div", { className: "flex flex-col gap-3 border-t border-secondary p-3", children: _jsx(Button, { size: "sm", color: "secondary", iconLeading: Logout, className: "text-center", children: "Sign out" }) })] })] }));
};
