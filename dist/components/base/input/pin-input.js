"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useId } from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { HintText } from "./hint-text.js";
import { Label as LabelBase } from "./label.js";
import { cx } from "../../../utils/cx.js";
import { strings } from "../../../utils/strings.js";
const PinInputContext = createContext({
    size: "sm",
    id: "",
    disabled: false,
    invalid: false,
});
export const usePinInputContext = () => {
    const context = useContext(PinInputContext);
    if (!context) {
        throw new Error("The 'usePinInputContext' hook must be used within a '<PinInput />'");
    }
    return context;
};
/** A code of a few digits in separate boxes (verification code, PIN), built from `PinInput.Group` and `PinInput.Slot`. */
const PinInput = ({ className, size = "md", isDisabled, isInvalid, disabled: disabledProp, invalid: invalidProp, ...props }) => {
    const id = useId();
    const disabled = isDisabled ?? disabledProp ?? false;
    const invalid = isInvalid ?? invalidProp ?? false;
    return (_jsx(PinInputContext.Provider, { value: { size, disabled, id, invalid }, children: _jsx("div", { role: "group", className: cx("flex h-max flex-col gap-1.5", className), ...props }) }));
};
PinInput.displayName = "PinInput";
const styles = {
    xxxs: { group: "gap-1.5 h-9", slot: "size-9 px-3 py-2 text-sm rounded-md font-medium text-placeholder/50", caret: "text-sm font-medium" },
    xxs: { group: "gap-2 h-10", slot: "size-10 px-3 py-2 text-md rounded-md font-medium text-placeholder/50", caret: "text-md font-medium" },
    xs: { group: "gap-2 h-11", slot: "size-11 px-3.5 py-2.5 text-md rounded-md font-medium text-placeholder/50", caret: "text-md font-medium" },
    sm: { group: "gap-2 h-16.5", slot: "size-16 px-2 py-0.5 text-display-lg font-medium", caret: "text-display-lg font-medium" },
    md: { group: "gap-3 h-20.5", slot: "size-20 px-2 py-2.5 text-display-lg font-medium", caret: "text-display-lg font-medium" },
    lg: { group: "gap-3 h-24.5", slot: "size-24 px-2 py-3 text-display-xl font-medium", caret: "text-display-xl font-medium" },
};
/** Holds the slots and the hidden input; takes the value, length and pattern. */
const Group = ({ inputClassName, containerClassName, width, maxLength = 4, "aria-label": ariaLabel = strings.pinInput, ...props }) => {
    const { id, size, disabled, invalid } = usePinInputContext();
    return (_jsx(OTPInput, { ...props, size: width, maxLength: maxLength, disabled: disabled, "aria-invalid": invalid || undefined, id: "pin-input-" + id, "aria-label": ariaLabel, "aria-labelledby": "pin-input-label-" + id, "aria-describedby": "pin-input-description-" + id, containerClassName: cx("flex flex-row", styles[size].group, containerClassName), className: cx("disabled:cursor-not-allowed", inputClassName) }));
};
Group.displayName = "Group";
/** One digit box. */
const Slot = ({ index, className, ...props }) => {
    const { size, disabled, invalid } = usePinInputContext();
    const { slots, isFocused } = useContext(OTPInputContext);
    const slot = slots[index];
    return (_jsx("div", { ...props, "aria-hidden": "true", className: cx("relative flex items-center justify-center rounded-xl bg-primary text-center text-placeholder_subtle ring-1 ring-primary transition-[box-shadow,background-color] ring-inset", styles[size].slot, isFocused && slot?.isActive && "text-brand-secondary ring-2 ring-brand outline-2 outline-offset-2 outline-focus-ring", slot?.char && "text-brand-secondary ring-2 ring-brand", disabled && "bg-disabled_subtle text-fg-disabled_subtle ring-1 ring-disabled", invalid && "text-error-primary ring-error_subtle", className), children: slot?.char ? slot.char : slot?.hasFakeCaret ? _jsx(FakeCaret, { size: size }) : 0 }));
};
Slot.displayName = "Slot";
const FakeCaret = ({ size = "md" }) => {
    return _jsx("div", { className: cx("pointer-events-none h-[1em] w-0.5 animate-caret-blink bg-fg-brand-primary", styles[size].caret) });
};
/** A dash between groups of slots. */
const Separator = (props) => {
    return (_jsx("div", { role: "separator", ...props, className: cx("text-center text-display-xl font-medium text-utility-gray-300", props.className), children: "-" }));
};
Separator.displayName = "Separator";
/** The field label (`Label` props), linked to the input. */
const Label = (props) => {
    const { id } = usePinInputContext();
    return _jsx(LabelBase, { ...props, htmlFor: "pin-input-" + id, id: "pin-input-label-" + id });
};
Label.displayName = "Label";
/** The hint below the boxes (`HintText` props), linked as the description; red when the root is `isInvalid`. */
const Description = (props) => {
    const { id, size, invalid } = usePinInputContext();
    return (_jsx(HintText, { ...props, isInvalid: props.isInvalid ?? invalid, id: "pin-input-description-" + id, className: cx(size === "xxxs" && "text-xs", props.className) }));
};
Description.displayName = "Description";
// Parts as statics assigned to the declaration itself (not to a cast copy), so the props table
// generator (react-docgen-typescript) documents each part as `PinInput.Group`, `PinInput.Slot`, …
PinInput.Slot = Slot;
PinInput.Label = Label;
PinInput.Group = Group;
PinInput.Separator = Separator;
PinInput.Description = Description;
export { PinInput };
