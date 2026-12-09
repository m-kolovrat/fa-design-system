import type { AnchorHTMLAttributes, ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";
import type { ButtonProps as AriaButtonProps, LinkProps as AriaLinkProps } from "react-aria-components";
export declare const styles: {
    common: {
        root: string;
        icon: string;
    };
    sizes: {
        md: {
            root: string;
            icon: string;
        };
        lg: {
            root: string;
            icon: string;
        };
    };
    colors: {
        gray: {
            root: string;
            icon: string;
        };
        black: {
            root: string;
            icon: string;
        };
        facebook: {
            root: string;
            icon: string;
        };
    };
};
interface CommonProps {
    /** The service to sign in with; picks the logo and, with `theme="brand"`, the fill */
    social: "google" | "facebook" | "apple" | "twitter";
    /** Disables the button (note: `disabled`, not `isDisabled`) */
    disabled?: boolean;
    /** `brand`: the service's own fill; `color`: white with the colored logo; `gray`: white with a gray logo */
    theme?: "brand" | "color" | "gray";
    /** The size variant */
    size?: keyof typeof styles.sizes;
    /** The label ("Logg inn med Google"). Leave it out for an icon-only button, and pass an `aria-label` */
    children?: ReactNode;
    /** Layout classes only (`w-full`, margins) */
    className?: string;
}
interface ButtonProps extends CommonProps, Pick<AriaButtonProps, "slot">, DetailedHTMLProps<Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "slot">, HTMLButtonElement> {
}
interface LinkProps extends CommonProps, Pick<AriaLinkProps, "routerOptions">, DetailedHTMLProps<Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "color">, HTMLAnchorElement> {
    /** Renders a link (React Aria `Link`) instead of a button */
    href?: string;
}
export type SocialButtonProps = ButtonProps | LinkProps;
/** "Sign in with …" button for Google, Facebook, Apple or X, with the service's logo. */
export declare const SocialButton: ({ size, theme, social, className, children, disabled, ...otherProps }: SocialButtonProps) => import("react").JSX.Element;
export {};
