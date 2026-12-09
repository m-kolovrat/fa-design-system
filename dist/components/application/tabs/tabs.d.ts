import type { ComponentPropsWithRef, FC, ReactNode } from "react";
import type { TabListProps as AriaTabListProps, TabPanelProps as AriaTabPanelProps, TabProps as AriaTabProps, TabRenderProps as AriaTabRenderProps, TabsProps as AriaTabsProps } from "react-aria-components";
import { TabPanel as AriaTabPanel, Tabs as AriaTabs } from "react-aria-components";
type Orientation = "horizontal" | "vertical";
type HorizontalTypes = "button-brand" | "button-gray" | "button-border" | "button-minimal" | "underline";
type VerticalTypes = "button-brand" | "button-gray" | "button-border" | "button-minimal" | "line";
type TabTypeColors<T> = T extends "horizontal" ? HorizontalTypes : VerticalTypes;
export interface TabListComponentProps<T extends object, K extends Orientation> extends Omit<AriaTabListProps<T>, "items"> {
    /**
     * The look of the tabs. Horizontal: `button-brand`, `button-gray`, `button-border`, `button-minimal`, `underline`.
     * Vertical: the same buttons, and `line` instead of `underline`.
     */
    type?: TabTypeColors<K>;
    /** The orientation of the tab list. Follows the `Tabs` orientation when left out. */
    orientation?: K;
    /** The tabs as data; render each with `{(tab) => <Tabs.Item {...tab} />}` as children. */
    items?: T[];
    /** Whether the tabs share the full width of the list. */
    fullWidth?: boolean;
}
/** `Tabs.List`: the row (or column) of tabs; sets their type. */
export declare const TabList: <T extends Orientation>({ type, orientation: orientationProp, fullWidth, className, children, ...otherProps }: TabListComponentProps<TabComponentProps, T>) => import("react").JSX.Element;
export interface TabPanelProps extends ComponentPropsWithRef<typeof AriaTabPanel> {
    /** The `id` of the `Tabs.Item` this panel belongs to. */
    id?: AriaTabPanelProps["id"];
}
/** `Tabs.Panel`: the content shown while its tab is selected. */
export declare const TabPanel: (props: TabPanelProps) => import("react").JSX.Element;
export interface TabComponentProps extends AriaTabProps {
    /** The tab's id; the `Tabs.Panel` with the same `id` is its content. */
    id?: AriaTabProps["id"];
    /** Whether the tab is disabled. */
    isDisabled?: AriaTabProps["isDisabled"];
    /** Makes the tab a link (route-based tabs). */
    href?: AriaTabProps["href"];
    /** The label of the tab (or pass `children`). */
    label?: ReactNode;
    /** The children of the tab. */
    children?: ReactNode | ((props: AriaTabRenderProps) => ReactNode);
    /** Icon component or element to show before the text */
    icon?: FC<{
        className?: string;
    }> | ReactNode;
    /** A count or short text next to the label (from `md` up). */
    badge?: number | string;
}
/** `Tabs.Item`: one tab. */
export declare const Tab: ({ label, children, badge, icon: Icon, className, ...otherProps }: TabComponentProps) => import("react").JSX.Element;
export interface TabsProps extends ComponentPropsWithRef<typeof AriaTabs> {
    /** The orientation of the tabs. */
    orientation?: AriaTabsProps["orientation"];
    /** The selected tab's id (controlled). */
    selectedKey?: AriaTabsProps["selectedKey"];
    /** The tab selected at first (uncontrolled). Defaults to the first tab. */
    defaultSelectedKey?: AriaTabsProps["defaultSelectedKey"];
    /** Called with the newly selected tab's id. */
    onSelectionChange?: AriaTabsProps["onSelectionChange"];
    /**
     * `manual`: arrow keys move focus and Enter or Space selects. `automatic`: arrow keys select.
     * @default manual
     */
    keyboardActivation?: AriaTabsProps["keyboardActivation"];
    /** The ids of tabs that can't be selected. */
    disabledKeys?: AriaTabsProps["disabledKeys"];
}
/** Switches between views of the same content: `Tabs.List` with `Tabs.Item`s, and a `Tabs.Panel` per tab. */
export declare const Tabs: {
    ({ className, ...props }: TabsProps): import("react").JSX.Element;
    Panel: (props: TabPanelProps) => import("react").JSX.Element;
    List: <T extends Orientation>({ type, orientation: orientationProp, fullWidth, className, children, ...otherProps }: TabListComponentProps<TabComponentProps, T>) => import("react").JSX.Element;
    Item: ({ label, children, badge, icon: Icon, className, ...otherProps }: TabComponentProps) => import("react").JSX.Element;
};
export {};
