import type { ReactNode } from "react";
export interface InputFileProps {
    /** Label text for the input. */
    label?: string;
    /** Helper text displayed below the input. */
    hint?: ReactNode;
    /** Placeholder text displayed when no file is selected. */
    placeholder?: string;
    /** Whether the input is disabled. */
    isDisabled?: boolean;
    /** Whether the input is invalid. */
    isInvalid?: boolean;
    /** Whether the input is required. */
    isRequired?: boolean;
    /** Whether to hide the required indicator from the label. */
    hideRequiredIndicator?: boolean;
    /** Specifies what mime type of files are allowed. */
    acceptedFileTypes?: string[];
    /** Whether multiple files can be selected. */
    allowsMultiple?: boolean;
    /** Whether the file is currently uploading. */
    isLoading?: boolean;
    /** Handler when a user selects files. */
    onChange?: (files: FileList | null) => void;
    /** The class name for the root element. */
    className?: string;
    /**
     * The text of the upload button.
     * @default "Last opp" (`strings.input.fileButton`)
     */
    buttonText?: string;
}
/** One compact field with a file button; the texts default to Norwegian (`strings.input`). */
export declare const InputFile: {
    ({ label, hint, placeholder, isDisabled, isInvalid, isRequired, hideRequiredIndicator, isLoading, acceptedFileTypes, allowsMultiple, onChange, className, buttonText, }: InputFileProps): import("react").JSX.Element;
    displayName: string;
};
