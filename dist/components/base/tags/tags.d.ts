import { type ImgHTMLAttributes, type PropsWithChildren, type RefAttributes } from "react";
import { type TagGroupProps as AriaTagGroupProps, type TagProps as AriaTagProps } from "react-aria-components";
/** The 16px avatar inside a tag. */
export declare const TagAvatar: ({ src, alt, contrastBorder, className }: ImgHTMLAttributes<HTMLImageElement> & {
    contrastBorder?: boolean;
}) => import("react").JSX.Element;
export interface TagItem {
    /** The tag's key, used by selection and `onClose` */
    id: string;
    /** The tag's text */
    label: string;
    /** A number badge after the text */
    count?: number;
    /** A small avatar before the text */
    avatarSrc?: string;
    /**
     * A thin outline around the avatar
     * @default true
     */
    avatarContrastBorder?: boolean;
    /** A colored dot before the text */
    dot?: boolean;
    /** The dot's color as a `text-fg-*` class (default `text-fg-success-secondary`) */
    dotClassName?: string;
    /** Disables the tag */
    isDisabled?: boolean;
    /** Shows an × button; called with the tag's `id` */
    onClose?: (id: string) => void;
}
export interface TagGroupProps extends AriaTagGroupProps, RefAttributes<HTMLDivElement> {
    /** The group's accessible name (required; not shown) */
    label: string;
    /** The size of every tag in it */
    size?: "sm" | "md" | "lg";
    /**
     * Whether tags can be selected; `single` also prevents an empty selection
     * @default none
     */
    selectionMode?: AriaTagGroupProps["selectionMode"];
    /** The selected tag ids (controlled) */
    selectedKeys?: AriaTagGroupProps["selectedKeys"];
    /** The initially selected tag ids (uncontrolled) */
    defaultSelectedKeys?: AriaTagGroupProps["defaultSelectedKeys"];
    /** Called with the new set of selected ids */
    onSelectionChange?: AriaTagGroupProps["onSelectionChange"];
    /** Called with the ids of tags removed with Backspace or Delete */
    onRemove?: AriaTagGroupProps["onRemove"];
}
/** A group of tags (`TagGroup` > `TagList` > `Tag`), optionally selectable or removable. */
export declare const TagGroup: ({ label, selectionMode, size, children, ...otherProps }: TagGroupProps) => import("react").JSX.Element;
/** The list inside a `TagGroup` that holds the `Tag`s (React Aria `TagList`). */
export declare const TagList: <T>(props: import("react-aria-components").TagListProps<T> & React.RefAttributes<HTMLDivElement>) => React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | null;
export interface TagProps extends AriaTagProps, RefAttributes<object>, Omit<TagItem, "label" | "id"> {
    /** The tag's key, used by selection and `onClose` */
    id?: AriaTagProps["id"];
    /** Disables the tag */
    isDisabled?: TagItem["isDisabled"];
}
/** A compact label for a keyword, filter or person, with an optional count, dot, avatar or × button. */
export declare const Tag: ({ id, avatarSrc, avatarContrastBorder, dot, dotClassName, isDisabled, count, className, children, onClose, }: PropsWithChildren<TagProps>) => import("react").JSX.Element;
