import type { FC, ReactNode } from "react";
import { type RadioGroupProps as AriaRadioGroupProps, type RadioProps as AriaRadioProps } from "react-aria-components";
export interface RadioCardGroupProps extends AriaRadioGroupProps {
    /** The `RadioCard`s */
    children: ReactNode;
    /** Layout classes; cards stack with `gap-3` (`grid gap-3 md:grid-cols-3` for a row) */
    className?: string;
    /** The chosen value (controlled) */
    value?: AriaRadioGroupProps["value"];
    /** The initially chosen value (uncontrolled) */
    defaultValue?: AriaRadioGroupProps["defaultValue"];
    /** Called with the chosen value */
    onChange?: AriaRadioGroupProps["onChange"];
    /** The form field name */
    name?: AriaRadioGroupProps["name"];
    /** Disables every card */
    isDisabled?: AriaRadioGroupProps["isDisabled"];
}
/** A set of `RadioCard`s of which one can be chosen. Name it with `aria-label` or a visible heading. */
export declare const RadioCardGroup: ({ children, className, ...props }: RadioCardGroupProps) => import("react").JSX.Element;
export interface RadioCardProps extends Omit<AriaRadioProps, "children"> {
    /**
     * Figma "Type":
     * - `radio` — radio circle on the left (Radio button)
     * - `checkbox` — checkbox on the left (Checkbox)
     * - `icon` — featured icon on the left, check on the right (Icon simple)
     * - `avatar` — avatar on the left, check on the right (Avatar)
     * - `payment` — payment method icon, optional actions (Payment icon)
     * - `card` — header with icon and title, body with price and badge (Icon card)
     * @default radio
     */
    type?: "radio" | "checkbox" | "icon" | "avatar" | "payment" | "card";
    /** The value the group reports when this card is chosen (required) */
    value: AriaRadioProps["value"];
    /** The card's title (required) */
    title: ReactNode;
    /** Shown inline after the title, e.g. "$10/month" or "@kari". Not used by `payment` and `card`. */
    subtitle?: ReactNode;
    /** Supporting text under the title */
    description?: ReactNode;
    /** Featured icon for `icon` and `card`. */
    icon?: FC<{
        className?: string;
    }>;
    /** Avatar image for `avatar`. */
    avatarSrc?: string;
    /** Payment method icon for `payment`, e.g. `VisaIcon` from foundations/payment-icons. */
    paymentIcon?: FC<{
        className?: string;
    }>;
    /** Link buttons under the text for `payment`. Clicks don't select the card. */
    actions?: ReactNode;
    /** Large price for `card`, e.g. "$10". */
    price?: ReactNode;
    /** Shown next to the price for `card`, e.g. "per month". */
    period?: ReactNode;
    /** Top-right of the body for `card`, e.g. a `BadgeWithDot`. */
    badge?: ReactNode;
    /** Disables the card (Figma's disabled tokens, not `opacity-50`) */
    isDisabled?: AriaRadioProps["isDisabled"];
    /** Layout classes only */
    className?: string;
}
/** A bordered card option in a `RadioCardGroup`, with an icon, avatar, payment icon or price. */
export declare const RadioCard: ({ type, title, subtitle, description, icon, avatarSrc, paymentIcon: PaymentIcon, actions, price, period, badge, className, ...props }: RadioCardProps) => import("react").JSX.Element;
