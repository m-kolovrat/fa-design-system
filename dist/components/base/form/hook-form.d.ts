import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Form as AriaForm } from "react-aria-components";
import type { Control, FieldPath, FieldValues, UseControllerReturn, UseFormReturn } from "react-hook-form";
interface FormProps<TFieldValues extends FieldValues = FieldValues> extends ComponentPropsWithoutRef<typeof AriaForm> {
    /** The `useForm()` return value */
    form: UseFormReturn<TFieldValues>;
    /** The fields, usually `FormField`s */
    children: ReactNode;
}
interface FormFieldProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    /** The field's name in the form values */
    name: TName;
    /** `form.control` from `useForm()` */
    control: Control<TFieldValues>;
    /** A render function `({ field, fieldState }) => …` that wires a library field, or plain nodes */
    children: ReactNode | ((control: UseControllerReturn<TFieldValues, TName>) => ReactNode);
}
export declare const useFormFieldContext: () => {
    invalid: boolean;
    isDirty: boolean;
    isTouched: boolean;
    isValidating: boolean;
    error?: import("react-hook-form").FieldError | undefined;
    id: string;
    name: string;
    control?: UseControllerReturn<FieldValues, string> | undefined;
};
/** `Form` connected to `react-hook-form`: pass the `useForm()` return as `form`. */
export declare const HookForm: {
    <TFieldValues extends FieldValues = FieldValues>({ form, ...props }: FormProps<TFieldValues>): import("react").JSX.Element;
    displayName: string;
};
/** Connects one library field to `react-hook-form` through a render function. */
export declare const FormField: {
    <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ children, ...props }: FormFieldProps<TFieldValues, TName>): import("react").JSX.Element;
    displayName: string;
};
export {};
