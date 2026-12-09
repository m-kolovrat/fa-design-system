interface TagCheckboxProps {
    size?: "sm" | "md" | "lg";
    className?: string;
    isFocused?: boolean;
    isSelected?: boolean;
    isDisabled?: boolean;
}
export declare const TagCheckbox: {
    ({ className, isFocused, isSelected, isDisabled, size }: TagCheckboxProps): import("react").JSX.Element;
    displayName: string;
};
export {};
