import { type ReactNode } from "react";
/**
 * The library's built-in texts, in Norwegian (bokmål): accessible names, button labels and empty
 * texts that components show when you don't pass your own. One place to review the wording.
 *
 * Components read their group from here and take a prop to override a text per use: a single
 * text through its own prop (`CloseButton` `label`, `Alert` `closeLabel`), a group through
 * `labels` (`<PaginationPageDefault labels={{ previous: "Tilbake" }} />`). There is no provider:
 * to change a text everywhere, change it here.
 */
export declare const strings: {
    /** `CloseButton`, and the close buttons in `Alert`, `Notification`, modals and the slideout menu. */
    close: string;
    /** `LoadingIndicator` without a `label`. */
    loading: string;
    pagination: {
        /** The `<nav>` around the pages. */
        navigation: string;
        /** The visible prev / next text (desktop). */
        previous: string;
        next: string;
        /** Accessible names of the prev / next / first / last buttons. */
        previousPage: string;
        nextPage: string;
        firstPage: string;
        lastPage: string;
        /** Accessible name of a page number. */
        page: (page: number) => string;
        /** "Side 3 av 10"; `page` and `total` arrive already styled. */
        pageOf: (page: ReactNode, total: ReactNode) => ReactNode;
        /** The page number input in `PaginationCardAdvanced`. */
        pageInput: string;
        /** The page-size select's visible label and accessible name. */
        rowsPerPage: string;
        pageSize: string;
    };
    carousel: {
        previous: string;
        next: string;
        goTo: (slide: number) => string;
    };
    datePicker: {
        /** The picker's accessible name when there is no `label`. */
        date: string;
        range: string;
        /** Trigger text with no value. */
        empty: string;
        emptyRange: string;
        cancel: string;
        apply: string;
        /** `Calendar`'s button and its date input's name. */
        today: string;
        dateInput: string;
        /** `DateRangePicker` presets. */
        presets: {
            today: string;
            yesterday: string;
            thisWeek: string;
            lastWeek: string;
            thisMonth: string;
            lastMonth: string;
            thisYear: string;
            lastYear: string;
            allTime: string;
        };
    };
    fileUpload: {
        /** The drop zone's button: the short desktop text and the mobile text (no drag and drop there). */
        upload: string;
        uploadMobile: string;
        dragAndDrop: string;
        uploading: string;
        complete: string;
        failed: string;
        failedRetry: string;
        tryAgain: string;
        delete: string;
    };
    select: {
        placeholder: string;
        searchPlaceholder: string;
    };
    multiSelect: {
        placeholder: string;
        search: string;
        /** The list's accessible name when there is no `label`. */
        options: string;
        selectedCount: (count: number) => string;
        reset: string;
        selectAll: string;
        noResults: string;
        noResultsDescription: string;
        clearSearch: string;
    };
    input: {
        togglePassword: string;
        /** `InputFile`. */
        fileButton: string;
        filePlaceholder: string;
        /** The tag list's accessible name in `InputTags` without a `label`. */
        tags: string;
    };
    /** `Tag`'s × button. The tag text next to it gives the context. */
    removeTag: string;
    /** `AvatarAddButton`'s tooltip and name. */
    addUser: string;
    /** `PinInput` without a `PinInput.Label`. */
    pinInput: string;
    /** `Dropdown.DotsButton` without an `aria-label`. */
    openMenu: string;
    /** `SlideoutMenu` without `aria-label` / `aria-labelledby`. */
    slideoutMenu: string;
    breadcrumbs: {
        navigation: string;
        showAll: string;
    };
};
export type Strings = typeof strings;
/** A date picker's `labels` prop: any of its texts, and any of the presets. */
export type DatePickerLabels = Partial<Omit<Strings["datePicker"], "presets">> & {
    presets?: Partial<Strings["datePicker"]["presets"]>;
};
/** `strings.datePicker` with a `labels` prop merged in. */
export declare const mergeDatePickerLabels: (labels?: DatePickerLabels) => Strings["datePicker"];
