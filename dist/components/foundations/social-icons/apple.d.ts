import type { SVGProps } from "react";
export interface Props extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Apple: ({ size, ...props }: Props) => import("react").JSX.Element;
export default Apple;
