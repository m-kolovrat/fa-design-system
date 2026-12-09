"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Radio as AriaRadio, RadioGroup as AriaRadioGroup, } from "react-aria-components";
import { Avatar } from "../avatar/avatar.js";
import { CheckboxBase } from "../checkbox/checkbox.js";
import { RadioButtonBase } from "./radio-buttons.js";
import { FeaturedIcon } from "../../foundations/featured-icon/featured-icon.js";
import { cx } from "../../../utils/cx.js";
/*
 * Card-style radio group. Figma: "Radio group" / "Radio group item" with Type
 * Radio button, Checkbox, Icon simple, Avatar, Payment icon and Icon card. One size (sm).
 */
const s = {
    inlineGap: "gap-2",
    contentGap: "gap-3",
    mediaGap: "gap-3",
    textWrapper: "",
    titleRow: "gap-1",
    title: "text-sm font-medium",
    text: "text-sm",
    paymentGap: "gap-2",
    cardTitle: "text-md font-semibold",
    price: "text-display-sm font-semibold",
    priceWrapper: "gap-1",
};
/** A set of `RadioCard`s of which one can be chosen. Name it with `aria-label` or a visible heading. */
export const RadioCardGroup = ({ children, className, ...props }) => (_jsx(AriaRadioGroup, { ...props, className: cx("flex flex-col gap-3", className), children: children }));
/** A bordered card option in a `RadioCardGroup`, with an icon, avatar, payment icon or price. */
export const RadioCard = ({ type = "radio", title, subtitle, description, icon, avatarSrc, paymentIcon: PaymentIcon, actions, price, period, badge, className, ...props }) => {
    return (_jsx(AriaRadio, { ...props, className: (state) => cx("relative flex cursor-pointer rounded-xl bg-primary ring-1 ring-secondary outline-focus-ring transition ring-inset", type === "card" ? "flex-col" : "items-start p-4", state.isSelected && "ring-2 ring-brand", state.isFocusVisible && "outline-2 outline-offset-2", state.isDisabled && "cursor-not-allowed bg-disabled_subtle ring-disabled", className), children: ({ isSelected, isDisabled }) => {
            const check = _jsx(CheckboxBase, { isSelected: isSelected, isDisabled: isDisabled });
            const textBlock = (_jsxs("div", { className: cx("flex min-w-0 flex-1 flex-col", s.textWrapper), children: [_jsxs("p", { className: cx("flex flex-wrap items-baseline", s.titleRow), children: [_jsx("span", { className: cx("text-secondary", s.title), children: title }), subtitle && _jsx("span", { className: cx("text-tertiary", s.text), children: subtitle })] }), description && _jsx("p", { className: cx("text-tertiary", s.text), children: description })] }));
            if (type === "radio" || type === "checkbox") {
                return (_jsxs("div", { className: cx("flex flex-1 items-start", s.inlineGap), children: [_jsx("div", { className: "pt-0.5", children: type === "radio" ? (_jsx(RadioButtonBase, { isSelected: isSelected, isDisabled: isDisabled })) : (_jsx(CheckboxBase, { isSelected: isSelected, isDisabled: isDisabled })) }), textBlock] }));
            }
            if (type === "card") {
                return (_jsxs(_Fragment, { children: [_jsxs("div", { className: cx(
                            // Inset shadow instead of a border so the divider sits inside the header, like Figma's inside stroke.
                            "flex items-center gap-1 py-3 pr-5 pl-3", isSelected
                                ? "shadow-[inset_0_-2px_0_0_var(--color-border-brand)]"
                                : isDisabled
                                    ? "shadow-[inset_0_-1px_0_0_var(--color-border-disabled)]"
                                    : "shadow-[inset_0_-1px_0_0_var(--color-border-secondary)]"), children: [_jsxs("div", { className: cx("flex flex-1 items-center", s.contentGap), children: [icon && _jsx(FeaturedIcon, { icon: icon, color: "gray", theme: "modern", size: "sm" }), _jsx("p", { className: cx("text-secondary", s.cardTitle), children: title })] }), check] }), _jsxs("div", { className: "flex items-start gap-1 p-4", children: [_jsxs("div", { className: cx("flex min-w-0 flex-1 flex-col", "gap-1"), children: [price && (_jsxs("p", { className: cx("flex items-end", s.priceWrapper), children: [_jsx("span", { className: cx("text-secondary", s.price), children: price }), period && _jsx("span", { className: cx("pb-[3px] text-tertiary", s.text), children: period })] })), description && _jsx("p", { className: cx("text-tertiary", s.text), children: description })] }), badge] })] }));
            }
            return (_jsxs(_Fragment, { children: [_jsxs("div", { className: cx("flex flex-1 items-start", type === "icon" ? s.contentGap : s.mediaGap), children: [type === "icon" && icon && _jsx(FeaturedIcon, { icon: icon, color: "gray", theme: "modern", size: "sm" }), type === "avatar" && _jsx(Avatar, { src: avatarSrc, size: "sm", alt: "" }), type === "payment" && PaymentIcon && _jsx(PaymentIcon, { className: "h-8 w-11.5 shrink-0" }), type === "payment" ? (_jsxs("div", { className: cx("flex min-w-0 flex-1 flex-col", s.paymentGap), children: [_jsxs("div", { className: cx("flex flex-col", s.textWrapper), children: [_jsx("p", { className: cx("text-secondary", s.title), children: title }), description && _jsx("p", { className: cx("text-tertiary", s.text), children: description })] }), actions && (
                                    // Keep link clicks from toggling the card.
                                    _jsx("div", { className: "flex items-center gap-3", onClick: (event) => event.stopPropagation(), children: actions }))] })) : (textBlock)] }), _jsx("div", { className: "ml-1", children: check })] }));
        } }));
};
