import type { SVGProps } from "react";
export interface Props extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Tumblr: ({ size, ...props }: Props) => import("react").JSX.Element;
export default Tumblr;
