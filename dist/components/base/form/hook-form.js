import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useId } from "react";
import { Form as AriaForm } from "react-aria-components";
import { FormProvider, useController, useFormContext } from "react-hook-form";
const FormFieldContext = createContext(null);
export const useFormFieldContext = () => {
    const context = useContext(FormFieldContext);
    const { getFieldState, formState } = useFormContext();
    if (!context) {
        throw new Error("The 'useFormContext' hook must be used within a '<FormField />'");
    }
    const fieldState = getFieldState(context.name, formState);
    return { ...context, ...fieldState };
};
/** `Form` connected to `react-hook-form`: pass the `useForm()` return as `form`. */
export const HookForm = ({ form, ...props }) => {
    return (_jsx(FormProvider, { ...form, children: _jsx(AriaForm, { ...props }) }));
};
HookForm.displayName = "HookForm";
/** Connects one library field to `react-hook-form` through a render function. */
export const FormField = ({ children, ...props }) => {
    const id = "form-item-" + useId();
    const control = useController(props);
    const withValidationBehavior = {
        ...control,
        field: {
            ...control.field,
            validationBehavior: "aria",
        },
    };
    return (_jsx(FormFieldContext.Provider, { value: {
            id,
            name: props.name,
            control: control,
        }, children: children && (typeof children === "function" ? children(withValidationBehavior) : children) }));
};
FormField.displayName = "FormField";
