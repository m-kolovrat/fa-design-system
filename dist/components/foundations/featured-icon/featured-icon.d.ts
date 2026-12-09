import type { FC, ReactNode, Ref } from "react";
interface FeaturedIconBaseProps {
    ref?: Ref<HTMLDivElement>;
    /** Extra content drawn inside the box, after the icon. */
    children?: ReactNode;
    /** Classes for layout only (`mb-4`, `self-start`). Don't restyle fill, ring or size with it. */
    className?: string;
    /** The icon: a component reference (`icon={Bell}`, sized per `size`) or an element (wrapped, not sized). */
    icon?: FC<{
        className?: string;
    }> | ReactNode;
    /** The size of the box: sm 32px, md 40px, lg 48px, xl 56px. */
    size?: "sm" | "md" | "lg" | "xl";
}
type FeaturedIconProps = FeaturedIconBaseProps & ({
    /** The tone of the message. `modern` and `modern-neue` are gray only. */
    color: "brand" | "gray" | "success" | "warning" | "error";
    /** The look: `light`, `gradient` and `outline` are round; `dark`, `modern` and `modern-neue` are rounded squares. */
    theme?: "light" | "gradient" | "dark" | "outline";
} | {
    color: "gray";
    theme: "modern" | "modern-neue";
});
/** An icon on a tinted circle or tile that marks the topic or tone of a block. Decorative. */
export declare const FeaturedIcon: (props: FeaturedIconProps) => import("react").JSX.Element;
export {};
