import type { HTMLAttributes } from "react";
declare const types: {
    box: ({ size, ...otherProps }: import("./box.js").IllustrationProps) => import("react").JSX.Element;
    cloud: ({ size, ...otherProps }: import("./cloud.js").IllustrationProps) => import("react").JSX.Element;
    documents: ({ size, ...otherProps }: import("./documents.js").IllustrationProps) => import("react").JSX.Element;
    "credit-card": ({ size, ...otherProps }: import("./credit-card.js").IllustrationProps) => import("react").JSX.Element;
};
export interface IllustrationProps extends HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg";
    svgClassName?: string;
    childrenClassName?: string;
}
export declare const Illustration: (props: IllustrationProps & {
    type: keyof typeof types;
}) => import("react").JSX.Element;
export {};
