import type { MouseEventHandler, ReactNode } from "react";
import { type FlagName } from "fa-icons";
import type { BadgeColors, BadgeTypeToColorMap, BadgeTypes, IconComponentType, Sizes } from "./badge-types.js";
export declare const filledColors: Record<BadgeColors, {
    root: string;
    addon: string;
    addonButton: string;
}>;
declare const withPillTypes: {
    "pill-color": {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    color: {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    modern: {
        common: string;
        styles: {
            gray: {
                root: string;
                addon: string;
                addonButton: string;
            };
        };
    };
};
declare const withBadgeTypes: {
    "pill-color": {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    color: {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
            addonButton: string;
        }>;
    };
    modern: {
        common: string;
        styles: Record<BadgeColors, {
            root: string;
            addon: string;
        }>;
    };
};
export type BadgeColor<T extends BadgeTypes> = BadgeTypeToColorMap<typeof withPillTypes>[T];
interface BadgeProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeColor<T>;
    /** The text: one to three words */
    children: ReactNode;
    /** Layout classes only (margins) */
    className?: string;
}
/** A short label for a status or category. */
export declare const Badge: <T extends BadgeTypes>(props: BadgeProps<T>) => import("react").JSX.Element;
interface BadgeWithDotProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeTypeToColorMap<typeof withBadgeTypes>[T];
    /** Layout classes only (margins) */
    className?: string;
    /** The text: one to three words */
    children: ReactNode;
}
/** A badge with a colored dot before the text. */
export declare const BadgeWithDot: <T extends BadgeTypes>(props: BadgeWithDotProps<T>) => import("react").JSX.Element;
interface BadgeWithIconProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeTypeToColorMap<typeof withBadgeTypes>[T];
    /** Icon component shown before the text (a reference, not JSX). Use this or `iconTrailing` */
    iconLeading?: IconComponentType;
    /** Icon component shown after the text (a reference, not JSX) */
    iconTrailing?: IconComponentType;
    /** The text: one to three words */
    children: ReactNode;
    /** Layout classes only (margins) */
    className?: string;
}
/** A badge with an icon before or after the text. */
export declare const BadgeWithIcon: <T extends BadgeTypes>(props: BadgeWithIconProps<T>) => import("react").JSX.Element;
interface BadgeWithFlagProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /**
     * The flag, by its `fa-icons` name (`"norway-nok"`). Always pass it
     * @default australia-aud
     */
    flag?: FlagName;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    /** The text: one to three words */
    children: ReactNode;
}
/** A badge with a country flag before the text. */
export declare const BadgeWithFlag: <T extends BadgeTypes>(props: BadgeWithFlagProps<T>) => import("react").JSX.Element;
interface BadgeWithImageProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /** The image URL; its `alt` is fixed to "Badge image" */
    imgSrc: string;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    /** The text: one to three words */
    children: ReactNode;
}
/** A badge with a small round image before the text. */
export declare const BadgeWithImage: <T extends BadgeTypes>(props: BadgeWithImageProps<T>) => import("react").JSX.Element;
interface BadgeWithButtonProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /**
     * The button's icon component
     * @default Close
     */
    icon?: IconComponentType;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    /** The text: one to three words */
    children: ReactNode;
    /**
     * The accessible name of the × button ("Fjern Equinor"). Always pass it.
     */
    buttonLabel?: string;
    /**
     * The click event handler for the button.
     */
    onButtonClick?: MouseEventHandler<HTMLButtonElement>;
}
/** A removable badge with an × button after the text. */
export declare const BadgeWithButton: <T extends BadgeTypes>(props: BadgeWithButtonProps<T>) => import("react").JSX.Element;
interface BadgeIconProps<T extends BadgeTypes> {
    /**
     * The shape: `pill-color` (round), `color` (square corners), `modern` (white, shadow)
     * @default pill-color
     */
    type?: T;
    /**
     * The size variant
     * @default md
     */
    size?: Sizes;
    /** The icon component (required) */
    icon: IconComponentType;
    /**
     * The color, picked by meaning (see Rules)
     * @default gray
     */
    color?: BadgeTypeToColorMap<typeof withPillTypes>[T];
    /** Not rendered: `BadgeIcon` shows only its icon */
    children?: ReactNode;
}
/** An icon-only badge. It has no text and no accessible name. */
export declare const BadgeIcon: <T extends BadgeTypes>(props: BadgeIconProps<T>) => import("react").JSX.Element;
export {};
