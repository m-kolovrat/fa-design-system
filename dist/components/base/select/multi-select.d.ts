import type { ReactNode, RefAttributes } from "react";
import type { Selection } from "react-aria-components";
import { type Strings } from "../../../utils/strings.js";
import { SelectItem } from "./select-item.js";
import { type CommonProps, type SelectItemType } from "./select-shared.js";
type MultiSelectLabels = Partial<Strings["multiSelect"]>;
interface MultiSelectFooterProps {
    /** Handler that is called when the reset button is clicked. */
    onReset?: () => void;
    /** Handler that is called when the select all button is clicked. */
    onSelectAll?: () => void;
    /** Overrides the button texts (`strings.multiSelect.reset` / `.selectAll`). */
    labels?: MultiSelectLabels;
    /** Additional class name. */
    className?: string;
}
declare const MultiSelectFooter: ({ onReset, onSelectAll, labels: labelsProp, className }: MultiSelectFooterProps) => import("react").JSX.Element;
interface MultiSelectEmptyStateProps {
    /**
     * The title to display.
     * @default "Ingen treff" (`strings.multiSelect.noResults`)
     */
    title?: string;
    /**
     * The description to display.
     * @default "Prøv et annet søkeord." (`strings.multiSelect.noResultsDescription`)
     */
    description?: string;
    /** Handler that is called when the clear search button is clicked. */
    onClearSearch?: () => void;
    /** The clear search button's text. */
    clearSearchLabel?: string;
    /** Additional class name. */
    className?: string;
}
declare const MultiSelectEmptyState: ({ title, description, onClearSearch, clearSearchLabel, className, }: MultiSelectEmptyStateProps) => import("react").JSX.Element;
interface MultiSelectProps extends RefAttributes<HTMLDivElement>, CommonProps {
    /** The items to display in the listbox. */
    items?: SelectItemType[];
    /** The children to render for each item. */
    children: ReactNode | ((item: SelectItemType) => ReactNode);
    /** The currently selected keys (controlled). */
    selectedKeys?: Selection;
    /** The initial selected keys (uncontrolled). */
    defaultSelectedKeys?: Selection;
    /** Handler that is called when the selection changes. */
    onSelectionChange?: (keys: Selection) => void;
    /** Whether the select is disabled. */
    isDisabled?: boolean;
    /** Whether the select is required. */
    isRequired?: boolean;
    /** Whether the select is in an invalid state. */
    isInvalid?: boolean;
    /** Additional class name for the popover. */
    popoverClassName?: string;
    /** Additional class name for the root element. */
    className?: string;
    /** Called after the reset button clears the selection (it calls `onSelectionChange` with an empty set first). */
    onReset?: () => void;
    /** Called after the select all button selects every item (it calls `onSelectionChange` first). */
    onSelectAll?: () => void;
    /**
     * Whether to show the footer with reset and select all buttons.
     * @default true
     */
    showFooter?: boolean;
    /**
     * Whether to show the search input in the popover.
     * @default true
     */
    showSearch?: boolean;
    /** The title to display when no items match the search. */
    emptyStateTitle?: string;
    /** The description to display when no items match the search. */
    emptyStateDescription?: string;
    /** Custom formatter for the selected count text in the trigger. */
    selectedCountFormatter?: (count: number) => ReactNode;
    /** Supporting text displayed next to the selected count in the trigger. */
    supportingText?: ReactNode;
    /** Overrides the built-in Norwegian texts (`strings.multiSelect` in `utils/strings`): footer, search, count, empty state. */
    labels?: MultiSelectLabels;
}
declare const MultiSelectRoot: ({ items, children, selectedKeys, defaultSelectedKeys, onSelectionChange, isDisabled, isRequired, isInvalid, placeholder: placeholderProp, label, hint, tooltip, hideRequiredIndicator, popoverClassName, className, onReset, onSelectAll, showFooter, showSearch, emptyStateTitle, emptyStateDescription, selectedCountFormatter, supportingText, labels: labelsProp, }: MultiSelectProps) => import("react").JSX.Element;
declare const MultiSelect: typeof MultiSelectRoot & {
    Item: typeof SelectItem;
    Footer: typeof MultiSelectFooter;
    EmptyState: typeof MultiSelectEmptyState;
};
export { MultiSelect };
