import type { SVGProps } from "react";
export interface Props extends SVGProps<SVGSVGElement> {
    size?: number;
}
declare const Discord: ({ size, ...props }: Props) => import("react").JSX.Element;
export default Discord;
