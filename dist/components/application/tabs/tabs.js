"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createContext, isValidElement, useContext } from "react";
import { Tab as AriaTab, TabList as AriaTabList, TabPanel as AriaTabPanel, Tabs as AriaTabs, TabsContext, useSlottedContext } from "react-aria-components";
import { Badge } from "../../base/badges/badges.js";
import { cx } from "../../../utils/cx.js";
import { isReactComponent } from "../../../utils/is-react-component.js";
// Styles for different types of tab
const getTabStyles = ({ isFocusVisible, isSelected, isHovered }) => ({
    "button-brand": cx("outline-focus-ring *:data-icon:text-fg-quaternary", isFocusVisible && "outline-2 -outline-offset-2", (isSelected || isHovered) && "bg-brand-primary_alt text-brand-secondary *:data-icon:text-fg-brand-secondary_hover"),
    "button-gray": cx("outline-focus-ring *:data-icon:text-fg-quaternary", 
    // Figma: current bg-active, hover bg-primary_hover (current or not), so hover comes last.
    isSelected && "bg-active text-secondary *:data-icon:text-fg-secondary_hover", isHovered && "bg-primary_hover text-secondary *:data-icon:text-fg-secondary_hover", isFocusVisible && "outline-2 -outline-offset-2"),
    "button-border": cx("outline-focus-ring *:data-icon:text-fg-quaternary", isFocusVisible && "outline-2 -outline-offset-2", (isSelected || isHovered) && "bg-primary_alt text-secondary shadow-sm *:data-icon:text-fg-secondary_hover"),
    "button-minimal": cx("rounded-md outline-focus-ring *:data-icon:text-fg-quaternary", isFocusVisible && "outline-2 -outline-offset-2", (isSelected || isHovered) && "bg-primary_alt text-secondary shadow-xs ring-1 ring-primary ring-inset *:data-icon:text-fg-secondary_hover"),
    underline: cx("rounded-none border-b-2 border-transparent outline-focus-ring *:data-icon:text-fg-quaternary", isFocusVisible && "outline-2 -outline-offset-2", (isSelected || isHovered) && "border-fg-brand-secondary text-brand-secondary *:data-icon:text-fg-brand-secondary_hover"),
    line: cx("rounded-none border-l-2 border-transparent outline-focus-ring *:data-icon:text-fg-quaternary", isFocusVisible && "outline-2 -outline-offset-2", (isSelected || isHovered) && "border-fg-brand-secondary text-brand-secondary *:data-icon:text-fg-brand-secondary_hover"),
});
// Tabs have one size (Figma _Tab button base, 2026-11-27): Text sm semibold, 16px icons.
const sizes = {
    base: "text-sm font-semibold gap-1 *:data-icon:size-4",
    "button-brand": "py-2 px-2.5",
    "button-gray": "py-2 px-2.5",
    "button-border": "py-2 px-2.5",
    "button-minimal": "py-2 px-2.5",
    underline: "px-0.5 pb-2.5 pt-0",
    line: "pl-2.5 pr-3 py-0.5",
};
// Styles for different types of horizontal tabs
const getHorizontalStyles = ({ fullWidth }) => ({
    "button-brand": "gap-1",
    "button-gray": "gap-1",
    "button-border": "gap-1 rounded-lg bg-secondary_alt p-1 ring-1 ring-secondary ring-inset",
    // Figma Button minimal: the track hugs its tabs; Full width=True stretches it.
    "button-minimal": cx("gap-0.5 rounded-md bg-secondary_alt ring-1 ring-secondary ring-inset", fullWidth ? "w-full" : "w-fit"),
    underline: cx("gap-3", fullWidth && "w-full gap-4"),
    line: "gap-2",
});
const TabListContext = createContext({
    type: "button-brand",
});
/** `Tabs.List`: the row (or column) of tabs; sets their type. */
export const TabList = ({ type = "button-brand", orientation: orientationProp, fullWidth, className, children, ...otherProps }) => {
    const context = useSlottedContext(TabsContext);
    const orientation = orientationProp ?? context?.orientation ?? "horizontal";
    return (_jsx(TabListContext.Provider, { value: { type, orientation, fullWidth }, children: _jsx(AriaTabList, { ...otherProps, className: (state) => cx("group flex", getHorizontalStyles({ fullWidth })[type], orientation === "vertical" && "w-max flex-col", 
            // Only horizontal tabs with underline type have bottom border
            orientation === "horizontal" &&
                type === "underline" &&
                "relative before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border-secondary", typeof className === "function" ? className(state) : className), children: children ?? (otherProps.items ? (item) => _jsx(Tab, { ...item, children: item.children }) : undefined) }) }));
};
/** `Tabs.Panel`: the content shown while its tab is selected. */
export const TabPanel = (props) => {
    return (_jsx(AriaTabPanel, { ...props, className: (state) => cx("outline-focus-ring focus-visible:outline-2 focus-visible:outline-offset-2", typeof props.className === "function" ? props.className(state) : props.className) }));
};
/** `Tabs.Item`: one tab. */
export const Tab = ({ label, children, badge, icon: Icon, className, ...otherProps }) => {
    const { type = "button-brand", fullWidth } = useContext(TabListContext);
    const showPillColorBadge = type === "underline" || type === "line" || type === "button-brand";
    return (_jsx(AriaTab, { ...otherProps, className: (prop) => cx("z-10 flex h-max cursor-pointer items-center justify-center gap-2 rounded-sm whitespace-nowrap text-quaternary transition", "group-orientation-vertical:justify-start", fullWidth && "w-full flex-1", sizes.base, sizes[type], getTabStyles(prop)[type], 
        // Figma _Tab button base State=Disabled: label and icon in fg-disabled, as a disabled Button; no fading.
        prop.isDisabled && "cursor-not-allowed text-fg-disabled *:data-icon:text-fg-disabled", typeof className === "function" ? className(prop) : className), children: (state) => (_jsxs(_Fragment, { children: [isValidElement(Icon) && Icon, isReactComponent(Icon) && _jsx(Icon, { "data-icon": true, className: "transition-inherit-all" }), _jsxs("span", { className: cx("flex items-center gap-1.5", type !== "line" && "px-0.5"), children: [typeof children === "function" ? children(state) : children || label, badge && (_jsx(Badge, { size: "sm", type: showPillColorBadge ? "pill-color" : "modern", color: showPillColorBadge && (state.isHovered || state.isSelected) ? "brand" : "gray", className: "-my-px hidden transition-inherit-all md:flex", children: badge }))] })] })) }));
};
/** Switches between views of the same content: `Tabs.List` with `Tabs.Item`s, and a `Tabs.Panel` per tab. */
export const Tabs = ({ className, ...props }) => {
    return (_jsx(AriaTabs, { keyboardActivation: "manual", ...props, className: (state) => cx("flex w-full flex-col", typeof className === "function" ? className(state) : className) }));
};
Tabs.Panel = TabPanel;
Tabs.List = TabList;
Tabs.Item = Tab;
